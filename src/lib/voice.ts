// Astra voice: speech-to-text + text-to-speech.
//
// Two input paths, by design:
//   1. Web Speech recognition (startListening) — free, on-device where the
//      browser supports it, instant interim results. This is the first try.
//   2. MediaRecorder + Gemini transcription (recordAudio + transcribeAudio)
//      — the fallback when SpeechRecognition is missing. This is the path
//      that actually works inside an Android WebView (Capacitor), where
//      Web Speech recognition historically does NOT work.
//
// No new dependencies. Every function guards for missing browser APIs so
// it is safe to call on desktop too.

import { BUILTIN_API_KEY, GEMINI_MODEL } from './gemini'

export type SpeakLang = 'bn' | 'en'

/* ------------------------------------------------------------------ */
/* Minimal Web Speech API types (not in TypeScript's DOM lib).         */
/* ------------------------------------------------------------------ */

interface SpeechRecognitionAlternative {
  transcript: string
  confidence: number
}

interface SpeechRecognitionResult {
  readonly length: number
  isFinal: boolean
  item(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
}

interface SpeechRecognitionResultList {
  readonly length: number
  item(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
  resultIndex: number
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string
  message?: string
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition
}

interface WindowWithSpeechRecognition {
  SpeechRecognition?: SpeechRecognitionConstructor
  webkitSpeechRecognition?: SpeechRecognitionConstructor
}

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as WindowWithSpeechRecognition
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

/* ------------------------------------------------------------------ */
/* 1. Availability                                                     */
/* ------------------------------------------------------------------ */

/** True when the browser offers Web Speech recognition. */
export function isSpeechRecognitionAvailable(): boolean {
  return getSpeechRecognitionConstructor() !== null
}

/* ------------------------------------------------------------------ */
/* 2. Live speech recognition (Web Speech API)                         */
/* ------------------------------------------------------------------ */

/**
 * Listen once (continuous=false) with interim results.
 * Calls onResult with the running transcript; isFinal is true only for
 * the final result, which is when the caller should send the message.
 * `lang` defaults to 'bn-BD' (Bangla); pass 'en-US' for English.
 * Returns a stop function — safe to call at any time, even after end.
 */
export function startListening(
  onResult: (text: string, isFinal: boolean) => void,
  onError: (msg: string) => void,
  lang = 'bn-BD',
): () => void {
  const Ctor = getSpeechRecognitionConstructor()
  if (!Ctor) {
    onError('Voice input is not supported in this browser — try recording instead.')
    return () => undefined
  }

  const recognition = new Ctor()
  recognition.continuous = false
  recognition.interimResults = true
  recognition.lang = lang

  let stopped = false

  recognition.onresult = (event: SpeechRecognitionEvent) => {
    let text = ''
    let isFinal = false
    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i]
      text += result[0]?.transcript ?? ''
      if (result.isFinal) isFinal = true
    }
    onResult(text.trim(), isFinal)
  }

  recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
    switch (event.error) {
      case 'not-allowed':
      case 'service-not-allowed':
        onError('Microphone blocked — allow mic access and try again.')
        break
      case 'no-speech':
        onError("Didn't hear anything — try again.")
        break
      case 'audio-capture':
        onError('No microphone found on this device.')
        break
      case 'network':
        onError('Voice input needs internet — check your connection and try again.')
        break
      case 'aborted':
        // Caused by our own stop(); not an error for the user.
        break
      default:
        onError(`Voice input failed (${event.error}). Try again.`)
        break
    }
  }

  recognition.onend = () => {
    stopped = true
  }

  try {
    recognition.start()
  } catch {
    onError('Could not start voice input — try again.')
    return () => undefined
  }

  return () => {
    if (stopped) return
    stopped = true
    try {
      recognition.stop()
    } catch {
      try {
        recognition.abort()
      } catch {
        // Already ended; nothing to stop.
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* 3. Audio recording (MediaRecorder) — the on-device fallback path    */
/* ------------------------------------------------------------------ */

export interface AudioRecorder {
  /** Stop recording and resolve with the recorded audio. Rejects if the mic was denied. */
  stop: () => Promise<Blob>
}

/**
 * Start capturing microphone audio. Returns synchronously so the caller
 * can show a "recording…" state immediately; the mic permission prompt
 * resolves in the background, and stop() waits for it — so if the user
 * denied the mic, stop() rejects with a clear error instead of hanging.
 */
export function recordAudio(): AudioRecorder {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices?.getUserMedia ||
    typeof MediaRecorder === 'undefined'
  ) {
    throw new Error('Audio recording is not supported in this browser.')
  }

  const chunks: Blob[] = []
  let recorder: MediaRecorder | null = null
  let stream: MediaStream | null = null
  let setupError: Error | null = null

  const ready: Promise<void> = navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((s) => {
      stream = s
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : ''
      recorder = new MediaRecorder(
        s,
        mimeType ? { mimeType } : undefined,
      )
      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data.size > 0) chunks.push(event.data)
      }
      recorder.start()
    })
    .catch((err: unknown) => {
      setupError =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? new Error('Microphone blocked — allow mic access and try again.')
          : new Error('Could not access the microphone.')
    })

  const stop = async (): Promise<Blob> => {
    await ready
    if (setupError) throw setupError
    if (!recorder) throw new Error('Recording never started.')
    const rec: MediaRecorder = recorder
    if (rec.state === 'inactive') {
      stream?.getTracks().forEach((t) => t.stop())
      return new Blob(chunks, { type: rec.mimeType || 'audio/webm' })
    }
    return new Promise<Blob>((resolve, reject) => {
      rec.onstop = () => {
        stream?.getTracks().forEach((t) => t.stop())
        resolve(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }))
      }
      rec.onerror = () => {
        stream?.getTracks().forEach((t) => t.stop())
        reject(new Error('Recording failed — try again.'))
      }
      try {
        rec.stop()
      } catch {
        stream?.getTracks().forEach((t) => t.stop())
        reject(new Error('Recording failed — try again.'))
      }
    })
  }

  return { stop }
}

/* ------------------------------------------------------------------ */
/* 4. Gemini transcription (fallback when SpeechRecognition is missing) */
/* ------------------------------------------------------------------ */

function blobToBase64(blob: Blob): Promise<string> {
  return blob.arrayBuffer().then((buffer) => {
    const bytes = new Uint8Array(buffer)
    const chunkSize = 0x8000
    let binary = ''
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
    }
    return btoa(binary)
  })
}

interface TranscribeResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> }
  }>
  error?: { message?: string }
}

/**
 * Transcribe a recorded audio Blob with Gemini (gemini-3.8-flash).
 * Uses the passed apiKey, falling back to the key baked into the app.
 * Returns only the transcript text. Throws a clear Error on failure —
 * the caller shows a friendly line to the user.
 */
export async function transcribeAudio(apiKey: string, audio: Blob): Promise<string> {
  const key = apiKey || BUILTIN_API_KEY
  if (!key) {
    throw new Error('No API key yet — add a free Gemini API key in Settings first.')
  }

  const base64 = await blobToBase64(audio)
  let res: Response
  try {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Transcribe the audio exactly, in the language spoken (Bangla or English). Return only the transcript text, nothing else.',
                },
                {
                  inlineData: {
                    mimeType: audio.type || 'audio/webm',
                    data: base64,
                  },
                },
              ],
            },
          ],
          generationConfig: { temperature: 0 },
        }),
      },
    )
  } catch {
    throw new Error('No internet connection — check your connection and try again.')
  }

  let data: TranscribeResponse | null = null
  try {
    data = (await res.json()) as TranscribeResponse
  } catch {
    throw new Error('Voice transcription failed — try again.')
  }

  if (!res.ok) {
    if (res.status === 400 || res.status === 403) {
      throw new Error('That API key did not work — check the key in Settings.')
    }
    throw new Error('Voice transcription failed — try again in a minute.')
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim()
  if (!text) {
    throw new Error("Could not hear any words in the recording — try again.")
  }
  return text
}

/* ------------------------------------------------------------------ */
/* 5. Text-to-speech (speak Astra's replies aloud)                     */
/* ------------------------------------------------------------------ */

/** Strip anything that sounds bad or confusing when read aloud. */
function cleanForSpeech(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ') // fenced code blocks
    .replace(/`[^`]*`/g, ' ') // inline code
    .replace(/https?:\/\/\S+/g, ' ') // URLs
    .replace(/www\.\S+/g, ' ')
    // Emoji and pictographs (incl. ZWJ sequences and variation selectors).
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, ' ')
    .replace(/[*_#>|~]/g, ' ') // leftover markdown markers
    .replace(/\s+/g, ' ')
    .trim()
}

function pickVoice(lang: SpeakLang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const voices = window.speechSynthesis.getVoices()
  if (voices.length === 0) return null
  const prefix = lang === 'bn' ? 'bn' : 'en'
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null
  )
}

/**
 * Speak text aloud. Cancels any speech already in progress first.
 * Bangla ('bn') prefers a bn-IN / bn-BD voice when the device has one,
 * otherwise the default voice; same for English. Silently does nothing
 * where speech synthesis is unavailable. Long replies are capped so a
 * multi-paragraph answer does not talk for minutes.
 */
export function speak(text: string, lang: SpeakLang = 'bn'): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const clean = cleanForSpeech(text)
  if (!clean) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(
    clean.length > 800 ? `${clean.slice(0, 800)}…` : clean,
  )
  utterance.lang = lang === 'bn' ? 'bn-BD' : 'en-US'
  const voice = pickVoice(lang)
  if (voice) utterance.voice = voice
  window.speechSynthesis.speak(utterance)
}

/** Stop any speech currently playing. Safe to call when nothing is speaking. */
export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
}

/** True while Astra is speaking aloud. */
export function isSpeaking(): boolean {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false
  return window.speechSynthesis.speaking
}

/* ------------------------------------------------------------------ */
/* 5b. Gemini TTS — the Listen path that actually speaks.               */
/* ------------------------------------------------------------------ */

/**
 * The phone's built-in voice (Web Speech, `speak` above) stays silent on
 * Ronnie's phone — the Android WebView has no Bangla voice installed, so
 * Listen did nothing when tapped (2026-12-03). Gemini TTS generates real
 * Bangla speech audio with the same key the chat already uses, so Listen
 * actually speaks. Model verified against the Firebase AI Logic docs
 * (updated 2026-12-02): gemini-3.8-flash-tts (or gemini-3.8-flash-lite-tts),
 * generateContent with responseModalities AUDIO; the response is a complete
 * WAV file (16-bit PCM, 24 kHz, mono) in
 * candidates[0].content.parts[0].inlineData.data.
 */
export const GEMINI_TTS_MODEL = 'gemini-3.8-flash-tts'

export interface SpokenAudio {
  stop: () => void
  onEnded: (cb: () => void) => void
}

export async function speakWithGemini(
  apiKey: string,
  text: string,
): Promise<SpokenAudio> {
  const key = apiKey || BUILTIN_API_KEY
  if (!key) throw new Error('No Gemini key — Listen needs the built-in key.')
  const clean = cleanForSpeech(text)
  if (!clean) throw new Error('Nothing to speak.')
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: clean.slice(0, 800) }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      }),
    },
  )
  if (!res.ok) throw new Error(`Listen failed (${res.status}) — try again.`)
  const data: unknown = await res.json()
  const parts = (data as { candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[] })
    ?.candidates?.[0]?.content?.parts ?? []
  const b64 = parts.find((p) => p?.inlineData?.data)?.inlineData?.data
  if (!b64) throw new Error('Listen got no audio — try again.')
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const url = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
  const audio = new Audio(url)
  let ended: (() => void) | null = null
  audio.onended = () => {
    URL.revokeObjectURL(url)
    ended?.()
  }
  audio.onerror = () => {
    URL.revokeObjectURL(url)
    ended?.()
  }
  await audio.play()
  return {
    stop: () => {
      audio.pause()
      URL.revokeObjectURL(url)
    },
    onEnded: (cb) => {
      ended = cb
    },
  }
}

/* ------------------------------------------------------------------ */
/* 5b. Narration audio for video renders                                */
/* ------------------------------------------------------------------ */

/**
 * Generate the spoken narration for a video and return the WAV as a
 * base64 string (same Gemini TTS endpoint as Listen). Returns null when
 * TTS fails — the caller falls back to silence so the render still
 * succeeds. 90s cap: on a slow connection a big WAV can take a while.
 */
export async function generateNarrationAudio(
  apiKey: string,
  text: string,
): Promise<string | null> {
  const key = apiKey || BUILTIN_API_KEY
  if (!key) return null
  const clean = cleanForSpeech(text)
  if (!clean) return null
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 90_000)
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: clean.slice(0, 800) }] }],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        }),
        signal: ctrl.signal,
      },
    )
    clearTimeout(timer)
    if (!res.ok) return null
    const data: unknown = await res.json()
    const parts = (data as { candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[] })
      ?.candidates?.[0]?.content?.parts ?? []
    return parts.find((p) => p?.inlineData?.data)?.inlineData?.data ?? null
  } catch {
    return null
  }
}

/**
 * A silent WAV (16-bit PCM, 24 kHz, mono) of `seconds`, as base64 — used
 * when TTS fails so the video still renders with its Audio element.
 */
export function silentWavBase64(seconds: number): string {
  const rate = 24000
  const samples = Math.max(1, Math.floor(seconds * rate))
  const dataSize = samples * 2
  const buf = new ArrayBuffer(44 + dataSize)
  const v = new DataView(buf)
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i))
  }
  writeStr(0, 'RIFF')
  v.setUint32(4, 36 + dataSize, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true)
  v.setUint16(22, 1, true)
  v.setUint32(24, rate, true)
  v.setUint32(28, rate * 2, true)
  v.setUint16(32, 2, true)
  v.setUint16(34, 16, true)
  writeStr(36, 'data')
  v.setUint32(40, dataSize, true)
  const bytes = new Uint8Array(buf)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(bin)
}

/* ------------------------------------------------------------------ */
/* 6. Language detection                                               */
/* ------------------------------------------------------------------ */

/** Bangla if the text contains any Bengali-script character, else English. */
export function detectLang(text: string): SpeakLang {
  return /[\u0980-\u09FF]/.test(text) ? 'bn' : 'en'
}
