import { UPI_HANDLE_ALLOWLIST } from './constants'

export interface ExtractedItem {
  value: string
  normalized?: string
  type: string
}

export interface ExtractionResult {
  phones: ExtractedItem[]
  upiIds: ExtractedItem[]
  urls: ExtractedItem[]
  emails: ExtractedItem[]
  ussdCodes: ExtractedItem[]
}

// Normalize Indian phone number to +91 format
export function normalizePhoneNumber(phone: string): string | null {
  // Remove all non-digit characters except +
  let cleaned = phone.replace(/[^\d+]/g, '')

  // Handle +91 prefix
  if (cleaned.startsWith('+91')) {
    cleaned = cleaned.slice(3)
  } else if (cleaned.startsWith('91') && cleaned.length === 12) {
    cleaned = cleaned.slice(2)
  } else if (cleaned.startsWith('0')) {
    cleaned = cleaned.slice(1)
  }

  // Validate: should be 10 digits starting with 6-9
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`
  }

  return null
}

// Extract phone numbers from text
export function extractPhones(text: string): ExtractedItem[] {
  const phones: ExtractedItem[] = []
  const seen = new Set<string>()

  // Match patterns: +91 XXX XXX XXXX, 0XXX XXX XXXX, 9XXXXXXXXX, etc.
  const patterns = [
    /\+91[-\s]?\d{5}[-\s]?\d{5}/g, // +91 XXXXX XXXXX
    /\+91[-\s]?\d{3}[-\s]?\d{3}[-\s]?\d{4}/g, // +91 XXX XXX XXXX
    /\b0\d{10}\b/g, // 0XXXXXXXXXX
    /\b0\d{5}[-\s]?\d{5}\b/g, // 0XXXXX XXXXX
    /\b[6-9]\d{9}\b/g, // 10 digit mobile
    /\b[6-9]\d{4}[-\s]?\d{5}\b/g, // XXXXX XXXXX
  ]

  for (const pattern of patterns) {
    const matches = text.match(pattern) || []
    for (const match of matches) {
      const normalized = normalizePhoneNumber(match)
      if (normalized && !seen.has(normalized)) {
        seen.add(normalized)
        phones.push({
          value: match.trim(),
          normalized,
          type: 'phone',
        })
      }
    }
  }

  return phones
}

// Extract URLs from text
export function extractUrls(text: string): ExtractedItem[] {
  const urls: ExtractedItem[] = []
  const seen = new Set<string>()

  // URL pattern
  const urlPattern =
    /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/gi

  const matches = text.match(urlPattern) || []

  for (const match of matches) {
    try {
      const url = new URL(match)
      const normalized = url.toString().toLowerCase()
      if (!seen.has(normalized)) {
        seen.add(normalized)
        urls.push({
          value: match.trim(),
          normalized: url.toString(),
          type: 'url',
        })
      }
    } catch {
      // Invalid URL, skip
    }
  }

  // Also match www. links without protocol
  const wwwPattern = /www\.[a-zA-Z0-9][-a-zA-Z0-9]*\.[a-zA-Z]{2,}/gi
  const wwwMatches = text.match(wwwPattern) || []

  for (const match of wwwMatches) {
    const withProtocol = `https://${match}`
    try {
      const url = new URL(withProtocol)
      const normalized = url.toString().toLowerCase()
      if (!seen.has(normalized)) {
        seen.add(normalized)
        urls.push({
          value: match.trim(),
          normalized: url.toString(),
          type: 'url',
        })
      }
    } catch {
      // Invalid URL, skip
    }
  }

  return urls
}

// Extract UPI IDs from text
export function extractUpiIds(text: string): ExtractedItem[] {
  const upiIds: ExtractedItem[] = []
  const seen = new Set<string>()

  // UPI pattern: handle@provider
  const upiPattern = /[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9][a-zA-Z0-9._-]{1,}/g

  const matches = text.match(upiPattern) || []

  for (const match of matches) {
    const normalized = match.toLowerCase()
    if (seen.has(normalized)) continue

    const parts = normalized.split('@')
    if (parts.length !== 2) continue

    const [, handle] = parts
    const isAllowlisted = UPI_HANDLE_ALLOWLIST.has(handle)

    seen.add(normalized)
    upiIds.push({
      value: match.trim(),
      normalized,
      type: isAllowlisted ? 'upi' : 'possible-upi',
    })
  }

  return upiIds
}

// Extract emails from text
export function extractEmails(text: string): ExtractedItem[] {
  const emails: ExtractedItem[] = []
  const seen = new Set<string>()

  // Email pattern
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g

  const matches = text.match(emailPattern) || []

  for (const match of matches) {
    const normalized = match.toLowerCase()
    if (seen.has(normalized)) continue

    // Skip if it looks like a UPI ID with allowlisted handle
    const parts = normalized.split('@')
    if (parts.length === 2) {
      const [, handle] = parts
      if (UPI_HANDLE_ALLOWLIST.has(handle)) {
        continue
      }
    }

    seen.add(normalized)
    emails.push({
      value: match.trim(),
      normalized,
      type: 'email',
    })
  }

  return emails
}

// Extract possible USSD codes
export function extractUssdCodes(text: string): ExtractedItem[] {
  const ussdCodes: ExtractedItem[] = []
  const seen = new Set<string>()

  // USSD pattern: starts with * or #, contains * and #, max 30 chars
  const ussdPattern = /[*#][*#\d]*[*#\d]+#/g

  const matches = text.match(ussdPattern) || []

  for (const match of matches) {
    const trimmed = match.trim()
    if (trimmed.length <= 30 && !seen.has(trimmed)) {
      seen.add(trimmed)
      ussdCodes.push({
        value: trimmed,
        normalized: trimmed,
        type: 'ussd',
      })
    }
  }

  return ussdCodes
}

// Main extraction function
export function extractAll(text: string): ExtractionResult {
  return {
    phones: extractPhones(text),
    upiIds: extractUpiIds(text),
    urls: extractUrls(text),
    emails: extractEmails(text),
    ussdCodes: extractUssdCodes(text),
  }
}
