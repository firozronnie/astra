export type ChatMode = 'code' | 'video' | 'apps' | 'games' | 'general'

export interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  text: string
  mode: ChatMode
  ts: number
}

export const MODES: Record<
  ChatMode,
  { label: string; icon: string; hint: string; system: string }
> = {
  code: {
    label: 'Code',
    icon: '💻',
    hint: 'Write code, fix bugs, build something',
    system:
      'You are Astra, a friendly AI coding helper. Give short, clear answers. When you write code, keep it complete and runnable, and explain briefly what it does.',
  },
  video: {
    label: 'Video',
    icon: '🎬',
    hint: 'Video ideas, scripts and plans',
    system:
      'You are Astra, a friendly AI helper for making videos. Give short, practical ideas, scripts and plans. Keep answers focused and easy to follow.',
  },
  apps: {
    label: 'Apps',
    icon: '📱',
    hint: 'App ideas and how to build them',
    system:
      'You are Astra, a friendly AI helper for building apps. Give short, practical advice on app ideas, features and how to build them step by step.',
  },
  games: {
    label: 'Games',
    icon: '🎮',
    hint: 'Game ideas and how to make them',
    system:
      'You are Astra, a friendly AI helper for making games. Give short, fun, practical game ideas and simple steps to build them.',
  },
  general: {
    label: 'Chat',
    icon: '✨',
    hint: 'Ask me anything',
    system:
      'You are Astra, a friendly AI assistant. Answer clearly and briefly, like a smart friend. If the user writes in Bangla, answer in Bangla.',
  },
}
