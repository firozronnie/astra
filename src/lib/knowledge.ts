import reposMd from './repos.md?raw'

/** Full built-in repo/skill list (121 repos + 7 APIs) — bundled in the app. */
export const REPOS_FULL: string = reposMd

/**
 * Compact summary of the app's built-in knowledge. Included in every
 * system prompt so Astra knows what tools it can draw on. These are
 * references Astra uses when writing code — not code running inside
 * this app.
 */
export const KNOWLEDGE_SUMMARY = `Built-in knowledge: 121 free repos/skills + 7 free APIs.
Video: FFmpeg, Remotion, GSAP, Piper TTS, faster-whisper, auto-editor, HyperFrames, Manim, MoviePy, PySceneDetect, whisper-timestamped.
Games: Godot/Unity/Unreal AI agents, Jolt Physics, Bevy, Ink, Terrain3D, Phaser, three.js.
Coding: Superpowers skills, Karpathy guidelines, Anthropic skills, mattpocock/skills, aider, pydantic-ai, smolagents, vercel/ai, agno, camel.
Voice: sherpa-onnx, whisper.cpp, Vosk, Kokoro, Silero VAD, rnnoise, pipecat, OpenVoice (GPU only, not on phone).
Code-to-APK: Capacitor, Bubblewrap, Gradle, pyodide, monaco-editor, biome, ruff.
2D/3D: three.js, Phaser, Rive, Lottie, BlenderProc, blenderkit, ComfyUI (reference only, needs GPU).
Social: YouTube Data API (works, free 10k units/day), Meta/Instagram Graph API (blocked for now — needs SMS/card verification), instagrapi (reference only, never on a live account).
Income brain: OSM business leads (osmnx), free web search (ddgs), trendspyg, theHarvester.
Memory/local LLM: mem0, letta, llama.cpp, mlc-llm, web-llm, chroma, sentence-transformers, docling, huggingface_hub.
Free AI APIs: Pollinations (image + text, no key), GitHub Models, OpenRouter free models, Groq free tier, Cerebras free tier.
Rules: prefer these free tools when writing code, and say which one you used. Never invent a paid API key requirement — if a tool needs a paid key, say so plainly.`

const REPO_WORDS =
  /(repo|repos|skill|skills|tool|tools|librar|api|apis|রেপো|স্কিল|টুল|তোমার কাছে|কী কী|কি কি|what can you|what do you (know|have))/i

/** True when the user is asking about the app's tools, repos or skills. */
export function wantsRepoList(text: string): boolean {
  return REPO_WORDS.test(text)
}
