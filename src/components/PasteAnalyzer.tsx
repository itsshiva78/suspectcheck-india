import { useState } from 'react'
import { AlertTriangle, Scan, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLanguage } from '@/hooks/useLanguage'
import { extractAll, type ExtractionResult } from '@/lib/extract'
import { calculateRisk, type RiskResult } from '@/lib/risk'
import { ResultList } from './ResultList'
import { RiskPanel } from './RiskPanel'
import { Checklist } from './Checklist'

export function PasteAnalyzer() {
  const { t } = useLanguage()
  const [text, setText] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [extracted, setExtracted] = useState<ExtractionResult | null>(null)
  const [risk, setRisk] = useState<RiskResult | null>(null)

  const handleAnalyze = () => {
    if (!text.trim()) return

    setAnalyzing(true)

    // Small delay to show analyzing state
    setTimeout(() => {
      const result = extractAll(text)
      const riskResult = calculateRisk(text, result)
      setExtracted(result)
      setRisk(riskResult)
      setAnalyzing(false)
    }, 300)
  }

  const handleClear = () => {
    setText('')
    setExtracted(null)
    setRisk(null)
  }

  const hasUssd = extracted && extracted.ussdCodes.length > 0

  return (
    <div className="space-y-6">
      {/* USSD Warning */}
      {hasUssd && (
        <Alert variant="destructive" className="border-destructive/50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="font-medium">
            {t('ussdWarning')}
          </AlertDescription>
        </Alert>
      )}

      {/* Paste Area */}
      <div className="space-y-3">
        <label htmlFor="message" className="text-sm font-medium">
          {t('pasteMessage')}
        </label>
        <Textarea
          id="message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste suspicious SMS, WhatsApp message, or email text here..."
          className="min-h-[150px] resize-y"
        />
        <div className="flex gap-2">
          <Button
            onClick={handleAnalyze}
            disabled={!text.trim() || analyzing}
            className="flex-1"
          >
            <Scan className="h-4 w-4 mr-2" />
            {analyzing ? t('analyzing') : t('analyze')}
          </Button>
          <Button
            variant="outline"
            onClick={handleClear}
            disabled={!text}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {t('clear')}
          </Button>
        </div>
      </div>

      {/* Results */}
      {extracted && (
        <div className="space-y-6">
          <RiskPanel risk={risk} />
          <ResultList extracted={extracted} />
          <Checklist />
        </div>
      )}
    </div>
  )
}
