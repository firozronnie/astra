import { MODES, type ChatMessage, type ChatMode } from './types'
import { KNOWLEDGE_SUMMARY, REPOS_FULL, wantsRepoList } from './knowledge'

// Current free-tier Flash model (verified Dec 2026 — Gemini 2.5 Flash free
// tier ended 1 Dec 2026; Gemini 3.8 Flash is the current free Flash model).
// Fallbacks are tried in order when the primary model is overloaded (503)
// or rate-limited (429): Flash-Lite has much higher free limits and a
// lighter load, so it usually answers when Flash is busy.
export const GEMINI_MODEL = 'gemini-3.8-flash'
export const GEMINI_FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
]
const endpointFor = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Key baked into the app at build time from the VITE_GEMINI_API_KEY
 * environment variable (GitHub repo secret GEMINI_API_KEY). A key saved
 * in Settings overrides it. The app works with zero setup when this
 * built-in key is present.
 */
export const BUILTIN_API_KEY: string =
  (import.meta.env.VITE_GEMINI_API_KEY as string | undefined) ?? ''
export const hasBuiltinKey = BUILTIN_API_KEY.length > 0

export interface GeminiResult {
  ok: boolean
  text: string
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> }
  }>
  error?: { message?: string; status?: string }
}

/**
 * Send one user message to Gemini with the recent chat history.
 * Returns a friendly message instead of throwing, so the UI never crashes.
 */
export async function askGemini(
  apiKey: string,
  mode: ChatMode,
  history: ChatMessage[],
  userText: string,
): Promise<GeminiResult> {
  const key = apiKey || BUILTIN_API_KEY
  if (!key) {
    return {
      ok: false,
      text: 'No API key yet. Go to Settings (⚙️) and add your free Gemini API key — get one from Google AI Studio.',
    }
  }

  const systemText =
    MODES[mode].system +
    '\n\n' +
    KNOWLEDGE_SUMMARY +
    (wantsRepoList(userText) ? '\n\nFull repo/skill list:\n' + REPOS_FULL : '')

  const contents = [
    ...history.slice(-10).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userText }] },
  ]

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: systemText }] },
    contents,
    generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
  })

  let lastStatus = 0
  let sawNetworkError = false
  for (const model of [GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]) {
    let res: Response
    try {
      res = await fetch(`${endpointFor(model)}?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      })
    } catch {
      // Network blip — try the next model; if all fail the same way it
      // is a connection problem, reported below.
      sawNetworkError = true
      continue
    }

    let data: GeminiResponse | null = null
    try {
      data = (await res.json()) as GeminiResponse
    } catch {
      // Unreadable reply — treat like a busy model and try the next one.
      lastStatus = res.status
      await sleep(2000)
      continue
    }

    if (res.ok) {
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim()
      if (text) return { ok: true, text }
      // Empty reply — try the next model.
      lastStatus = res.status
      await sleep(2000)
      continue
    }

    // A bad key fails the same on every model — stop at once.
    if (res.status === 400 || res.status === 403) {
      return {
        ok: false,
        text: 'That API key did not work. Check the key in Settings — it must be a Gemini API key from Google AI Studio.',
      }
    }
    // Overloaded (503), rate-limited (429) or another server error:
    // wait a moment and try the next model.
    lastStatus = res.status
    await sleep(2000)
  }

  if (sawNetworkError && lastStatus === 0) {
    return {
      ok: false,
      text: 'No internet connection. Check your connection and try again.',
    }
  }
  if (lastStatus === 429) {
    return {
      ok: false,
      text: 'Free limit reached for now. Wait a minute and try again.',
    }
  }
  return {
    ok: false,
    text: 'Gemini is busy right now — all models are overloaded. Try again in a minute.',
  }
}
