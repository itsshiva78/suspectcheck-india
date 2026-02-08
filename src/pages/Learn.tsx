import { BookOpen, Monitor, Smartphone, AlertTriangle, Hash, Phone, Shield } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { useLanguage } from '@/hooks/useLanguage'

export function Learn() {
  const { t } = useLanguage()

  const tips = [
    {
      id: 'remote-access',
      icon: Monitor,
      title: t('remoteAccessTitle'),
      description: t('remoteAccessDesc'),
    },
    {
      id: 'apk',
      icon: Smartphone,
      title: t('apkTitle'),
      description: t('apkDesc'),
    },
    {
      id: 'urgency',
      icon: AlertTriangle,
      title: t('urgencyTitle'),
      description: t('urgencyDesc'),
    },
    {
      id: 'ussd',
      icon: Hash,
      title: t('ussdTitle'),
      description: t('ussdDesc'),
    },
    {
      id: 'verify',
      icon: Phone,
      title: t('verifyTitle'),
      description: t('verifyDesc'),
    },
  ]

  const redFlags = [
    'Requests for remote access to your device',
    'Urgent threats or deadlines',
    'Requests to install apps or APK files',
    'Asking for OTPs, PINs, or passwords',
    'Unknown USSD codes to dial',
    'Links to shortened URLs (bit.ly, tinyurl, etc.)',
    'Caller ID spoofing official numbers',
    'Prizes or lottery wins you never entered',
    'Requests to transfer money to "safe" accounts',
    'Pressure to act immediately without verification',
  ]

  const safetySteps = [
    {
      title: 'Stop and Think',
      description: 'Take a moment. Scammers create urgency to bypass your judgment.',
    },
    {
      title: 'Verify Independently',
      description: 'Look up official numbers on company websites, not search results.',
    },
    {
      title: 'Never Share Sensitive Info',
      description: 'Banks and government agencies never ask for OTPs or passwords.',
    },
    {
      title: 'Use Official Apps Only',
      description: 'Download apps only from Google Play Store or Apple App Store.',
    },
    {
      title: 'Report Suspicious Activity',
      description: 'Use the Chakshu portal or call 1930 if you suspect fraud.',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <BookOpen className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('learnTitle')}</h1>
        <p className="text-muted-foreground">
          Learn to recognize and avoid common scam patterns
        </p>
      </div>

      {/* Key Tips Accordion */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Key Safety Tips</h2>
        <Accordion type="single" collapsible className="space-y-2">
          {tips.map((tip) => (
            <AccordionItem key={tip.id} value={tip.id} className="border rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3 text-left">
                  <tip.icon className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-medium">{tip.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pl-8">
                <p className="text-muted-foreground">{tip.description}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Red Flags */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Common Red Flags
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {redFlags.map((flag, index) => (
            <div
              key={index}
              className="flex items-start gap-2 p-3 rounded-lg border bg-card"
            >
              <span className="text-destructive mt-0.5">•</span>
              <span className="text-sm">{flag}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Steps */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Safety Steps
        </h2>
        <div className="space-y-3">
          {safetySteps.map((step, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-lg border bg-card"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-primary">{index + 1}</span>
              </div>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-8 p-4 rounded-lg border bg-muted/50 text-center">
        <p className="text-sm text-muted-foreground">
          Remember: When in doubt, don't engage. Verify through official channels.
        </p>
      </div>
    </div>
  )
}
