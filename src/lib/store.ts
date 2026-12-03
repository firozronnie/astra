import { Preferences } from '@capacitor/preferences'
import type { ChatMessage } from './types'

const KEY_API = 'astra.geminiApiKey'
const KEY_MESSAGES = 'astra.messages'

/** Storage: Capacitor Preferences on device, localStorage fallback on web. */
async function get(key: string): Promise<string | null> {
  try {
    const { value } = await Preferences.get({ key })
    if (value !== null) return value
  } catch {
    // fall through to localStorage
  }
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

async function set(key: string, value: string): Promise<void> {
  try {
    await Preferences.set({ key, value })
  } catch {
    // ignore, localStorage below is the fallback
  }
  try {
    localStorage.setItem(key, value)
  } catch {
    // storage unavailable — in-memory only
  }
}

async function remove(key: string): Promise<void> {
  try {
    await Preferences.remove({ key })
  } catch {
    // ignore
  }
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

export async function loadApiKey(): Promise<string> {
  return (await get(KEY_API)) ?? ''
}

export async function saveApiKey(key: string): Promise<void> {
  const clean = key.trim()
  if (clean) await set(KEY_API, clean)
  else await remove(KEY_API)
}

export async function loadMessages(): Promise<ChatMessage[]> {
  const raw = await get(KEY_MESSAGES)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (m): m is ChatMessage =>
        typeof m === 'object' &&
        m !== null &&
        typeof (m as ChatMessage).id === 'string' &&
        ((m as ChatMessage).role === 'user' || (m as ChatMessage).role === 'ai') &&
        typeof (m as ChatMessage).text === 'string',
    )
  } catch {
    return []
  }
}

export async function saveMessages(messages: ChatMessage[]): Promise<void> {
  await set(KEY_MESSAGES, JSON.stringify(messages.slice(-200)))
}

export async function clearMessages(): Promise<void> {
  await remove(KEY_MESSAGES)
}
