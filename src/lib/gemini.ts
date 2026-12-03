import { MODES, type ChatMessage, type ChatMode } from './types'

// Current free-tier Flash model (verified Dec 2026 — Gemini 2.5 Flash free
// tier ended 1 Dec 2026; Gemini 3.8 Flash is the current free Flash model).
export const GEMINI_MODEL = 'gemini-3.8-flash'
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`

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
  if (!apiKey) {
    return {
      ok: false,
      text: 'No API key yet. Go to Settings (⚙️) and add your free Gemini API key — get one from Google AI Studio.',
    }
  }

  const contents = [
    ...history.slice(-10).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userText }] },
  ]

  let res: Response
  try {
    res = await fetch(`${ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: MODES[mode].system }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      }),
    })
  } catch {
    return {
      ok: false,
      text: 'No internet connection. Check your connection and try again.',
    }
  }

  let data: GeminiResponse | null = null
  try {
    data = (await res.json()) as GeminiResponse
  } catch {
    return { ok: false, text: 'Gemini sent a reply I could not read. Try again.' }
  }

  if (!res.ok) {
    const msg = data?.error?.message ?? ''
    if (res.status === 400 || res.status === 403) {
      return {
        ok: false,
        text: 'That API key did not work. Check the key in Settings — it must be a Gemini API key from Google AI Studio.',
      }
    }
    if (res.status === 429) {
      return {
        ok: false,
        text: 'Free limit reached for now. Wait a minute and try again.',
      }
    }
    return { ok: false, text: `Gemini error (${res.status}). ${msg}`.trim() }
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim()
  if (!text) {
    return { ok: false, text: 'Gemini sent an empty reply. Try again.' }
  }
  return { ok: true, text }
}
