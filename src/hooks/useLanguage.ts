import { useState, useEffect } from 'react'
import { TRANSLATIONS, type Language, type TranslationKey } from '@/lib/constants'
import { loadLanguage, saveLanguage } from '@/lib/storage'

export function useLanguage() {
  const [lang, setLang] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLang = loadLanguage()
    if (savedLang) {
      setLang(savedLang)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      saveLanguage(lang)
    }
  }, [lang, mounted])

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'))
  }

  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['en'][key] || key
  }

  return { lang, toggleLanguage, t, mounted }
}
