import { useState, useRef, useEffect } from 'react'
import { Download, Trash2, ImagePlus, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useLanguage } from '@/hooks/useLanguage'
import { type EvidenceFormData, saveEvidenceDraft, loadEvidenceDraft, clearEvidenceDraft } from '@/lib/storage'
import { generateEvidencePDF, downloadPDF, type Attachment } from '@/lib/pdf'

export function EvidenceForm() {
  const { t } = useLanguage()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [generating, setGenerating] = useState(false)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [formData, setFormData] = useState<EvidenceFormData>({
    name: '',
    phone: '',
    incidentDate: '',
    channel: 'whatsapp',
    description: '',
    suspectInfo: '',
    transactionRef: '',
    saveDraft: false,
  })

  // Load draft on mount
  useEffect(() => {
    const draft = loadEvidenceDraft()
    if (draft) {
      setFormData(draft)
    }
  }, [])

  // Save draft when enabled
  useEffect(() => {
    if (formData.saveDraft) {
      saveEvidenceDraft(formData)
    } else {
      clearEvidenceDraft()
    }
  }, [formData])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSwitchChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, saveDraft: checked }))
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newAttachments: Attachment[] = []

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue

      const reader = new FileReader()
      const dataUrl = await new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string)
        reader.readAsDataURL(file)
      })

      newAttachments.push({
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        dataUrl,
      })
    }

    setAttachments((prev) => [...prev, ...newAttachments])

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id))
  }

  const handleGeneratePDF = async () => {
    setGenerating(true)
    try {
      const pdfBytes = await generateEvidencePDF(formData, attachments)
      const timestamp = new Date().toISOString().split('T')[0]
      downloadPDF(pdfBytes, `evidence-pack-${timestamp}.pdf`)
    } catch (error) {
      console.error('Failed to generate PDF:', error)
    } finally {
      setGenerating(false)
    }
  }

  const handleClear = () => {
    setFormData({
      name: '',
      phone: '',
      incidentDate: '',
      channel: 'whatsapp',
      description: '',
      suspectInfo: '',
      transactionRef: '',
      saveDraft: false,
    })
    setAttachments([])
    clearEvidenceDraft()
  }

  const channelOptions = [
    { value: 'whatsapp', label: t('whatsapp') },
    { value: 'sms', label: t('sms') },
    { value: 'call', label: t('call') },
    { value: 'email', label: t('email') },
    { value: 'other', label: t('other') },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t('evidencePack')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Submitter Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t('yourName')}</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t('yourPhone')}</Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Your phone number"
              />
            </div>
          </div>

          {/* Incident Details */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="incidentDate">{t('incidentDate')}</Label>
              <Input
                id="incidentDate"
                name="incidentDate"
                type="datetime-local"
                value={formData.incidentDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="channel">{t('channel')}</Label>
              <select
                id="channel"
                name="channel"
                value={formData.channel}
                onChange={handleInputChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {channelOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">{t('whatHappened')}</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe what happened..."
              className="min-h-[100px]"
            />
          </div>

          {/* Suspect Info */}
          <div className="space-y-2">
            <Label htmlFor="suspectInfo">{t('suspectPhone')}</Label>
            <Input
              id="suspectInfo"
              name="suspectInfo"
              value={formData.suspectInfo}
              onChange={handleInputChange}
              placeholder="Phone number, UPI ID, or URL used by suspect"
            />
          </div>

          {/* Transaction Ref */}
          <div className="space-y-2">
            <Label htmlFor="transactionRef">{t('transactionRef')}</Label>
            <Input
              id="transactionRef"
              name="transactionRef"
              value={formData.transactionRef}
              onChange={handleInputChange}
              placeholder="UPI reference, transaction ID, etc."
            />
          </div>

          {/* Attachments */}
          <div className="space-y-3">
            <Label>{t('attachments')}</Label>
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus className="h-4 w-4 mr-2" />
                {t('addImages')}
              </Button>
            </div>

            {attachments.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="relative group rounded-lg border overflow-hidden"
                  >
                    <img
                      src={attachment.dataUrl}
                      alt={attachment.file.name}
                      className="w-full h-24 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeAttachment(attachment.id)}
                      >
                        <X className="h-4 w-4 mr-1" />
                        {t('remove')}
                      </Button>
                    </div>
                    <div className="p-2 text-xs truncate">{attachment.file.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Save Draft Toggle */}
          <div className="flex items-center gap-3">
            <Switch
              id="saveDraft"
              checked={formData.saveDraft}
              onCheckedChange={handleSwitchChange}
            />
            <Label htmlFor="saveDraft" className="cursor-pointer">
              {t('saveDraft')}
            </Label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={handleGeneratePDF}
              disabled={generating}
              className="flex-1"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t('generatePdf')}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  {t('downloadPdf')}
                </>
              )}
            </Button>
            <Button variant="outline" onClick={handleClear}>
              <Trash2 className="h-4 w-4 mr-2" />
              {t('clearForm')}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Note */}
      <Alert>
        <AlertDescription className="text-sm">
          <span className="font-medium">{t('privacyTitle')}:</span>{' '}
          {t('noServerStorageDesc')}
        </AlertDescription>
      </Alert>
    </div>
  )
}
