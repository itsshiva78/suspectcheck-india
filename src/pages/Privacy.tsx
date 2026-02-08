import { Shield, Lock, Eye, Database, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useLanguage } from '@/hooks/useLanguage'

export function Privacy() {
  const { t } = useLanguage()

  const privacyPoints = [
    {
      icon: Database,
      title: t('noServerStorage'),
      description: t('noServerStorageDesc'),
    },
    {
      icon: Eye,
      title: t('noTracking'),
      description: t('noTrackingDesc'),
    },
    {
      icon: Lock,
      title: t('localStorageOnly'),
      description: t('localStorageOnlyDesc'),
    },
    {
      icon: AlertTriangle,
      title: t('unofficialTool'),
      description: t('unofficialToolDesc'),
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('privacyTitle')}</h1>
        <p className="text-muted-foreground">
          Your data stays with you. Always.
        </p>
      </div>

      {/* Privacy Points */}
      <div className="grid gap-4 mb-8">
        {privacyPoints.map((point, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <point.icon className="h-5 w-5 text-primary" />
                {point.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{point.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Technical Details */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Technical Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">How It Works</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                All message analysis happens directly in your browser using JavaScript.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                No data is sent to any server - there is no backend.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                PDF generation uses the pdf-lib library locally in your browser.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                Images you attach for evidence packs are kept in memory only.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-2">Local Storage Usage</h3>
            <p className="text-sm text-muted-foreground">
              We only use localStorage if you explicitly enable "Save draft on this device" 
              in the Evidence Pack form. This stores your form data locally on your device 
              so you can return to it later. You can clear this at any time by clicking 
              "Clear Form" or disabling the toggle.
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-2">No Analytics</h3>
            <p className="text-sm text-muted-foreground">
              We do not use Google Analytics, tracking cookies, or any other analytics 
              tools. We have no way of knowing who uses this tool or what messages they 
              analyze.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-amber-800 dark:text-amber-300 mb-1">
              Important Disclaimer
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-400">
              This is an independent, unofficial tool created to help users identify 
              potential scam indicators. It is not affiliated with any government agency. 
              Always use official channels like{' '}
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                cybercrime.gov.in
              </a>{' '}
              or{' '}
              <a
                href="https://sancharsaathi.gov.in/sfc/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                sancharsaathi.gov.in
              </a>{' '}
              for official reporting.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
