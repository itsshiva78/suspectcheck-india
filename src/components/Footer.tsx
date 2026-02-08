import { Shield, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/hooks/useLanguage'
import { OFFICIAL_LINKS } from '@/lib/constants'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">{t('siteName')}</span>
            </div>
            <p className="text-sm text-muted-foreground">{t('tagline')}</p>
            <p className="text-sm text-muted-foreground mt-2">
              <span className="font-medium text-destructive">{t('unofficialTool')}:</span>{' '}
              {t('unofficialToolDesc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">{t('quickExit')}</h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
                {t('home')}
              </Link>
              <Link to="/evidence" className="text-sm text-muted-foreground hover:text-foreground">
                {t('evidence')}
              </Link>
              <Link to="/learn" className="text-sm text-muted-foreground hover:text-foreground">
                {t('learn')}
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                {t('privacy')}
              </Link>
            </div>
          </div>

          {/* Official Links */}
          <div>
            <h3 className="font-semibold mb-3">Official Resources</h3>
            <div className="flex flex-col gap-2">
              <a
                href={OFFICIAL_LINKS.cybercrimePortal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                cybercrime.gov.in
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={OFFICIAL_LINKS.chakshu}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                sancharsaathi.gov.in
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={OFFICIAL_LINKS.helpline1930}
                className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                Helpline: 1930
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          <p>
            {t('unofficialTool')} • {t('noServerStorage')} • {t('noTracking')}
          </p>
          <p className="mt-1">{t('helplineNote')}</p>
        </div>
      </div>
    </footer>
  )
}
