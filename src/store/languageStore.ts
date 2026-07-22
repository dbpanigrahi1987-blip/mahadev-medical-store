import { create } from 'zustand'

interface Language {
  code: 'en' | 'hi' | 'mr'
  name: string
}

interface LanguageStore {
  language: Language['code']
  setLanguage: (lang: Language['code']) => void
  languages: Language[]
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'en',
  languages: [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'mr', name: 'मराठी' },
  ],
  setLanguage: (lang) => {
    set({ language: lang })
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang)
    }
  },
}))