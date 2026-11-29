import { describe, expect, it } from 'vitest'
import {
  calculateAnnualProjection,
  calculateTimeDeposit,
  formatIDR,
  formatPercent,
  parseIDRInput,
} from '../utils/finance'

describe('finance utilities', () => {
  it('formats Rupiah amounts with Indonesian dot separators', () => {
    expect(formatIDR(100_000)).toBe('Rp100.000')
    expect(formatIDR(25_812_500)).toBe('Rp25.812.500')
    expect(formatIDR(0)).toBe('Rp0')
  })

  it('formats percentages with Indonesian comma decimals', () => {
    expect(formatPercent(3.5)).toBe('3,50%')
    expect(formatPercent(1.5)).toBe('1,50%')
    expect(formatPercent(0.25)).toBe('0,25%')
  })

  it('parses numeric input cleanly from formatted strings', () => {
    expect(parseIDRInput('Rp25.000.000')).toBe(25_000_000)
    expect(parseIDRInput('5000000')).toBe(5_000_000)
    expect(parseIDRInput('')).toBe(0)
  })

  it('computes 12-month savings projection accurately', () => {
    const savingsProj = calculateAnnualProjection(25_000_000, 1.5)
    expect(savingsProj.interest).toBe(375_000)
    expect(savingsProj.finalBalance).toBe(25_375_000)

    const depositProj = calculateAnnualProjection(25_000_000, 3.25)
    expect(depositProj.interest).toBe(812_500)
    expect(depositProj.finalBalance).toBe(25_812_500)
  })

  it('computes Time Deposit prorated interest across all tenors', () => {
    expect(calculateTimeDeposit(5_000_000, 12)).toEqual({
      rate: 3.5,
      tenorMonths: 12,
      estimatedInterest: 175_000,
      totalAtMaturity: 5_175_000,
    })

    expect(calculateTimeDeposit(12_000_000, 3)).toEqual({
      rate: 3.0,
      tenorMonths: 3,
      estimatedInterest: 90_000,
      totalAtMaturity: 12_090_000,
    })

    expect(calculateTimeDeposit(10_000_000, 6)).toEqual({
      rate: 3.25,
      tenorMonths: 6,
      estimatedInterest: 162_500,
      totalAtMaturity: 10_162_500,
    })
  })
})
