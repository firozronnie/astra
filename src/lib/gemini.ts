import { MODES, type ChatMessage, type ChatMode } from './types'
import { KNOWLEDGE_SUMMARY, REPOS_FULL, wantsRepoList } from './knowledge'
import {
  GEMINI_FALLBACK_MODELS,
  GEMINI_MODEL,
  runProviderChain,
} from './providers'

export { GEMINI_MODEL, GEMINI_FALLBACK_MODELS }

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

/**
 * Send one user message with the recent chat history.
 *
 * Delegates to the no-limit provider chain (src/lib/providers.ts): Gemini
 * first, then Groq, GitHub Models, OpenRouter free models, Cerebras, and
 * finally keyless Pollinations — auto-switching silently on any limit,
 * quota, overload or empty reply, so the user never sees one.
 * Returns a friendly message instead of throwing, so the UI never crashes.
 */
export async function askGemini(
  apiKey: string,
  mode: ChatMode,
  history: ChatMessage[],
  userText: string,
): Promise<GeminiResult> {
  const systemText =
    MODES[mode].system +
    '\n\n' +
    KNOWLEDGE_SUMMARY +
    (wantsRepoList(userText) ? '\n\nFull repo/skill list:\n' + REPOS_FULL : '')

  return runProviderChain({
    geminiKey: apiKey || BUILTIN_API_KEY,
    systemText,
    history,
    userText,
  })
}
