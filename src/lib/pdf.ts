import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import { type EvidenceFormData } from './storage'

export interface Attachment {
  id: string
  file: File
  dataUrl: string
}

// Generate evidence pack PDF
export async function generateEvidencePDF(
  formData: EvidenceFormData,
  attachments: Attachment[]
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create()
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  const pageWidth = 612 // Letter size width in points
  const pageHeight = 792 // Letter size height in points
  const margin = 50
  const maxWidth = pageWidth - 2 * margin

  let currentPage = pdfDoc.addPage([pageWidth, pageHeight])
  let y = pageHeight - margin

  // Helper to add text
  const addText = (
    text: string,
    options: {
      size?: number
      bold?: boolean
      color?: ReturnType<typeof rgb>
      lineHeight?: number
    } = {}
  ) => {
    const {
      size = 12,
      bold = false,
      color = rgb(0, 0, 0),
      lineHeight = size * 1.2,
    } = options

    const font = bold ? helveticaBold : helvetica
    const words = text.split(' ')
    let line = ''

    for (const word of words) {
      const testLine = line + (line ? ' ' : '') + word
      const width = font.widthOfTextAtSize(testLine, size)

      if (width > maxWidth && line) {
        currentPage.drawText(line, {
          x: margin,
          y,
          size,
          font,
          color,
        })
        y -= lineHeight
        line = word

        // Check if we need a new page
        if (y < margin + lineHeight) {
          currentPage = pdfDoc.addPage([pageWidth, pageHeight])
          y = pageHeight - margin
        }
      } else {
        line = testLine
      }
    }

    if (line) {
      currentPage.drawText(line, {
        x: margin,
        y,
        size,
        font,
        color,
      })
      y -= lineHeight
    }

    return lineHeight
  }

  // Title
  addText('Evidence Pack – SuspectCheck India (Unofficial)', {
    size: 18,
    bold: true,
    lineHeight: 24,
  })
  y -= 10

  // Timestamp
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'long',
  })
  addText(`Generated on: ${timestamp}`, {
    size: 10,
    color: rgb(0.4, 0.4, 0.4),
    lineHeight: 14,
  })
  y -= 20

  // Horizontal line
  currentPage.drawLine({
    start: { x: margin, y },
    end: { x: pageWidth - margin, y },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  })
  y -= 20

  // Submitter Information
  addText('Submitter Information', { size: 14, bold: true, lineHeight: 20 })
  y -= 5

  if (formData.name) {
    addText(`Name: ${formData.name}`)
  }
  if (formData.phone) {
    addText(`Phone: ${formData.phone}`)
  }
  y -= 15

  // Incident Details
  addText('Incident Details', { size: 14, bold: true, lineHeight: 20 })
  y -= 5

  if (formData.incidentDate) {
    addText(`Date/Time: ${formData.incidentDate}`)
  }
  if (formData.channel) {
    const channelLabels: Record<string, string> = {
      whatsapp: 'WhatsApp',
      sms: 'SMS',
      call: 'Call',
      email: 'Email',
      other: 'Other',
    }
    addText(`Channel: ${channelLabels[formData.channel] || formData.channel}`)
  }
  y -= 10

  if (formData.description) {
    addText('What happened:', { bold: true })
    addText(formData.description)
    y -= 10
  }

  if (formData.suspectInfo) {
    addText('Suspect Information:', { bold: true })
    addText(formData.suspectInfo)
    y -= 10
  }

  if (formData.transactionRef) {
    addText('Transaction Reference:', { bold: true })
    addText(formData.transactionRef)
    y -= 10
  }

  // Attachments section
  if (attachments.length > 0) {
    // Check if we need a new page
    if (y < margin + 100) {
      currentPage = pdfDoc.addPage([pageWidth, pageHeight])
      y = pageHeight - margin
    }

    y -= 10
    currentPage.drawLine({
      start: { x: margin, y },
      end: { x: pageWidth - margin, y },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    })
    y -= 20

    addText(`Attachments (${attachments.length})`, {
      size: 14,
      bold: true,
      lineHeight: 20,
    })
    y -= 10

    // Embed each image
    for (let i = 0; i < attachments.length; i++) {
      const attachment = attachments[i]

      // Check if we need a new page
      if (y < margin + 150) {
        currentPage = pdfDoc.addPage([pageWidth, pageHeight])
        y = pageHeight - margin
      }

      addText(`Attachment ${i + 1}: ${attachment.file.name}`, {
        size: 11,
        bold: true,
      })

      try {
        // Try to embed as PNG first, then JPEG
        let image
        const imageData = attachment.dataUrl.split(',')[1]
        const imageBuffer = Uint8Array.from(atob(imageData), (c) =>
          c.charCodeAt(0)
        )

        if (attachment.file.type === 'image/png') {
          image = await pdfDoc.embedPng(imageBuffer)
        } else {
          image = await pdfDoc.embedJpg(imageBuffer)
        }

        // Calculate dimensions to fit within page
        const maxImageWidth = maxWidth
        const maxImageHeight = 400
        const scale = Math.min(
          maxImageWidth / image.width,
          maxImageHeight / image.height,
          1
        )

        const imageWidth = image.width * scale
        const imageHeight = image.height * scale

        // Check if image fits on current page
        if (y - imageHeight < margin) {
          currentPage = pdfDoc.addPage([pageWidth, pageHeight])
          y = pageHeight - margin
        }

        currentPage.drawImage(image, {
          x: margin,
          y: y - imageHeight,
          width: imageWidth,
          height: imageHeight,
        })

        y -= imageHeight + 20
      } catch (error) {
        addText(`[Could not embed image: ${attachment.file.name}]`, {
          color: rgb(0.8, 0, 0),
        })
      }
    }
  }

  // Footer on each page
  const pages = pdfDoc.getPages()
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i]
    page.drawText(`Page ${i + 1} of ${pages.length}`, {
      x: pageWidth - margin - 60,
      y: margin - 20,
      size: 9,
      font: helvetica,
      color: rgb(0.5, 0.5, 0.5),
    })

    page.drawText(
      'Generated by SuspectCheck India (Unofficial) - https://suspectcheck.in',
      {
        x: margin,
        y: margin - 20,
        size: 8,
        font: helvetica,
        color: rgb(0.5, 0.5, 0.5),
      }
    )
  }

  return pdfDoc.save()
}

// Download PDF file
export function downloadPDF(pdfBytes: Uint8Array, filename: string): void {
  const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
