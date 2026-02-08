import { useState } from 'react'
import { Copy, Check, ExternalLink, Flag, Phone, Wallet, Link, Mail, Hash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useLanguage } from '@/hooks/useLanguage'
import { type ExtractionResult, type ExtractedItem } from '@/lib/extract'
import { OFFICIAL_LINKS } from '@/lib/constants'

interface ResultListProps {
  extracted: ExtractionResult
}

export function ResultList({ extracted }: ResultListProps) {
  const { t } = useLanguage()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // Ignore copy errors
    }
  }

  const renderItem = (item: ExtractedItem, index: number, type: string) => {
    const id = `${type}-${index}`
    const displayValue = item.normalized || item.value
    const isCopied = copiedId === id

    return (
      <div
        key={id}
        className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <code className="text-sm break-all">{displayValue}</code>
          {item.type === 'possible-upi' && (
            <span className="text-xs text-muted-foreground ml-2">
              ({t('possibleUpiEmail')})
            </span>
          )}
        </div>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={() => handleCopy(displayValue, id)}
              >
                {isCopied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{isCopied ? t('copied') : t('copy')}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                asChild
              >
                <a
                  href={OFFICIAL_LINKS.cyberSuspect}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('checkOfficial')}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                asChild
              >
                <a
                  href={OFFICIAL_LINKS.chakshu}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Flag className="h-4 w-4" />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('report')}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    )
  }

  const sections = [
    {
      key: 'phones' as const,
      title: t('phoneNumbers'),
      icon: Phone,
      items: extracted.phones,
    },
    {
      key: 'upiIds' as const,
      title: t('upiIds'),
      icon: Wallet,
      items: extracted.upiIds,
    },
    {
      key: 'urls' as const,
      title: t('urls'),
      icon: Link,
      items: extracted.urls,
    },
    {
      key: 'emails' as const,
      title: t('emails'),
      icon: Mail,
      items: extracted.emails,
    },
    {
      key: 'ussdCodes' as const,
      title: t('ussdCodes'),
      icon: Hash,
      items: extracted.ussdCodes,
    },
  ]

  const hasAnyItems = sections.some((section) => section.items.length > 0)

  if (!hasAnyItems) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-muted-foreground">
          {t('noItemsFound')}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <Card key={section.key}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <section.icon className="h-4 w-4" />
                  {section.title}
                  <span className="text-sm text-muted-foreground font-normal">
                    ({section.items.length})
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {section.items.map((item, index) =>
                  renderItem(item, index, section.key)
                )}
              </CardContent>
            </Card>
          )
      )}
    </div>
  )
}
