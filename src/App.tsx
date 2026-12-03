import { useEffect, useRef, useState } from 'react'
import { askGemini, hasBuiltinKey } from './lib/gemini'
import { clearMessages, loadApiKey, loadMessages, saveApiKey, saveMessages } from './lib/store'
import { MODES, type ChatMessage, type ChatMode } from './lib/types'
import { ASTRA_LOGO } from './lib/logo';
import {
  detectBuildRequest,
  startApkBuild,
  startVideoBuild,
  type BuildJob,
} from './lib/builder'
import {
  detectLang,
  generateNarrationAudio,
  recordAudio,
  silentWavBase64,
  speak,
  speakWithGemini,
  stopSpeaking,
  transcribeAudio,
  type SpokenAudio,
} from './lib/voice'

type View = 'home' | 'chat' | 'settings'

const CARD_MODES: ChatMode[] = ['code', 'video', 'apps', 'games']

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/** First fenced code block in the text (prefers a tsx block for video code). A block whose closing fence is missing (reply cut off mid-code) is still taken, up to the end of the text. */
function extractCodeBlock(text: string): string | null {
  const tsx = text.match(/```tsx\n([\s\S]*?)(?:```|$)/)
  if (tsx) return tsx[1].trim()
  const any = text.match(/```(?:ts|jsx|javascript|typescript|html)?\n([\s\S]*?)(?:```|$)/)
  return any ? any[1].trim() : null
}

/** First fenced tsx/ts block — the only code a video build accepts. Also accepts an unclosed block (reply cut off mid-code). */
function extractTsxBlock(text: string): string | null {
  const tsx = text.match(/```tsx?\n([\s\S]*?)(?:```|$)/)
  return tsx ? tsx[1].trim() : null
}

/** The spoken narration for a video, from a fenced ```narration block — plain lines in order, no timings or markup. */
function extractNarrationBlock(text: string): string | null {
  const m = text.match(/```narration\n([\s\S]*?)(?:```|$)/)
  const lines = m ? m[1].trim() : ''
  return lines ? lines : null
}

/** Fenced blocks tagged ```file:<path> — the app files Astra outputs for an APK. Also accepts a final block whose closing fence is missing. */
function extractFileBlocks(text: string): Record<string, string> | null {
  const files: Record<string, string> = {}
  const re = /```file:([^\n`]+)\n([\s\S]*?)(?:```|$)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    const path = m[1].trim()
    const content = m[2].trim()
    if (path && content) files[path] = content
  }
  return Object.keys(files).length > 0 ? files : null
}

/** Wrap one self-contained HTML file into a minimal Capacitor + Vite project. */
function singleHtmlProject(appName: string, html: string): Record<string, string> {
  const slug =
    appName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') ||
    'astra-app'
  const appId = `com.astra.built.${slug}`
  return {
    'package.json': JSON.stringify(
      {
        name: slug,
        version: '1.0.0',
        private: true,
        scripts: { build: 'vite build' },
        dependencies: { '@capacitor/core': '^9.0.0' },
        devDependencies: {
          '@capacitor/android': '^9.0.0',
          '@capacitor/cli': '^9.0.0',
          vite: '^8.4.0',
        },
      },
      null,
      2,
    ),
    'capacitor.config.ts': `import type { CapacitorConfig } from '@capacitor/cli';\n\nconst config: CapacitorConfig = {\n  appId: '${appId}',\n  appName: '${appName}',\n  webDir: 'dist',\n};\n\nexport default config;\n`,
    'vite.config.ts': `import { defineConfig } from 'vite';\n\nexport default defineConfig({});\n`,
    'index.html': html,
  }
}

export default function App() {
  const [view, setView] = useState<View>('home')
  const [mode, setMode] = useState<ChatMode>('general')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [apiKey, setApiKey] = useState('')
  const [keyInput, setKeyInput] = useState('')
  const [keySaved, setKeySaved] = useState(false)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [listening, setListening] = useState(false)
  const [recording, setRecording] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [builds, setBuilds] = useState<Record<string, BuildJob>>({})
  const listRef = useRef<HTMLDivElement>(null)
  const stopListenRef = useRef<(() => void) | null>(null)
  const recorderRef = useRef<{ stop: () => Promise<Blob> } | null>(null)
  const speakingAudioRef = useRef<SpokenAudio | null>(null)
  // A key baked into the app counts as ready — no setup needed on the phone.
  const keyReady = Boolean(apiKey) || hasBuiltinKey

  useEffect(() => {
    void (async () => {
      const [key, msgs] = await Promise.all([loadApiKey(), loadMessages()])
      setApiKey(key)
      setKeyInput(key)
      setMessages(msgs)
      setLoaded(true)
    })()
  }, [])

  useEffect(() => {
    if (view === 'chat' && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, sending, view])

  async function persist(next: ChatMessage[]) {
    setMessages(next)
    await saveMessages(next)
  }

  async function send(text: string, sendMode: ChatMode) {
    const clean = text.trim()
    if (!clean || sending) return
    stopSpeaking()
    setSpeakingId(null)
    const userMsg: ChatMessage = { id: uid(), role: 'user', text: clean, mode: sendMode, ts: Date.now() }
    const withUser = [...messages, userMsg]
    await persist(withUser)
    setInput('')
    setMode(sendMode)
    setView('chat')
    setSending(true)
    // Build requests must get the BUILDER's system prompt, not the plain
    // chat one — asking for a video in Chat mode used to make Astra answer
    // like a text assistant ("run this on your computer") and write a scene
    // component with no Root/Composition, so the build could never work.
    // Detect the request FIRST and force the matching mode for this reply.
    const kind = detectBuildRequest(clean)
    const effectiveMode: ChatMode =
      kind === 'video' ? 'video' : kind === 'apk' ? 'apps' : sendMode
    const result = await askGemini(apiKey, effectiveMode, messages, clean)
    const aiMsg: ChatMessage = { id: uid(), role: 'ai', text: result.text, mode: effectiveMode, ts: Date.now() }
    await persist([...withUser, aiMsg])
    setSending(false)
    // In-app builds: if the user asked for a finished file, build it here
    // and show the download link under Astra's reply — never leave the app.
    if (kind === 'video') {
      const code = extractTsxBlock(result.text)
      // The render needs a Root component rendering <Composition id="Video">.
      // If the code lacks it, do NOT attempt a doomed upload+render.
      const hasVideoRoot =
        code !== null &&
        /<Composition[\s\S]*?id=["']Video["']/.test(code) &&
        /export\s+(const|function)\s+Root\b/.test(code)
      if (code && hasVideoRoot) {
        // Voiceover: the narration block becomes spoken audio (Gemini TTS)
        // uploaded as public/narration.wav with the code. If there is no
        // narration block or TTS fails, upload silence of the same length
        // so the render still succeeds with its Audio element.
        setBuilds((prev) => ({
          ...prev,
          [aiMsg.id]: {
            id: uid(),
            kind: 'video',
            status: 'uploading',
            message: 'Making the voice…',
          },
        }))
        const narration = extractNarrationBlock(result.text)
        let audioB64: string | undefined
        if (narration) {
          audioB64 = (await generateNarrationAudio(apiKey, narration)) ?? undefined
        }
        if (!audioB64) {
          const frames = Number(code.match(/durationInFrames=\{(\d+)\}/)?.[1] ?? 900)
          audioB64 = silentWavBase64(Math.max(1, frames / 30))
        }
        void startVideoBuild(
          code,
          'astra-video',
          (job) => setBuilds((prev) => ({ ...prev, [aiMsg.id]: job })),
          audioB64,
        )
      } else {
        // Astra did not output valid Remotion code — say so plainly, in place.
        setBuilds((prev) => ({
          ...prev,
          [aiMsg.id]: {
            id: uid(),
            kind: 'video',
            status: 'failed',
            message: 'The video code came out wrong — ask me again to make the video.',
          },
        }))
      }
    } else if (kind === 'apk') {
      const files =
        extractFileBlocks(result.text) ??
        (() => {
          const html = extractCodeBlock(result.text)
          return html && /<!doctype html|<html/i.test(html)
            ? singleHtmlProject('astra-app', html)
            : null
        })()
      if (files) {
        void startApkBuild(files, 'astra-app', (job) =>
          setBuilds((prev) => ({ ...prev, [aiMsg.id]: job })),
        )
      } else {
        // Astra did not output the app as files — say so plainly, in place.
        setBuilds((prev) => ({
          ...prev,
          [aiMsg.id]: {
            id: uid(),
            kind: 'apk',
            status: 'failed',
            message: 'I could not find the app files in my reply — ask me again to build the APK.',
          },
        }))
      }
    }
  }

  async function handleMic() {
    if (listening) {
      stopListenRef.current?.()
      setListening(false)
      return
    }
    if (recording) {
      const recorder = recorderRef.current
      recorderRef.current = null
      setRecording(false)
      if (!recorder) return
      try {
        const blob = await recorder.stop()
        const text = await transcribeAudio(apiKey, blob)
        setInput(text)
      } catch (err) {
        setVoiceError(err instanceof Error ? err.message : 'Voice input failed — try again.')
      }
      return
    }
    setVoiceError('')
    // Web Speech recognition is unreliable inside the Android WebView —
    // it keeps reporting "Microphone blocked" even after the permission is
    // granted — so always record with MediaRecorder and transcribe with
    // Gemini instead. RECORD_AUDIO is in the manifest, so the system
    // permission prompt appears on the first tap.
    try {
      recorderRef.current = recordAudio()
      setRecording(true)
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : 'Recording is not supported on this device.')
    }
  }

  function stopSpeakingAudio() {
    speakingAudioRef.current?.stop()
    speakingAudioRef.current = null
    stopSpeaking()
  }

  async function handleSpeakReply(m: ChatMessage) {
    if (speakingId === m.id) {
      stopSpeakingAudio()
      setSpeakingId(null)
      return
    }
    stopSpeakingAudio()
    setSpeakingId(m.id)
    try {
      // Gemini TTS first — the device voice stays silent on this phone
      // (no Bangla voice in the WebView), which is why Listen did nothing.
      const spoken = await speakWithGemini(apiKey, m.text)
      speakingAudioRef.current = spoken
      spoken.onEnded(() => {
        speakingAudioRef.current = null
        setSpeakingId((cur) => (cur === m.id ? null : cur))
      })
    } catch {
      // Gemini TTS failed (network/key) — fall back to the device voice.
      speak(m.text, detectLang(m.text))
      window.setTimeout(
        () => setSpeakingId((cur) => (cur === m.id ? null : cur)),
        8000,
      )
    }
  }

  // Copy one message's text (every message gets its own Copy button).
  async function handleCopy(m: ChatMessage) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(m.text)
      } else {
        // Fallback for WebViews without the async clipboard API.
        const ta = document.createElement('textarea')
        ta.value = m.text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      setCopiedId(m.id)
      window.setTimeout(
        () => setCopiedId((cur) => (cur === m.id ? null : cur)),
        1500,
      )
    } catch {
      // No clipboard available — leave the button as-is.
    }
  }

  function openMode(m: ChatMode) {
    setMode(m)
    setView('chat')
  }

  async function handleSaveKey() {
    await saveApiKey(keyInput)
    setApiKey(keyInput.trim())
    setKeySaved(true)
    window.setTimeout(() => setKeySaved(false), 2500)
  }

  async function handleClearChat() {
    await clearMessages()
    setMessages([])
  }

  function micButton() {
    return (
      <button
        type="button"
        className={`mic-btn ${listening || recording ? 'active' : ''}`}
        onClick={() => void handleMic()}
        disabled={sending}
        aria-label={recording ? 'Stop recording' : listening ? 'Stop listening' : 'Speak'}
      >
        {recording ? '■' : listening ? '●' : '🎙️'}
      </button>
    )
  }

  function buildCard(job: BuildJob) {
    return (
      <div className={`build-card ${job.status}`}>
        <span className="build-status">
          {job.status === 'done' ? '✅' : job.status === 'failed' ? '❌' : '⏳'} {job.message}
        </span>
        {job.status === 'done' && job.downloadUrl && (
          <a
            className="build-download-btn"
            href={job.downloadUrl}
            download={job.kind === 'video' ? 'astra-video.zip' : 'astra-app.zip'}
          >
            ⬇ Download {job.kind === 'video' ? 'video' : 'app'}
          </a>
        )}
        {job.runUrl && (
          <a className="build-run-link" href={job.runUrl} target="_blank" rel="noreferrer">
            View build
          </a>
        )}
      </div>
    )
  }

  if (!loaded) {
    return (
      <div className="app loading">
        <img src={ASTRA_LOGO} alt="Astra" className="loading-logo" />
        <p>Loading Astra…</p>
      </div>
    )
  }

  return (
    <div className="app">
      {view === 'home' && (
        <>
          <header className="header">
            <div className="brand">
              <img src={ASTRA_LOGO} alt="Astra logo" className="logo" />
              <div>
                <h1>Astra</h1>
                <span className="tagline">Your AI friend</span>
              </div>
            </div>
            <button className="icon-btn" onClick={() => setView('settings')} aria-label="Settings">
              ⚙️
            </button>
          </header>

          <main className="home">
            <h2 className="greeting">Hi, I&apos;m Astra ✨</h2>
            <p className="subtitle">What do you want to build today?</p>

            <div className="cards">
              {CARD_MODES.map((m) => (
                <button key={m} className="card" onClick={() => openMode(m)}>
                  <span className="card-icon">{MODES[m].icon}</span>
                  <span className="card-label">{MODES[m].label}</span>
                  <span className="card-hint">{MODES[m].hint}</span>
                </button>
              ))}
            </div>

            {messages.length > 0 && (
              <button className="resume-btn" onClick={() => openMode(mode)}>
                ↩ Continue last chat ({messages.length} messages)
              </button>
            )}
            {!keyReady && (
              <button className="key-nudge" onClick={() => setView('settings')}>
                🔑 Add your free Gemini API key to start chatting
              </button>
            )}
          </main>

          {voiceError && <p className="voice-error">{voiceError}</p>}
          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault()
              void send(input, 'general')
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Astra anything…"
              aria-label="Message Astra"
            />
            {micButton()}
            <button type="submit" className="send-btn" disabled={!input.trim() || sending} aria-label="Send">
              ➤
            </button>
          </form>
        </>
      )}

      {view === 'chat' && (
        <>
          <header className="header">
            <button className="icon-btn" onClick={() => setView('home')} aria-label="Back">
              ←
            </button>
            <div className="brand">
              <img src={ASTRA_LOGO} alt="Astra logo" className="logo small" />
              <div>
                <h1>Astra</h1>
                <span className="tagline">{MODES[mode].label} mode</span>
              </div>
            </div>
            <button
              className="icon-btn"
              onClick={() => {
                if (window.confirm('Clear this chat?')) void handleClearChat()
              }}
              aria-label="Clear chat"
            >
              🗑️
            </button>
          </header>

          <div className="messages" ref={listRef}>
            {messages.length === 0 && (
              <div className="empty">
                <img src={ASTRA_LOGO} alt="Astra" className="empty-logo" />
                <p>
                  {MODES[mode].icon} {MODES[mode].label} mode — {MODES[mode].hint}.
                  <br />
                  Type below to start.
                </p>
                {!keyReady && (
                  <button className="key-nudge" onClick={() => setView('settings')}>
                    🔑 Add your free Gemini API key first
                  </button>
                )}
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id}>
                <div className={`bubble-row ${m.role}`}>
                  {m.role === 'ai' && (
                    <img src={ASTRA_LOGO} alt="" className="bubble-avatar" />
                  )}
                  <div className={`bubble ${m.role}`}>
                    {m.text}
                    {m.role === 'ai' && (
                      <div className="bubble-action">
                        <button className="speak-btn" onClick={() => handleSpeakReply(m)} aria-label="Listen to reply">
                          {speakingId === m.id ? '🔇 Stop' : '🔊 Listen'}
                        </button>
                        <button className="copy-btn" onClick={() => void handleCopy(m)} aria-label="Copy this message">
                          {copiedId === m.id ? '✓ Copied' : '📋 Copy'}
                        </button>
                        {!keyReady && (
                          <button onClick={() => setView('settings')}>Add API key in Settings →</button>
                        )}
                      </div>
                    )}
                    {m.role === 'user' && (
                      <div className="bubble-action">
                        <button className="copy-btn" onClick={() => void handleCopy(m)} aria-label="Copy this message">
                          {copiedId === m.id ? '✓ Copied' : '📋 Copy'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                {builds[m.id] && buildCard(builds[m.id])}
              </div>
            ))}
            {sending && (
              <div className="bubble-row ai">
                <img src={ASTRA_LOGO} alt="" className="bubble-avatar" />
                <div className="bubble ai typing">Astra is thinking…</div>
              </div>
            )}
          </div>

          {voiceError && <p className="voice-error">{voiceError}</p>}
          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault()
              void send(input, mode)
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Message Astra (${MODES[mode].label})…`}
              aria-label="Message Astra"
            />
            {micButton()}
            <button type="submit" className="send-btn" disabled={!input.trim() || sending} aria-label="Send">
              ➤
            </button>
          </form>
        </>
      )}

      {view === 'settings' && (
        <>
          <header className="header">
            <button className="icon-btn" onClick={() => setView('home')} aria-label="Back">
              ←
            </button>
            <div className="brand">
              <h1>Settings</h1>
            </div>
          </header>

          <main className="settings">
            <h2>🔑 Gemini API key</h2>
            {hasBuiltinKey ? (
              <p>
                ✓ A key is already built into this app — it works without adding
                one. Only add your own key here if you want to use a different one.
              </p>
            ) : (
              <p>
                Astra talks through Google&apos;s free Gemini API. Your key stays only on
                this phone — it is never sent anywhere except to Google.
              </p>
            )}
            <p>
              Get a free key:{' '}
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
                aistudio.google.com/apikey
              </a>
            </p>
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Paste your Gemini API key here"
              className="key-input"
              aria-label="Gemini API key"
            />
            <div className="settings-row">
              <button className="primary-btn" onClick={() => void handleSaveKey()}>
                Save key
              </button>
              <button
                className="danger-btn"
                onClick={() => {
                  void (async () => {
                    await saveApiKey('')
                    setApiKey('')
                    setKeyInput('')
                  })()
                }}
              >
                Remove key
              </button>
            </div>
            {keySaved && <p className="saved-note">✓ Key saved on this device.</p>}
            {apiKey && <p className="saved-note">✓ A key is saved (hidden for safety).</p>}

            <hr />
            <h2>💬 Chat history</h2>
            <p>Messages are saved only on this phone.</p>
            <button
              className="danger-btn"
              onClick={() => {
                if (window.confirm('Clear all chat history?')) void handleClearChat()
              }}
            >
              Clear all chat history
            </button>

            <hr />
            <p className="version">Astra — v0.2.0 · chat + voice + in-app video &amp; app builds</p>
          </main>
        </>
      )}
    </div>
  )
}
