import { useLanguageStore } from '@/store/languageStore'
import { getTranslation } from '@/lib/translations'

export const useTranslation = () => {
  const lang = useLanguageStore((state) => state.language)

  return {
    t: (key: string) => getTranslation(lang, key),
    lang,
  }
}