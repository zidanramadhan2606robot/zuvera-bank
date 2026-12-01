export type DepositTenor = 1 | 3 | 6 | 12

/**
 * Tingkat Bunga Penjaminan (TBP) LPS Bank Umum Rupiah (Desember 2026 – Januari 2027).
 * Seluruh suku bunga ZUVÉRA BANK berada di dalam koridor penjaminan LPS (<= 4,25% p.a.).
 */
export const LPS_GUARANTEE_CAP_PERCENT = 4.25

/**
 * PPh Final Pasal 4 ayat (2) atas bunga simpanan di Indonesia sebesar 20%
 * untuk total saldo simpanan di atas Rp7.500.000.
 */
export const FINAL_TAX_RATE = 0.2
export const TAX_EXEMPT_THRESHOLD = 7_500_000

export const DEPOSIT_TENOR_RATES: Record<DepositTenor, number> = {
  1: 3.5,
  3: 3.75,
  6: 4.0,
  12: 4.25,
}

/**
 * Format a numeric Rupiah value with Indonesian dot thousand separators (e.g. Rp25.812.500).
 */
export function formatIDR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0
  return `Rp${safe.toLocaleString('id-ID')}`
}

/**
 * Format an annual percentage using Indonesian comma decimal separator (e.g. 4,25%).
 */
export function formatPercent(rate: number): string {
  return `${rate.toFixed(2).replace('.', ',')}%`
}

/**
 * Parse digits from a user-entered currency string (e.g. "Rp25.000.000" -> 25000000).
 */
export function parseIDRInput(raw: string): number {
  const digits = raw.replace(/\D/g, '')
  return digits ? Number.parseInt(digits, 10) : 0
}

/**
 * Compute Indonesian PPh Final 20% withholding tax on deposit/savings interest.
 * Exempt (Rp0) when principal <= Rp7.500.000.
 */
export function calculateInterestTax(principal: number, grossInterest: number): number {
  if (principal <= TAX_EXEMPT_THRESHOLD || grossInterest <= 0) {
    return 0
  }
  return Math.round(grossInterest * FINAL_TAX_RATE)
}

/**
 * Calculate 12-month interest projection (gross, PPh 20% tax, and net) for Beranda's planner.
 */
export function calculateAnnualProjection(principal: number, annualRatePercent: number) {
  const safePrincipal = Math.max(0, principal)
  const interest = Math.round(safePrincipal * (annualRatePercent / 100))
  const estimatedTax = calculateInterestTax(safePrincipal, interest)
  const netInterest = interest - estimatedTax
  return {
    interest,
    estimatedTax,
    netInterest,
    finalBalance: safePrincipal + interest,
    netFinalBalance: safePrincipal + netInterest,
  }
}

/**
 * Calculate prorated Time Deposit return (gross, PPh 20% tax, and net maturity value).
 */
export function calculateTimeDeposit(principal: number, tenorMonths: DepositTenor) {
  const rate = DEPOSIT_TENOR_RATES[tenorMonths]
  const safePrincipal = Math.max(0, principal)
  const estimatedInterest = Math.round(safePrincipal * (rate / 100) * (tenorMonths / 12))
  const estimatedTax = calculateInterestTax(safePrincipal, estimatedInterest)
  const netInterest = estimatedInterest - estimatedTax
  return {
    rate,
    tenorMonths,
    estimatedInterest,
    estimatedTax,
    netInterest,
    totalAtMaturity: safePrincipal + estimatedInterest,
    netTotalAtMaturity: safePrincipal + netInterest,
  }
}
