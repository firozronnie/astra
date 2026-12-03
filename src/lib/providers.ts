import type { ChatMessage } from './types'

// No-limit provider chain for Astra.
//
// The user must NEVER see a limit/quota/429/503 error. When one provider
// is busy, rate-limited, returns an empty/unreadable reply, or has no key
// configured, the chain silently moves on to the next one. Only when every
// configured provider fails does the caller get a single friendly line.
//
// Keys are read ONLY by name from build-time env vars (VITE_*). No key
// value is ever logged, printed or hardcoded here.

export const GEMINI_MODEL = 'gemini-3.8-flash'
export const GEMINI_FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
]

const GROQ_MODEL = 'llama-3.3-70b-versatile'
const GITHUB_MODELS = [
  'openai/gpt-4o-mini',
  'deepseek/DeepSeek-V3-0324',
  'meta/Llama-3.3-70B-Instruct',
]
const CEREBRAS_MODEL = 'llama-3.1-70b'

const TEMPERATURE = 0.7
// Output cap for every provider. Was 2048 — that CUT long code replies
// mid-block (the DEATH RUN 3D game reply ended mid-code at "scene." with
// no closing fence, so the app could not find any files). A full game HTML
// or Remotion file is ~6,000–8,000 tokens, so the cap must clear that.
const MAX_TOKENS = 8192
/** Short pause between tries so a hammered provider gets a breath. */
const RETRY_DELAY_MS = 1500
/** Pollinations prompt budget — keep the request URL well under limits. */
const POLLINATIONS_MAX_CHARS = 4000

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export interface ChainRequest {
  /** Gemini key: the Settings key if the user saved one, else the built-in key. */
  geminiKey: string
  systemText: string
  history: ChatMessage[]
  userText: string
}

export interface ChainResult {
  ok: boolean
  text: string
}

/** One attempt. `keyError` means the provider rejected the key itself (400/403). */
interface Attempt {
  ok: boolean
  text?: string
  keyError?: boolean
}

const failed = (keyError = false): Attempt => ({ ok: false, keyError })
const succeeded = (text: string): Attempt => ({ ok: true, text })

/** Recent history as OpenAI-style messages, capped at the last 10. */
function openAiMessages(
  systemText: string,
  history: ChatMessage[],
  userText: string,
): Array<{ role: 'system' | 'user' | 'assistant'; content: string }> {
  return [
    { role: 'system', content: systemText },
    ...history.slice(-10).map((m) => ({
      role: (m.role === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: m.text,
    })),
    { role: 'user', content: userText },
  ]
}

/**
 * One OpenAI-compatible chat-completions call (Groq, GitHub Models,
 * OpenRouter, Cerebras). Returns the reply text, or a failure to move on.
 */
async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  systemText: string,
  history: ChatMessage[],
  userText: string,
): Promise<Attempt> {
  let res: Response
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: openAiMessages(systemText, history, userText),
        temperature: TEMPERATURE,
        max_tokens: MAX_TOKENS,
      }),
    })
  } catch {
    return failed()
  }

  let data: {
    choices?: Array<{ message?: { content?: string } }>
  } | null = null
  try {
    data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }
  } catch {
    return failed()
  }

  if (!res.ok) {
    // 401/403 = the key itself is bad; everything else is a busy/limit
    // problem and the chain just moves on.
    return failed(res.status === 401 || res.status === 403)
  }
  const text = data?.choices?.[0]?.message?.content?.trim()
  return text ? succeeded(text) : failed()
}

// ---------------------------------------------------------------- Gemini

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> }
  }>
}

async function callGemini(
  key: string,
  model: string,
  systemText: string,
  history: ChatMessage[],
  userText: string,
): Promise<Attempt> {
  const contents = [
    ...history.slice(-10).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userText }] },
  ]

  let res: Response
  try {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemText }] },
          contents,
          generationConfig: {
            temperature: TEMPERATURE,
            maxOutputTokens: MAX_TOKENS,
          },
        }),
      },
    )
  } catch {
    return failed()
  }

  let data: GeminiResponse | null = null
  try {
    data = (await res.json()) as GeminiResponse
  } catch {
    return failed()
  }

  if (!res.ok) {
    // A bad key fails the same on every Gemini model — flag it so the
    // caller can say so, but only if no other provider answers.
    return failed(res.status === 400 || res.status === 403)
  }
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim()
  return text ? succeeded(text) : failed()
}

// ------------------------------------------------------------- OpenRouter

interface OpenRouterModelsResponse {
  data?: Array<{ id?: string }>
}

/** Up to 3 free model ids from OpenRouter, or null when the list fails. */
async function fetchOpenRouterFreeModels(apiKey: string): Promise<string[] | null> {
  let res: Response
  try {
    res = await fetch('https://openrouter.ai/api/v1/models', {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
  } catch {
    return null
  }
  if (!res.ok) return null
  let data: OpenRouterModelsResponse | null = null
  try {
    data = (await res.json()) as OpenRouterModelsResponse
  } catch {
    return null
  }
  const free = (data?.data ?? [])
    .map((m) => m.id ?? '')
    .filter((id) => id.endsWith(':free'))
    .slice(0, 3)
  return free.length > 0 ? free : null
}

// ----------------------------------------------------------- Pollinations

/** Plain-text prompt for the keyless last resort: system + history + user. */
function pollinationsPrompt(
  systemText: string,
  history: ChatMessage[],
  userText: string,
): string {
  const convo = [
    ...history.slice(-10).map((m) =>
      m.role === 'user' ? `User: ${m.text}` : `Astra: ${m.text}`,
    ),
    `User: ${userText}`,
    'Astra:',
  ].join('\n')
  const full = `${systemText}\n\n${convo}`
  if (full.length <= POLLINATIONS_MAX_CHARS) return full
  // Keep the system instruction whole, then the most recent conversation.
  const tailBudget = POLLINATIONS_MAX_CHARS - systemText.length - 2
  return `${systemText}\n\n${convo.slice(-Math.max(tailBudget, 0))}`
}

async function callPollinations(
  systemText: string,
  history: ChatMessage[],
  userText: string,
): Promise<Attempt> {
  const prompt = pollinationsPrompt(systemText, history, userText)
  let res: Response
  try {
    res = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(prompt)}`,
    )
  } catch {
    return failed()
  }
  if (!res.ok) return failed()
  const text = (await res.text()).trim()
  return text ? succeeded(text) : failed()
}

// ------------------------------------------------------------------ Chain

export const NO_KEY_MESSAGE =
  'No API key yet. Go to Settings (⚙️) and add your free Gemini API key — get one from Google AI Studio.'
export const BUSY_MESSAGE = 'Astra is busy right now — try again in a minute.'
export const BAD_KEY_MESSAGE =
  'That API key did not work. Check the key in Settings — it must be a Gemini API key from Google AI Studio.'

const env = (name: string): string =>
  (import.meta.env[name] as string | undefined) ?? ''

/**
 * One pass of the provider chain in order until one answers. Never surfaces a
 * limit/quota/429/503 message to the user.
 */
async function runChainOnce(req: ChainRequest): Promise<ChainResult & { keyError?: boolean }> {
  const { geminiKey, systemText, history, userText } = req

  const groqKey = env('VITE_GROQ_API_KEY')
  const githubPat = env('VITE_GITHUB_PAT')
  const openRouterKey = env('VITE_OPENROUTER_API_KEY')
  const cerebrasKey = env('VITE_CEREBRAS_API_KEY')

  const anyKeyConfigured =
    geminiKey.length > 0 ||
    groqKey.length > 0 ||
    githubPat.length > 0 ||
    openRouterKey.length > 0 ||
    cerebrasKey.length > 0
  if (!anyKeyConfigured) {
    // No keys at all — Pollinations is keyless, so it is still the last
    // resort. Only when it also fails do we ask for a key.
    const pollinations = await callPollinations(systemText, history, userText)
    if (pollinations.ok && pollinations.text) {
      return { ok: true, text: pollinations.text }
    }
    return { ok: false, text: NO_KEY_MESSAGE }
  }

  // True when Gemini is the ONLY configured provider: only then is a
  // Gemini key error worth surfacing instead of the generic busy line.
  const geminiOnly =
    !groqKey && !githubPat && !openRouterKey && !cerebrasKey
  let sawGeminiKeyError = false

  // a–b. Gemini: primary model, then the two fallbacks.
  if (geminiKey) {
    for (const model of [GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]) {
      const attempt = await callGemini(
        geminiKey,
        model,
        systemText,
        history,
        userText,
      )
      if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
      if (attempt.keyError) {
        // Bad key fails the same on every Gemini model — stop Gemini.
        sawGeminiKeyError = true
        break
      }
      await sleep(RETRY_DELAY_MS)
    }
  }

  // c. Groq (skip silently when no key).
  if (groqKey) {
    const attempt = await callOpenAiCompatible(
      'https://api.groq.com/openai/v1/chat/completions',
      groqKey,
      GROQ_MODEL,
      systemText,
      history,
      userText,
    )
    if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
    await sleep(RETRY_DELAY_MS)
  }

  // d. GitHub Models (skip silently when no PAT).
  if (githubPat) {
    for (const model of GITHUB_MODELS) {
      const attempt = await callOpenAiCompatible(
        'https://models.github.ai/inference/chat/completions',
        githubPat,
        model,
        systemText,
        history,
        userText,
      )
      if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
      if (attempt.keyError) break
      await sleep(RETRY_DELAY_MS)
    }
  }

  // e. OpenRouter — free models discovered live, never hardcoded.
  if (openRouterKey) {
    const freeModels = await fetchOpenRouterFreeModels(openRouterKey)
    if (freeModels) {
      for (const model of freeModels) {
        const attempt = await callOpenAiCompatible(
          'https://openrouter.ai/api/v1/chat/completions',
          openRouterKey,
          model,
          systemText,
          history,
          userText,
        )
        if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
        if (attempt.keyError) break
        await sleep(RETRY_DELAY_MS)
      }
    }
  }

  // f. Cerebras (skip silently when no key).
  if (cerebrasKey) {
    const attempt = await callOpenAiCompatible(
      'https://api.cerebras.ai/v1/chat/completions',
      cerebrasKey,
      CEREBRAS_MODEL,
      systemText,
      history,
      userText,
    )
    if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
    await sleep(RETRY_DELAY_MS)
  }

  // g. Pollinations — keyless, always the last resort.
  const pollinations = await callPollinations(systemText, history, userText)
  if (pollinations.ok && pollinations.text) {
    return { ok: true, text: pollinations.text }
  }

  // Everything failed. A key problem is only named when Gemini was the
  // only provider that could have answered.
  if (sawGeminiKeyError && geminiOnly) {
    return { ok: false, text: BAD_KEY_MESSAGE, keyError: true }
  }
  return { ok: false, text: BUSY_MESSAGE }
}

/**
 * Run the provider chain, retrying the whole chain when it fails.
 * Ronnie's mobile connection drops for seconds at a time — one pass dies
 * on the drop, but a retry a few seconds later usually gets through.
 * Key errors are not retried (retrying a bad key never helps).
 */
export async function runProviderChain(req: ChainRequest): Promise<ChainResult> {
  let last: ChainResult = { ok: false, text: BUSY_MESSAGE }
  for (let pass = 0; pass < 3; pass++) {
    const attempt = await runChainOnce(req)
    if (attempt.ok && attempt.text) return { ok: true, text: attempt.text }
    last = { ok: false, text: attempt.text }
    if (attempt.keyError) break
    if (pass < 2) await sleep(pass === 0 ? 5000 : 10000)
  }
  return last
}
