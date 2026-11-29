export type DepositTenor = 1 | 3 | 6 | 12

export const DEPOSIT_TENOR_RATES: Record<DepositTenor, number> = {
  1: 2.75,
  3: 3.0,
  6: 3.25,
  12: 3.5,
}

/**
 * Format a numeric Rupiah value with Indonesian dot thousand separators (e.g. Rp25.812.500).
 */
export function formatIDR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0
  return `Rp${safe.toLocaleString('id-ID')}`
}

/**
 * Format an annual percentage using Indonesian comma decimal separator (e.g. 3,50%).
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
 * Calculate 12-month simple interest projection for Beranda's savings planner.
 */
export function calculateAnnualProjection(principal: number, annualRatePercent: number) {
  const safePrincipal = Math.max(0, principal)
  const interest = Math.round(safePrincipal * (annualRatePercent / 100))
  return {
    interest,
    finalBalance: safePrincipal + interest,
  }
}

/**
 * Calculate gross prorated Time Deposit return and total maturity value.
 */
export function calculateTimeDeposit(principal: number, tenorMonths: DepositTenor) {
  const rate = DEPOSIT_TENOR_RATES[tenorMonths]
  const safePrincipal = Math.max(0, principal)
  const estimatedInterest = Math.round(safePrincipal * (rate / 100) * (tenorMonths / 12))
  return {
    rate,
    tenorMonths,
    estimatedInterest,
    totalAtMaturity: safePrincipal + estimatedInterest,
  }
}
