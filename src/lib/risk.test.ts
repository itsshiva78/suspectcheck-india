import { describe, it, expect } from 'vitest'
import { calculateRisk, getRiskColorClass, getRiskProgressColor } from './risk'
import { type ExtractionResult } from './extract'

describe('calculateRisk', () => {
  const emptyExtracted: ExtractionResult = {
    phones: [],
    upiIds: [],
    urls: [],
    emails: [],
    ussdCodes: [],
  }

  it('should return low risk for safe text', () => {
    const text = 'Hello, how are you today?'
    const result = calculateRisk(text, emptyExtracted)
    expect(result.score).toBe(0)
    expect(result.level).toBe('low')
  })

  it('should detect shortened URLs', () => {
    const text = 'Click here: https://bit.ly/abc123'
    const extracted: ExtractionResult = {
      ...emptyExtracted,
      urls: [{ value: 'https://bit.ly/abc123', normalized: 'https://bit.ly/abc123', type: 'url' }],
    }
    const result = calculateRisk(text, extracted)
    expect(result.score).toBeGreaterThanOrEqual(25)
    expect(result.reasons.some(r => r.includes('shortened'))).toBe(true)
  })

  it('should detect remote access keywords', () => {
    const text = 'Install AnyDesk for remote support'
    const result = calculateRisk(text, emptyExtracted)
    expect(result.score).toBeGreaterThanOrEqual(25)
    expect(result.reasons.some(r => r.includes('remote'))).toBe(true)
  })

  it('should detect APK keywords', () => {
    const text = 'Download this APK file to install the app'
    const result = calculateRisk(text, emptyExtracted)
    expect(result.score).toBeGreaterThanOrEqual(20)
    expect(result.reasons.some(r => r.includes('install'))).toBe(true)
  })

  it('should detect urgency keywords', () => {
    const text = 'URGENT: Your account will be blocked immediately'
    const result = calculateRisk(text, emptyExtracted)
    expect(result.score).toBeGreaterThanOrEqual(15)
    expect(result.reasons.some(r => r.includes('urgency'))).toBe(true)
  })

  it('should detect USSD codes', () => {
    const text = 'Dial this code: *99#'
    const extracted: ExtractionResult = {
      ...emptyExtracted,
      ussdCodes: [{ value: '*99#', normalized: '*99#', type: 'ussd' }],
    }
    const result = calculateRisk(text, extracted)
    expect(result.score).toBeGreaterThanOrEqual(25)
    expect(result.reasons.some(r => r.includes('USSD'))).toBe(true)
  })

  it('should cap score at 100', () => {
    const text = 'URGENT: Install AnyDesk APK from bit.ly/xyz immediately!'
    const extracted: ExtractionResult = {
      ...emptyExtracted,
      urls: [{ value: 'https://bit.ly/xyz', normalized: 'https://bit.ly/xyz', type: 'url' }],
      ussdCodes: [{ value: '*99#', normalized: '*99#', type: 'ussd' }],
    }
    const result = calculateRisk(text, extracted)
    expect(result.score).toBeLessThanOrEqual(100)
  })

  it('should return high risk for score >= 60', () => {
    const text = 'Install AnyDesk APK now!'
    const result = calculateRisk(text, emptyExtracted)
    expect(result.score).toBeGreaterThanOrEqual(45)
    if (result.score >= 60) {
      expect(result.level).toBe('high')
    }
  })
})

describe('getRiskColorClass', () => {
  it('should return correct classes for low risk', () => {
    const classes = getRiskColorClass('low')
    expect(classes).toContain('text-risk-low')
    expect(classes).toContain('bg-risk-low')
  })

  it('should return correct classes for medium risk', () => {
    const classes = getRiskColorClass('medium')
    expect(classes).toContain('text-risk-medium')
    expect(classes).toContain('bg-risk-medium')
  })

  it('should return correct classes for high risk', () => {
    const classes = getRiskColorClass('high')
    expect(classes).toContain('text-risk-high')
    expect(classes).toContain('bg-risk-high')
  })
})

describe('getRiskProgressColor', () => {
  it('should return correct color for low risk', () => {
    expect(getRiskProgressColor('low')).toBe('bg-risk-low')
  })

  it('should return correct color for medium risk', () => {
    expect(getRiskProgressColor('medium')).toBe('bg-risk-medium')
  })

  it('should return correct color for high risk', () => {
    expect(getRiskProgressColor('high')).toBe('bg-risk-high')
  })
})
