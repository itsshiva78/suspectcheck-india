import { AlertTriangle, Phone, Building2, FileText, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useLanguage } from '@/hooks/useLanguage'

export function Checklist() {
  const { t } = useLanguage()

  const immediateActions = [
    { icon: Shield, text: t('stopEngaging') },
    { icon: AlertTriangle, text: t('dontInstall') },
    { icon: AlertTriangle, text: t('dontShareOtp') },
  ]

  const moneyLostActions = [
    { icon: Phone, text: t('call1930') },
    { icon: Building2, text: t('contactBank') },
    { icon: FileText, text: t('fileComplaint') },
    { icon: FileText, text: t('keepEvidence') },
  ]

  return (
    <Card className="border-destructive/30">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-destructive">
          <AlertTriangle className="h-4 w-4" />
          {t('incidentMode')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Immediate Actions */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Immediate Actions:</h4>
          <ul className="space-y-2">
            {immediateActions.map((action, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm"
              >
                <action.icon className="h-4 w-4 mt-0.5 text-destructive shrink-0" />
                <span>{action.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* If Money Lost */}
        <div className="space-y-2 pt-3 border-t">
          <h4 className="text-sm font-medium text-destructive">{t('moneyLost')}</h4>
          <ul className="space-y-2">
            {moneyLostActions.map((action, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm"
              >
                <action.icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span>{action.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
