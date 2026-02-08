import { Shield, AlertTriangle } from 'lucide-react'
import { PasteAnalyzer } from '@/components/PasteAnalyzer'
import { useLanguage } from '@/hooks/useLanguage'
import { OFFICIAL_LINKS } from '@/lib/constants'

export function Home() {
  const { t } = useLanguage()

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('siteName')}</h1>
        <p className="text-muted-foreground">{t('tagline')}</p>
      </div>

      {/* Disclaimer Banner */}
      <div className="mb-6 p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-amber-800 dark:text-amber-300">
              {t('disclaimer')}
            </p>
            <p className="text-amber-700 dark:text-amber-400 mt-1">
              {t('disclaimerText')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Analyzer */}
      <PasteAnalyzer />

      {/* Quick Help */}
      <div className="mt-8 p-4 rounded-lg border bg-muted/50">
        <h3 className="font-semibold mb-3">Emergency Contacts</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <a
            href={OFFICIAL_LINKS.helpline1930}
            className="flex items-center gap-3 p-3 rounded-lg bg-background border hover:border-primary transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <span className="text-red-600 dark:text-red-400 font-bold">1930</span>
            </div>
            <div>
              <p className="font-medium">National Cyber Fraud Helpline</p>
              <p className="text-xs text-muted-foreground">Call immediately if money lost</p>
            </div>
          </a>
          <a
            href={OFFICIAL_LINKS.cybercrimePortal}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg bg-background border hover:border-primary transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-medium">Cyber Crime Portal</p>
              <p className="text-xs text-muted-foreground">File official complaint</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
