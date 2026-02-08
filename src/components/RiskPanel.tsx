import { AlertTriangle, Info } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLanguage } from '@/hooks/useLanguage'
import { type RiskResult, getRiskProgressColor } from '@/lib/risk'

interface RiskPanelProps {
  risk: RiskResult | null
}

export function RiskPanel({ risk }: RiskPanelProps) {
  const { t } = useLanguage()

  if (!risk) return null

  const { score, level, reasons } = risk

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-green-600 dark:text-green-400'
      case 'medium':
        return 'text-amber-600 dark:text-amber-400'
      case 'high':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-muted-foreground'
    }
  }

  const getLevelBg = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30'
      case 'medium':
        return 'bg-amber-100 dark:bg-amber-900/30'
      case 'high':
        return 'bg-red-100 dark:bg-red-900/30'
      default:
        return 'bg-muted'
    }
  }

  const progressColor = getRiskProgressColor(level)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          {t('riskSignals')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{t('riskScore')}</span>
            <span className={`text-lg font-bold ${getLevelColor(level)}`}>
              {score}/100
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${progressColor}`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {/* Level */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">{t('riskLevel')}:</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getLevelColor(
              level
            )} ${getLevelBg(level)}`}
          >
            {t(level)}
          </span>
        </div>

        {/* Reasons */}
        {reasons.length > 0 && (
          <div className="space-y-2">
            <span className="text-sm font-medium">{t('reasons')}:</span>
            <ul className="space-y-1">
              {reasons.map((reason, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="text-primary mt-1">•</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Disclaimer */}
        <Alert variant="default" className="bg-muted/50">
          <Info className="h-4 w-4" />
          <AlertDescription className="text-xs">
            <span className="font-medium">{t('disclaimer')}:</span>{' '}
            {t('disclaimerText')}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
