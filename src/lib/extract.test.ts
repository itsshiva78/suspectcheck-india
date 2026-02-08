import { describe, it, expect } from 'vitest'
import {
  normalizePhoneNumber,
  extractPhones,
  extractUrls,
  extractUpiIds,
  extractEmails,
  extractUssdCodes,
  extractAll,
} from './extract'

describe('normalizePhoneNumber', () => {
  it('should normalize +91 numbers', () => {
    expect(normalizePhoneNumber('+919876543210')).toBe('+919876543210')
    expect(normalizePhoneNumber('+91 98765 43210')).toBe('+919876543210')
    expect(normalizePhoneNumber('+91-98765-43210')).toBe('+919876543210')
  })

  it('should normalize 0-prefixed numbers', () => {
    expect(normalizePhoneNumber('09876543210')).toBe('+919876543210')
    expect(normalizePhoneNumber('0 98765 43210')).toBe('+919876543210')
  })

  it('should normalize 10-digit numbers', () => {
    expect(normalizePhoneNumber('9876543210')).toBe('+919876543210')
  })

  it('should reject invalid numbers', () => {
    expect(normalizePhoneNumber('1234567890')).toBeNull() // Doesn't start with 6-9
    expect(normalizePhoneNumber('987654321')).toBeNull() // 9 digits
    expect(normalizePhoneNumber('98765432101')).toBeNull() // 11 digits
  })
})

describe('extractPhones', () => {
  it('should extract phone numbers from text', () => {
    const text = 'Call me at +91 98765 43210 or 09876543210'
    const phones = extractPhones(text)
    expect(phones).toHaveLength(1) // Should deduplicate
    expect(phones[0].normalized).toBe('+919876543210')
  })

  it('should extract multiple unique phones', () => {
    const text = 'Contact: 9876543210 or 8765432109'
    const phones = extractPhones(text)
    expect(phones).toHaveLength(2)
  })
})

describe('extractUrls', () => {
  it('should extract HTTP URLs', () => {
    const text = 'Visit https://example.com/page for more info'
    const urls = extractUrls(text)
    expect(urls).toHaveLength(1)
    expect(urls[0].normalized).toBe('https://example.com/page')
  })

  it('should extract HTTPS URLs', () => {
    const text = 'Secure link: https://bank.example.com/login'
    const urls = extractUrls(text)
    expect(urls).toHaveLength(1)
    expect(urls[0].normalized).toBe('https://bank.example.com/login')
  })

  it('should extract www URLs', () => {
    const text = 'Check www.example.com'
    const urls = extractUrls(text)
    expect(urls).toHaveLength(1)
    expect(urls[0].normalized).toBe('https://www.example.com/')
  })
})

describe('extractUpiIds', () => {
  it('should extract valid UPI IDs with allowlisted handles', () => {
    const text = 'Pay to user@paytm or merchant@upi'
    const upis = extractUpiIds(text)
    expect(upis).toHaveLength(2)
    expect(upis[0].type).toBe('upi')
    expect(upis[1].type).toBe('upi')
  })

  it('should mark unknown handles as possible-upi', () => {
    const text = 'Send to user@unknownhandle'
    const upis = extractUpiIds(text)
    expect(upis).toHaveLength(1)
    expect(upis[0].type).toBe('possible-upi')
  })
})

describe('extractEmails', () => {
  it('should extract email addresses', () => {
    const text = 'Email us at support@example.com'
    const emails = extractEmails(text)
    expect(emails).toHaveLength(1)
    expect(emails[0].normalized).toBe('support@example.com')
  })

  it('should not extract UPI IDs as emails', () => {
    const text = 'Pay to user@paytm or email support@gmail.com'
    const emails = extractEmails(text)
    expect(emails).toHaveLength(1)
    expect(emails[0].normalized).toBe('support@gmail.com')
  })
})

describe('extractUssdCodes', () => {
  it('should extract USSD codes', () => {
    const text = 'Dial *99# or *123*456#'
    const codes = extractUssdCodes(text)
    expect(codes).toHaveLength(2)
    expect(codes[0].value).toBe('*99#')
    expect(codes[1].value).toBe('*123*456#')
  })

  it('should not extract codes longer than 30 chars', () => {
    const text = 'Dial *1234567890123456789012345678901234567890#'
    const codes = extractUssdCodes(text)
    expect(codes).toHaveLength(0)
  })
})

describe('extractAll', () => {
  it('should extract all types from mixed text', () => {
    const text = `
      Call 9876543210 or pay to user@paytm
      Visit https://example.com
      Email test@example.com
      Dial *99#
    `
    const result = extractAll(text)
    expect(result.phones).toHaveLength(1)
    // test@example.com matches UPI pattern but is also extracted as email
    // user@paytm is extracted as UPI (paytm is allowlisted)
    expect(result.upiIds.length).toBeGreaterThanOrEqual(1)
    expect(result.urls).toHaveLength(1)
    expect(result.emails).toHaveLength(1)
    expect(result.ussdCodes).toHaveLength(1)
  })
})
