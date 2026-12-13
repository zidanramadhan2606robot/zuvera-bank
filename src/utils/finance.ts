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

export type CreditRateScheme = 'anuitas' | 'flat' | 'revolving' | 'back-to-back' | 'invoice'

/**
 * Maximum healthy Debt Service Ratio (DSR) guideline for Indonesian retail credit underwriting.
 */
export const RECOMMENDED_MAX_DSR = 0.35

/**
 * Standard banking annuity (anuitas / efektif) installment calculator.
 * PMT = P * r * (1+r)^n / ((1+r)^n - 1)
 */
export function calculateAnnuityLoan(
  principal: number,
  annualRatePercent: number,
  tenorMonths: number,
) {
  const safePrincipal = Math.max(0, principal)
  const safeTenor = Math.max(1, Math.round(tenorMonths))
  const monthlyRate = Math.max(0, annualRatePercent) / 100 / 12

  if (safePrincipal === 0) {
    return {
      monthlyInstallment: 0,
      totalPayment: 0,
      totalInterest: 0,
      recommendedMinIncome: 0,
    }
  }

  let rawMonthly: number
  if (monthlyRate === 0) {
    rawMonthly = safePrincipal / safeTenor
  } else {
    const factor = Math.pow(1 + monthlyRate, safeTenor)
    rawMonthly = (safePrincipal * monthlyRate * factor) / (factor - 1)
  }

  const monthlyInstallment = Math.round(rawMonthly)
  const totalPayment = monthlyInstallment * safeTenor
  const totalInterest = Math.max(0, totalPayment - safePrincipal)
  const recommendedMinIncome = Math.round(monthlyInstallment / RECOMMENDED_MAX_DSR)

  return {
    monthlyInstallment,
    totalPayment,
    totalInterest,
    recommendedMinIncome,
  }
}

/**
 * Flat-rate monthly installment calculator (used for digital KTA products).
 */
export function calculateFlatLoan(
  principal: number,
  monthlyFlatRatePercent: number,
  tenorMonths: number,
) {
  const safePrincipal = Math.max(0, principal)
  const safeTenor = Math.max(1, Math.round(tenorMonths))
  const monthlyFlatRate = Math.max(0, monthlyFlatRatePercent) / 100

  if (safePrincipal === 0) {
    return {
      monthlyPrincipal: 0,
      monthlyInterest: 0,
      monthlyInstallment: 0,
      totalPayment: 0,
      totalInterest: 0,
      effectiveAnnualRateApprox: 0,
      recommendedMinIncome: 0,
    }
  }

  const monthlyPrincipal = safePrincipal / safeTenor
  const monthlyInterest = safePrincipal * monthlyFlatRate
  const monthlyInstallment = Math.round(monthlyPrincipal + monthlyInterest)
  const totalPayment = monthlyInstallment * safeTenor
  const totalInterest = Math.max(0, totalPayment - safePrincipal)
  // Standard flat-to-effective annual approximation: 2 * n / (n + 1) * (flatMonthly * 12)
  const effectiveAnnualRateApprox = Number(
    (((2 * safeTenor) / (safeTenor + 1)) * (monthlyFlatRatePercent * 12)).toFixed(2),
  )
  const recommendedMinIncome = Math.round(monthlyInstallment / RECOMMENDED_MAX_DSR)

  return {
    monthlyPrincipal: Math.round(monthlyPrincipal),
    monthlyInterest: Math.round(monthlyInterest),
    monthlyInstallment,
    totalPayment,
    totalInterest,
    effectiveAnnualRateApprox,
    recommendedMinIncome,
  }
}

/**
 * Daily utilization interest for Revolving / Rekening Koran working capital credit (KMK).
 * Idle unused limit incurs Rp0 interest.
 */
export function calculateRevolvingInterest(
  drawnAmount: number,
  annualRatePercent: number,
  usageDays: number,
) {
  const safeDrawn = Math.max(0, drawnAmount)
  const safeDays = Math.max(0, Math.round(usageDays))
  const dailyInterest = (safeDrawn * (Math.max(0, annualRatePercent) / 100)) / 365
  const totalInterest = Math.round(dailyInterest * safeDays)

  return {
    dailyInterest: Math.round(dailyInterest),
    totalInterest,
    totalRepayment: safeDrawn + totalInterest,
  }
}

/**
 * Back-to-Back Cash Collateral loan backed by ZUVÉRA Time Deposit e-Bilyet.
 * Loan interest is Deposit Rate + 1.50% p.a. spread; LTV up to 90%.
 */
export function calculateBackToBackLoan(
  depositPrincipal: number,
  depositRatePercent: number,
  ltvPercent: number,
  tenorMonths: number,
) {
  const safeDeposit = Math.max(0, depositPrincipal)
  const clampedLtv = Math.min(90, Math.max(10, ltvPercent))
  const safeTenor = Math.max(1, Math.round(tenorMonths))
  const spreadPercent = 1.5
  const loanRatePercent = Number((depositRatePercent + spreadPercent).toFixed(2))
  const maxLoanAmount = Math.round(safeDeposit * (clampedLtv / 100))
  const annuity = calculateAnnuityLoan(maxLoanAmount, loanRatePercent, safeTenor)
  const monthlyInterestOnly = Math.round(maxLoanAmount * (loanRatePercent / 100) / 12)
  const grossDepositReturn = Math.round(
    safeDeposit * (depositRatePercent / 100) * (safeTenor / 12),
  )

  return {
    maxLoanAmount,
    loanRatePercent,
    spreadPercent,
    monthlyInstallment: annuity.monthlyInstallment,
    monthlyInterestOnly,
    totalLoanInterest: annuity.totalInterest,
    grossDepositReturn,
  }
}

/**
 * B2B Invoice / PO Financing calculator (upfront disbursement up to 85%, tenor 30-120 days).
 */
export function calculateInvoiceFinancing(
  invoiceAmount: number,
  advancePercent: number,
  monthlyRatePercent: number,
  tenorDays: number,
) {
  const safeInvoice = Math.max(0, invoiceAmount)
  const clampedAdvance = Math.min(85, Math.max(50, advancePercent))
  const safeDays = Math.max(15, Math.round(tenorDays))
  const disbursedAmount = Math.round(safeInvoice * (clampedAdvance / 100))
  const financingFee = Math.round(
    disbursedAmount * (Math.max(0, monthlyRatePercent) / 100) * (safeDays / 30),
  )
  const netDisbursed = Math.max(0, disbursedAmount - financingFee)
  const remainingRetention = Math.max(0, safeInvoice - disbursedAmount)

  return {
    disbursedAmount,
    financingFee,
    netDisbursed,
    remainingRetention,
  }
}

/**
 * Compute transparent upfront credit fees (provisi % + flat administration fee).
 */
export function calculateCreditUpfrontFees(
  principal: number,
  provisionPercent: number,
  adminFeeFlat: number,
) {
  const safePrincipal = Math.max(0, principal)
  const provisionFee = Math.round(safePrincipal * (Math.max(0, provisionPercent) / 100))
  const adminFee = Math.max(0, Math.round(adminFeeFlat))
  return {
    provisionFee,
    adminFee,
    totalUpfrontFees: provisionFee + adminFee,
  }
}
