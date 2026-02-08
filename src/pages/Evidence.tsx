import { FileText, Shield } from 'lucide-react'
import { EvidenceForm } from '@/components/EvidenceForm'
import { useLanguage } from '@/hooks/useLanguage'

export function Evidence() {
  const { t } = useLanguage()

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <FileText className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('evidencePack')}</h1>
        <p className="text-muted-foreground">
          Build a downloadable evidence pack for reporting
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="font-medium">Privacy First</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            All data stays on your device. The PDF is generated locally in your browser.
          </p>
        </div>
        <div className="p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-5 w-5 text-primary" />
            <h3 className="font-medium">For Official Use</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Attach screenshots and details to support your complaint on official portals.
          </p>
        </div>
      </div>

      {/* Form */}
      <EvidenceForm />
    </div>
  )
}
