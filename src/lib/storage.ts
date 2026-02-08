import { z } from 'zod'

// Evidence form schema
export const EvidenceFormSchema = z.object({
  name: z.string().optional(),
  phone: z.string().optional(),
  incidentDate: z.string().optional(),
  channel: z.enum(['whatsapp', 'sms', 'call', 'email', 'other']).optional(),
  description: z.string().optional(),
  suspectInfo: z.string().optional(),
  transactionRef: z.string().optional(),
  saveDraft: z.boolean().default(false),
})

export type EvidenceFormData = z.infer<typeof EvidenceFormSchema>

// Storage keys
const STORAGE_KEY = 'suspectcheck_evidence_draft'
const THEME_KEY = 'suspectcheck_theme'
const LANG_KEY = 'suspectcheck_language'

// Save evidence draft
export function saveEvidenceDraft(data: EvidenceFormData): void {
  try {
    if (data.saveDraft) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors
  }
}

// Load evidence draft
export function loadEvidenceDraft(): EvidenceFormData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return EvidenceFormSchema.parse(parsed)
    }
  } catch {
    // Invalid or missing data
  }
  return null
}

// Clear evidence draft
export function clearEvidenceDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

// Save theme preference
export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore storage errors
  }
}

// Load theme preference
export function loadTheme(): 'light' | 'dark' | null {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
  } catch {
    // Ignore storage errors
  }
  return null
}

// Save language preference
export function saveLanguage(lang: 'en' | 'hi'): void {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    // Ignore storage errors
  }
}

// Load language preference
export function loadLanguage(): 'en' | 'hi' | null {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'en' || stored === 'hi') {
      return stored
    }
  } catch {
    // Ignore storage errors
  }
  return null
}
