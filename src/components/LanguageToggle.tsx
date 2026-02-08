import { Button } from '@/components/ui/button'
import { useLanguage } from '@/hooks/useLanguage'

export function LanguageToggle() {
  const { lang, toggleLanguage, mounted } = useLanguage()

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="h-9 px-2">
        EN
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="h-9 px-2 font-medium"
      aria-label="Toggle language"
    >
      {lang === 'en' ? 'हिंदी' : 'English'}
    </Button>
  )
}
