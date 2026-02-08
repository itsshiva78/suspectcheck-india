import { Shield, Github, Heart, ExternalLink, Code } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/hooks/useLanguage'
import { OFFICIAL_LINKS } from '@/lib/constants'

export function About() {
  const { t } = useLanguage()

  const features = [
    {
      title: 'Message Analysis',
      description: 'Extract phone numbers, UPI IDs, URLs, emails, and USSD codes from suspicious messages.',
    },
    {
      title: 'Risk Scoring',
      description: 'Get a heuristic risk assessment based on known scam patterns and keywords.',
    },
    {
      title: 'Evidence Pack Builder',
      description: 'Create downloadable PDF reports with screenshots and incident details.',
    },
    {
      title: 'Privacy First',
      description: 'All processing happens in your browser. No data leaves your device.',
    },
  ]

  const techStack = [
    'React + TypeScript',
    'Vite',
    'Tailwind CSS',
    'Radix UI',
    'pdf-lib',
    'Zod',
    'date-fns',
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('aboutTitle')}</h1>
        <p className="text-muted-foreground max-w-lg mx-auto">
          {t('aboutDesc')}
        </p>
      </div>

      {/* Features */}
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        {features.map((feature, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Open Source */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Code className="h-5 w-5" />
            {t('openSource')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{t('openSourceDesc')}</p>
          
          <div>
            <h3 className="font-medium mb-2">Built With</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded-md bg-muted text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Button variant="outline" className="w-full" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </Button>
        </CardContent>
      </Card>

      {/* Not Affiliated */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ExternalLink className="h-5 w-5" />
            {t('notAffiliated')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{t('notAffiliatedDesc')}</p>
          
          <div className="grid gap-2">
            <a
              href={OFFICIAL_LINKS.cybercrimePortal}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm">cybercrime.gov.in</span>
              <ExternalLink className="h-3 w-3 ml-auto text-muted-foreground" />
            </a>
            <a
              href={OFFICIAL_LINKS.chakshu}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm">sancharsaathi.gov.in</span>
              <ExternalLink className="h-3 w-3 ml-auto text-muted-foreground" />
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
          <Heart className="h-4 w-4 text-red-500" />
          {t('madeWith')}
        </p>
        <p className="text-xs text-muted-foreground mt-2">{t('helplineNote')}</p>
      </div>
    </div>
  )
}
