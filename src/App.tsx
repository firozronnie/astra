import { useEffect, useRef, useState } from 'react'
import { askGemini, hasBuiltinKey } from './lib/gemini'
import { clearMessages, loadApiKey, loadMessages, saveApiKey, saveMessages } from './lib/store'
import { MODES, type ChatMessage, type ChatMode } from './lib/types'
import { ASTRA_LOGO } from './lib/logo';

type View = 'home' | 'chat' | 'settings'

const CARD_MODES: ChatMode[] = ['code', 'video', 'apps', 'games']

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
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
  const listRef = useRef<HTMLDivElement>(null)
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
    const userMsg: ChatMessage = { id: uid(), role: 'user', text: clean, mode: sendMode, ts: Date.now() }
    const withUser = [...messages, userMsg]
    await persist(withUser)
    setInput('')
    setMode(sendMode)
    setView('chat')
    setSending(true)
    const result = await askGemini(apiKey, sendMode, messages, clean)
    const aiMsg: ChatMessage = { id: uid(), role: 'ai', text: result.text, mode: sendMode, ts: Date.now() }
    await persist([...withUser, aiMsg])
    setSending(false)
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
              <div key={m.id} className={`bubble-row ${m.role}`}>
                {m.role === 'ai' && (
                  <img src={ASTRA_LOGO} alt="" className="bubble-avatar" />
                )}
                <div className={`bubble ${m.role}`}>
                  {m.text}
                  {m.role === 'ai' && !keyReady && (
                    <div className="bubble-action">
                      <button onClick={() => setView('settings')}>Add API key in Settings →</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="bubble-row ai">
                <img src={ASTRA_LOGO} alt="" className="bubble-avatar" />
                <div className="bubble ai typing">Astra is thinking…</div>
              </div>
            )}
          </div>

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
            <p className="version">Astra — Stage 1 (chat + code core) · v0.1.0</p>
          </main>
        </>
      )}
    </div>
  )
}
