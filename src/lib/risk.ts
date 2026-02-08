import {
  SHORTENED_DOMAINS,
  REMOTE_ACCESS_KEYWORDS,
  APK_KEYWORDS,
  URGENCY_KEYWORDS,
} from './constants'
import { type ExtractionResult } from './extract'

export interface RiskResult {
  score: number
  level: 'low' | 'medium' | 'high'
  reasons: string[]
}

// Get domain from URL
function getDomain(url: string): string {
  try {
    const urlObj = new URL(url)
    return urlObj.hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Check if text contains any of the keywords
function containsKeywords(text: string, keywords: string[]): boolean {
  const lowerText = text.toLowerCase()
  return keywords.some((keyword) => lowerText.includes(keyword.toLowerCase()))
}

// Calculate risk score
export function calculateRisk(text: string, extracted: ExtractionResult): RiskResult {
  let score = 0
  const reasons: string[] = []

  // Check for shortened URLs
  const hasShortenedUrl = extracted.urls.some((url) => {
    const domain = getDomain(url.normalized || url.value)
    return SHORTENED_DOMAINS.has(domain)
  })

  if (hasShortenedUrl) {
    score += 25
    reasons.push('Contains shortened URL (bit.ly, tinyurl, etc.)')
  }

  // Check for remote access keywords
  if (containsKeywords(text, REMOTE_ACCESS_KEYWORDS)) {
    score += 25
    reasons.push('Contains remote access keywords (AnyDesk, TeamViewer, etc.)')
  }

  // Check for APK/install keywords
  if (containsKeywords(text, APK_KEYWORDS)) {
    score += 20
    reasons.push('Contains app installation prompts')
  }

  // Check for urgency/threat keywords
  if (containsKeywords(text, URGENCY_KEYWORDS)) {
    score += 15
    reasons.push('Contains urgency or threat language')
  }

  // Check for USSD codes
  if (extracted.ussdCodes.length > 0) {
    score += 25
    reasons.push('Contains possible USSD codes')
  }

  // Check for suspicious URL patterns
  const hasSuspiciousUrl = extracted.urls.some((url) => {
    const urlStr = url.normalized || url.value
    const suspiciousPatterns = [
      'verify',
      'secure',
      'login',
      'signin',
      'account',
      'update',
      'confirm',
      'banking',
      'netbanking',
      'password',
    ]
    return suspiciousPatterns.some((pattern) =>
      urlStr.toLowerCase().includes(pattern)
    )
  })

  if (hasSuspiciousUrl) {
    score += 10
    reasons.push('URL contains suspicious patterns')
  }

  // Clamp score to 0-100
  score = Math.min(100, Math.max(0, score))

  // Determine level
  let level: 'low' | 'medium' | 'high'
  if (score >= 60) {
    level = 'high'
  } else if (score >= 30) {
    level = 'medium'
  } else {
    level = 'low'
  }

  // If no specific risks found but has extracted items
  if (reasons.length === 0 && hasExtractedItems(extracted)) {
    reasons.push('Contains contact information or links - verify before acting')
  }

  return { score, level, reasons }
}

// Check if any items were extracted
function hasExtractedItems(extracted: ExtractionResult): boolean {
  return (
    extracted.phones.length > 0 ||
    extracted.upiIds.length > 0 ||
    extracted.urls.length > 0 ||
    extracted.emails.length > 0 ||
    extracted.ussdCodes.length > 0
  )
}

// Get risk color class
export function getRiskColorClass(level: 'low' | 'medium' | 'high'): string {
  switch (level) {
    case 'low':
      return 'text-risk-low bg-risk-low/10 border-risk-low/30'
    case 'medium':
      return 'text-risk-medium bg-risk-medium/10 border-risk-medium/30'
    case 'high':
      return 'text-risk-high bg-risk-high/10 border-risk-high/30'
  }
}

// Get risk progress color
export function getRiskProgressColor(level: 'low' | 'medium' | 'high'): string {
  switch (level) {
    case 'low':
      return 'bg-risk-low'
    case 'medium':
      return 'bg-risk-medium'
    case 'high':
      return 'bg-risk-high'
  }
}
