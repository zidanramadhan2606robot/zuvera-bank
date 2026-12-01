import { describe, expect, it } from 'vitest'
import {
  calculateAnnualProjection,
  calculateInterestTax,
  calculateTimeDeposit,
  formatIDR,
  formatPercent,
  parseIDRInput,
} from '../utils/finance'

describe('finance utilities', () => {
  it('formats Rupiah amounts with Indonesian dot separators', () => {
    expect(formatIDR(50_000)).toBe('Rp50.000')
    expect(formatIDR(25_850_000)).toBe('Rp25.850.000')
    expect(formatIDR(0)).toBe('Rp0')
  })

  it('formats percentages with Indonesian comma decimals', () => {
    expect(formatPercent(4.25)).toBe('4,25%')
    expect(formatPercent(2.5)).toBe('2,50%')
    expect(formatPercent(1.5)).toBe('1,50%')
  })

  it('parses numeric input cleanly from formatted strings', () => {
    expect(parseIDRInput('Rp25.000.000')).toBe(25_000_000)
    expect(parseIDRInput('1000000')).toBe(1_000_000)
    expect(parseIDRInput('')).toBe(0)
  })

  it('applies Indonesian PPh Final 20% tax only above Rp7.500.000 threshold', () => {
    expect(calculateInterestTax(5_000_000, 212_500)).toBe(0)
    expect(calculateInterestTax(7_500_000, 318_750)).toBe(0)
    expect(calculateInterestTax(10_000_000, 425_000)).toBe(85_000)
  })

  it('computes 12-month savings projection accurately with gross and net returns', () => {
    // 2.50% on Rp25.000.000 -> Rp625.000 gross, Rp125.000 tax, Rp500.000 net
    const savingsProj = calculateAnnualProjection(25_000_000, 2.5)
    expect(savingsProj.interest).toBe(625_000)
    expect(savingsProj.estimatedTax).toBe(125_000)
    expect(savingsProj.netInterest).toBe(500_000)
    expect(savingsProj.netFinalBalance).toBe(25_500_000)

    // 4.25% on Rp5.000.000 (tax-exempt <= Rp7.5jt) -> Rp212.500 gross & net
    const exemptDeposit = calculateAnnualProjection(5_000_000, 4.25)
    expect(exemptDeposit.interest).toBe(212_500)
    expect(exemptDeposit.estimatedTax).toBe(0)
    expect(exemptDeposit.netInterest).toBe(212_500)
    expect(exemptDeposit.netFinalBalance).toBe(5_212_500)
  })

  it('computes Time Deposit prorated gross, PPh 20% tax, and net interest across tenors', () => {
    // 12 months @ 4.25% on Rp5.000.000 (tax exempt)
    expect(calculateTimeDeposit(5_000_000, 12)).toEqual({
      rate: 4.25,
      tenorMonths: 12,
      estimatedInterest: 212_500,
      estimatedTax: 0,
      netInterest: 212_500,
      totalAtMaturity: 5_212_500,
      netTotalAtMaturity: 5_212_500,
    })

    // 6 months @ 4.00% on Rp10.000.000 -> Rp200.000 gross, Rp40.000 tax, Rp160.000 net
    expect(calculateTimeDeposit(10_000_000, 6)).toEqual({
      rate: 4.0,
      tenorMonths: 6,
      estimatedInterest: 200_000,
      estimatedTax: 40_000,
      netInterest: 160_000,
      totalAtMaturity: 10_200_000,
      netTotalAtMaturity: 10_160_000,
    })

    // 3 months @ 3.75% on Rp12.000.000 -> Rp112.500 gross, Rp22.500 tax, Rp90.000 net
    expect(calculateTimeDeposit(12_000_000, 3)).toEqual({
      rate: 3.75,
      tenorMonths: 3,
      estimatedInterest: 112_500,
      estimatedTax: 22_500,
      netInterest: 90_000,
      totalAtMaturity: 12_112_500,
      netTotalAtMaturity: 12_090_000,
    })
  })
})
