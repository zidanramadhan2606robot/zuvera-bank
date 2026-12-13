import { Calculator, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useOnboarding } from '../../context/useOnboarding'
import {
  CREDIT_PRODUCTS,
  KONSUMTIF_CREDITS,
  PRODUKTIF_CREDITS,
  type CreditCategory,
  type CreditProductId,
  type CreditProductSpec,
} from '../../data/credits'
import {
  DEPOSIT_TENOR_RATES,
  calculateAnnuityLoan,
  calculateBackToBackLoan,
  calculateCreditUpfrontFees,
  calculateFlatLoan,
  calculateInvoiceFinancing,
  calculateRevolvingInterest,
  formatIDR,
  formatPercent,
  parseIDRInput,
  type DepositTenor,
} from '../../utils/finance'
import { KineticRevealText } from '../motion/KineticRevealText'

interface CreditInstallmentCalculatorProps {
  /** Lock calculator to a single credit product (used on /produk/kredit/:slug). */
  lockedProductId?: CreditProductId
  /** Initial product when switcher is enabled (used on /produk?tab=kredit). */
  initialProductId?: CreditProductId
}

const SWITCHER_BADGE: Record<CreditProductId, string> = {
  griya: 'KPR · 4,99%',
  flexi: 'KTA · 0,69%/bln',
  cashline: 'LTV 90% · +1,5%',
  cendekia: 'UKT · 8,50%',
  usaha: 'UMKM · 7,50%',
  'modal-kerja': 'KMK · 8,75%',
  investasi: 'KI · 8,50%',
  invoice: 'B2B · Cair 85%',
}

function formatTenorOption(product: CreditProductSpec, val: number): string {
  if (product.rateScheme === 'revolving' || product.rateScheme === 'invoice') {
    return `${val} hari`
  }
  if (val >= 24 && val % 12 === 0) {
    return `${val / 12} tahun`
  }
  return `${val} bln`
}

export function CreditInstallmentCalculator({
  lockedProductId,
  initialProductId = 'griya',
}: CreditInstallmentCalculatorProps) {
  const { openCreditModal } = useOnboarding()
  const [selectedId, setSelectedId] = useState<CreditProductId>(
    lockedProductId ?? initialProductId,
  )
  const activeId = lockedProductId ?? selectedId
  const product = CREDIT_PRODUCTS[activeId]

  const [amount, setAmount] = useState<number>(product.defaultAmount)
  const [tenor, setTenor] = useState<number>(product.defaultTenor)
  const [ltvPercent, setLtvPercent] = useState<number>(90)

  const handleSelectProduct = (nextId: CreditProductId) => {
    const next = CREDIT_PRODUCTS[nextId]
    setSelectedId(nextId)
    setAmount(next.defaultAmount)
    setTenor(next.defaultTenor)
    setLtvPercent(90)
  }

  const handleSwitchCategory = (cat: CreditCategory) => {
    if (cat === product.category) return
    handleSelectProduct(cat === 'konsumtif' ? 'griya' : 'modal-kerja')
  }

  const clampedAmount = Math.max(0, amount)
  const categoryList = product.category === 'konsumtif' ? KONSUMTIF_CREDITS : PRODUKTIF_CREDITS

  const renderCalculationOutputs = () => {
    if (product.rateScheme === 'anuitas') {
      const result = calculateAnnuityLoan(clampedAmount, product.ratePercent, tenor)
      const capResult = product.floatingCapPercent
        ? calculateAnnuityLoan(clampedAmount, product.floatingCapPercent, tenor)
        : null
      const upfront = calculateCreditUpfrontFees(
        clampedAmount,
        product.provisionPercent,
        product.adminFeeFlat,
      )

      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">
                Estimasi angsuran / bulan ({formatPercent(product.ratePercent)} p.a.)
              </p>
              <p
                data-testid="credit-calc-primary"
                className="mt-1.5 font-display text-2xl font-semibold text-champagne tabular-lining sm:text-3xl"
              >
                {formatIDR(result.monthlyInstallment)}
              </p>
              {capResult && product.floatingCapPercent && (
                <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                  Batas atas floating ({formatPercent(product.floatingCapPercent)}):{' '}
                  <strong className="font-medium text-ivory">
                    {formatIDR(capResult.monthlyInstallment)}/bln
                  </strong>
                </p>
              )}
            </div>

            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">Panduan penghasilan min. (DSR ≤ 35%)</p>
              <p
                data-testid="credit-calc-secondary"
                className="mt-1.5 font-display text-2xl font-semibold text-ivory tabular-lining sm:text-3xl"
              >
                {formatIDR(result.recommendedMinIncome)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Total bunga tenor: {formatIDR(result.totalInterest)}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-dark-border pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-ink-dark-muted">Provisi ({formatPercent(product.provisionPercent)})</dt>
              <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
                {formatIDR(upfront.provisionFee)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-dark-muted">Biaya admin</dt>
              <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
                {formatIDR(upfront.adminFee)}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-ink-dark-muted">Total biaya awal</dt>
              <dd className="mt-0.5 font-semibold text-champagne tabular-lining">
                {formatIDR(upfront.totalUpfrontFees)}
              </dd>
            </div>
          </dl>
        </div>
      )
    }

    if (product.rateScheme === 'flat') {
      const result = calculateFlatLoan(clampedAmount, product.ratePercent, tenor)
      const upfront = calculateCreditUpfrontFees(
        clampedAmount,
        product.provisionPercent,
        product.adminFeeFlat,
      )

      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">
                Estimasi angsuran / bulan ({formatPercent(product.ratePercent)} flat)
              </p>
              <p
                data-testid="credit-calc-primary"
                className="mt-1.5 font-display text-2xl font-semibold text-champagne tabular-lining sm:text-3xl"
              >
                {formatIDR(result.monthlyInstallment)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Setara bunga efektif ±{formatPercent(result.effectiveAnnualRateApprox)} p.a.
              </p>
            </div>

            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">Panduan penghasilan min. (DSR ≤ 35%)</p>
              <p
                data-testid="credit-calc-secondary"
                className="mt-1.5 font-display text-2xl font-semibold text-ivory tabular-lining sm:text-3xl"
              >
                {formatIDR(result.recommendedMinIncome)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Pokok {formatIDR(result.monthlyPrincipal)} + bunga {formatIDR(result.monthlyInterest)}/bln
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-dark-border pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-ink-dark-muted">Provisi ({formatPercent(product.provisionPercent)})</dt>
              <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
                {formatIDR(upfront.provisionFee)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-dark-muted">Biaya admin</dt>
              <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
                {formatIDR(upfront.adminFee)}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-ink-dark-muted">Penalti pelunasan dini</dt>
              <dd className="mt-0.5 font-semibold text-champagne">Rp0 (bebas penalti)</dd>
            </div>
          </dl>
        </div>
      )
    }

    if (product.rateScheme === 'back-to-back') {
      const depositTenor = ([1, 3, 6, 12].includes(tenor) ? tenor : 6) as DepositTenor
      const depositRate = DEPOSIT_TENOR_RATES[depositTenor]
      const result = calculateBackToBackLoan(clampedAmount, depositRate, ltvPercent, depositTenor)
      const upfront = calculateCreditUpfrontFees(
        result.maxLoanAmount,
        product.provisionPercent,
        product.adminFeeFlat,
      )

      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">
                Plafon kredit cair ({ltvPercent}% nilai e-Bilyet)
              </p>
              <p
                data-testid="credit-calc-primary"
                className="mt-1.5 font-display text-2xl font-semibold text-champagne tabular-lining sm:text-3xl"
              >
                {formatIDR(result.maxLoanAmount)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Bunga kredit {formatPercent(result.loanRatePercent)} (Deposito{' '}
                {formatPercent(depositRate)} + spread 1,50%)
              </p>
            </div>

            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">Bunga bulanan (skema bayar bunga saja)</p>
              <p
                data-testid="credit-calc-secondary"
                className="mt-1.5 font-display text-2xl font-semibold text-ivory tabular-lining sm:text-3xl"
              >
                {formatIDR(result.monthlyInterestOnly)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Atau cicilan anuitas: {formatIDR(result.monthlyInstallment)}/bln
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-dark-border pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-ink-dark-muted">Bunga deposito tetap jalan</dt>
              <dd className="mt-0.5 font-semibold text-champagne tabular-lining">
                +{formatIDR(result.grossDepositReturn)}
              </dd>
            </div>
            <div>
              <dt className="text-ink-dark-muted">Provisi (0,25% / Rp0 Prestise)</dt>
              <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
                {formatIDR(upfront.provisionFee)}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-ink-dark-muted">Biaya administrasi</dt>
              <dd className="mt-0.5 font-semibold text-ivory">Rp0</dd>
            </div>
          </dl>
        </div>
      )
    }

    if (product.rateScheme === 'revolving') {
      const result = calculateRevolvingInterest(clampedAmount, product.ratePercent, tenor)
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">
                Estimasi bunga pemakaian ({tenor} hari · {formatPercent(product.ratePercent)} p.a.)
              </p>
              <p
                data-testid="credit-calc-primary"
                className="mt-1.5 font-display text-2xl font-semibold text-champagne tabular-lining sm:text-3xl"
              >
                {formatIDR(result.totalInterest)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
                Tarif harian ±{formatIDR(result.dailyInterest)} / hari pemakaian
              </p>
            </div>

            <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
              <p className="text-xs text-ink-dark-muted">Total pelunasan saat kas masuk kembali</p>
              <p
                data-testid="credit-calc-secondary"
                className="mt-1.5 font-display text-2xl font-semibold text-ivory tabular-lining sm:text-3xl"
              >
                {formatIDR(result.totalRepayment)}
              </p>
              <p className="mt-1 text-[12px] text-ink-dark-muted">
                Limit yang tidak ditarik dikenakan Rp0 bunga &amp; Rp0 commitment fee
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-dark-border pt-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-ink-dark-muted">Biaya limit menganggur</dt>
              <dd className="mt-0.5 font-semibold text-champagne">Rp0 (0% commitment fee)</dd>
            </div>
            <div>
              <dt className="text-ink-dark-muted">Provisi tahunan</dt>
              <dd className="mt-0.5 font-semibold text-ivory">0,75% dari plafon</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-ink-dark-muted">Rekening terhubung</dt>
              <dd className="mt-0.5 font-semibold text-ivory">Business Giro</dd>
            </div>
          </dl>
        </div>
      )
    }

    // Invoice financing
    const result = calculateInvoiceFinancing(clampedAmount, 85, product.ratePercent, tenor)
    const upfront = calculateCreditUpfrontFees(
      result.disbursedAmount,
      product.provisionPercent,
      product.adminFeeFlat,
    )

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
            <p className="text-xs text-ink-dark-muted">Dana cair awal (85% nilai invoice)</p>
            <p
              data-testid="credit-calc-primary"
              className="mt-1.5 font-display text-2xl font-semibold text-champagne tabular-lining sm:text-3xl"
            >
              {formatIDR(result.disbursedAmount)}
            </p>
            <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
              Estimasi biaya bunga ({tenor} hari): {formatIDR(result.financingFee)}
            </p>
          </div>

          <div className="rounded-[8px] border border-dark-border bg-espresso/75 p-4">
            <p className="text-xs text-ink-dark-muted">Sisa retensi cair saat payor melunasi</p>
            <p
              data-testid="credit-calc-secondary"
              className="mt-1.5 font-display text-2xl font-semibold text-ivory tabular-lining sm:text-3xl"
            >
              {formatIDR(result.remainingRetention)}
            </p>
            <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
              Tarif mulai {formatPercent(product.ratePercent)}/bln · Cair ±48 jam
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 border-t border-dark-border pt-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="text-ink-dark-muted">Provisi pencairan (0,25%)</dt>
            <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
              {formatIDR(upfront.provisionFee)}
            </dd>
          </div>
          <div>
            <dt className="text-ink-dark-muted">Verifikasi berkas</dt>
            <dd className="mt-0.5 font-semibold text-ivory tabular-lining">
              {formatIDR(upfront.adminFee)}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-ink-dark-muted">Pelunasan awal payor</dt>
            <dd className="mt-0.5 font-semibold text-champagne">Rp0 penalti (proporsional)</dd>
          </div>
        </dl>
      </div>
    )
  }

  const amountFieldLabel =
    product.rateScheme === 'back-to-back'
      ? 'Nominal e-Bilyet Time Deposit yang diagunkan'
      : product.rateScheme === 'revolving'
        ? 'Nominal penarikan dari limit Modal Kerja'
        : product.rateScheme === 'invoice'
          ? 'Total nilai tagihan / Invoice B2B'
          : 'Rencana plafon pinjaman'

  const tenorFieldLabel =
    product.rateScheme === 'back-to-back'
      ? 'Tenor e-Bilyet Deposito'
      : product.rateScheme === 'revolving'
        ? 'Durasi pemakaian overdraft'
        : product.rateScheme === 'invoice'
          ? 'Termin pembayaran klien (payor)'
          : 'Pilihan jangka waktu (tenor)'

  return (
    <section
      id="kalkulator-kredit"
      className="section-shell-dark py-14 md:py-20"
      aria-label="Kalkulator Angsuran Kredit ZUVÉRA BANK"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Context Copy */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
              <Calculator className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>KALKULATOR PEMBIAYAAN</span>
            </p>
            <KineticRevealText
              as="h2"
              surface="dark"
              segments={[
                { text: 'Hitung cicilan & biaya secara ' },
                { text: 'transparan', accent: true },
              ]}
              className="mt-2 font-display text-3xl font-semibold leading-tight text-ivory md:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-dark-muted">
              {lockedProductId
                ? `Sesuaikan nominal dan jangka waktu untuk melihat perkiraan angsuran, provisi, dan panduan rasio utang sehat (DSR ≤ 35%) pada ${product.name}.`
                : 'Bandingkan estimasi angsuran, bunga harian, maupun nilai pencairan lintas 8 produk Kredit Konsumtif dan Produktif sebelum mengajukan.'}
            </p>

            {/* Active product summary card */}
            <div className="mt-6 rounded-[12px] border border-dark-border bg-cocoa/70 p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-champagne">
                {product.categoryLabel}
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-ivory">{product.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-dark-muted">
                {product.rateSubnote}
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-dark-border pt-3 text-xs text-ivory/90">
                <ShieldCheck className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.75} />
                <span>Agunan: {product.collateralLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openCreditModal(product.id)}
              className="btn-gold-glow mt-6 inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              Ajukan {product.name}
            </button>
          </div>

          {/* Right Interactive Calculator Card */}
          <div className="rounded-[16px] border border-gold/25 bg-cocoa-light/75 p-5 sm:p-7 lg:col-span-7">
            {/* Optional Product Switcher (shown on catalog page, hidden when locked) */}
            {!lockedProductId && (
              <div className="mb-6 space-y-3 border-b border-dark-border pb-5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchCategory('konsumtif')}
                    className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
                      product.category === 'konsumtif'
                        ? 'border-gold bg-umber text-champagne'
                        : 'border-dark-border bg-espresso/70 text-ink-dark-muted hover:text-ivory'
                    }`}
                  >
                    Kredit Konsumtif
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchCategory('produktif')}
                    className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
                      product.category === 'produktif'
                        ? 'border-gold bg-umber text-champagne'
                        : 'border-dark-border bg-espresso/70 text-ink-dark-muted hover:text-ivory'
                    }`}
                  >
                    Kredit Produktif
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {categoryList.map((item) => {
                    const isSelected = item.id === product.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectProduct(item.id)}
                        className={`cursor-pointer rounded-[8px] border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-champagne bg-espresso text-ivory'
                            : 'border-dark-border bg-cocoa/60 text-ink-dark-muted hover:border-gold/50 hover:text-ivory'
                        }`}
                      >
                        <span className="block truncate">{item.name.replace('ZUVÉRA ', '')}</span>
                        <span className="mt-0.5 block truncate text-[11px] font-normal text-champagne/85 tabular-lining">
                          {SWITCHER_BADGE[item.id]}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Amount Input & Presets */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="credit-calc-amount"
                  className="text-xs font-medium text-ink-dark-muted"
                >
                  {amountFieldLabel}
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {product.amountPresets.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setAmount(preset.value)}
                      className={`cursor-pointer rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                        amount === preset.value
                          ? 'border-gold bg-umber text-champagne'
                          : 'border-dark-border bg-espresso/80 text-ink-dark-muted hover:border-gold/60'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <input
                id="credit-calc-amount"
                type="text"
                inputMode="numeric"
                value={amount ? formatIDR(amount) : ''}
                onChange={(e) => setAmount(parseIDRInput(e.target.value))}
                className="mt-3 w-full rounded-[8px] border border-dark-border bg-espresso px-4 py-3 font-display text-xl text-ivory tabular-lining focus:border-gold focus:outline-none"
              />
            </div>

            {/* Tenor Selector */}
            <div className="mt-5">
              <p className="text-xs font-medium text-ink-dark-muted">{tenorFieldLabel}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.tenorPresets.map((t) => {
                  const active = tenor === t
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTenor(t)}
                      className={`cursor-pointer rounded-[8px] border px-3.5 py-2 text-xs font-semibold tabular-lining transition-colors ${
                        active
                          ? 'border-gold bg-umber text-champagne'
                          : 'border-dark-border bg-espresso/75 text-ink-dark-muted hover:border-gold/60 hover:text-ivory'
                      }`}
                    >
                      {formatTenorOption(product, t)}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* LTV Selector (only for Cashline Back-to-Back) */}
            {product.rateScheme === 'back-to-back' && (
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="cashline-ltv-range" className="font-medium text-ink-dark-muted">
                    Porsi pencairan (Loan-to-Value e-Bilyet)
                  </label>
                  <span className="font-semibold text-champagne tabular-lining">{ltvPercent}%</span>
                </div>
                <input
                  id="cashline-ltv-range"
                  type="range"
                  min={50}
                  max={90}
                  step={5}
                  value={ltvPercent}
                  onChange={(e) => setLtvPercent(Number(e.target.value))}
                  className="mt-2 w-full accent-gold"
                />
              </div>
            )}

            {/* Dynamic Calculation Results */}
            <div className="mt-6 border-t border-dark-border pt-6">{renderCalculationOutputs()}</div>

            <p className="mt-5 text-[12px] leading-relaxed text-ink-dark-muted">
              Perhitungan di atas merupakan estimasi indikatif sesuai skema suku bunga berlaku.
              Plafon, suku bunga final, dan jadwal angsuran ditetapkan pada Surat Persetujuan
              Kredit (SPK) setelah verifikasi SLIK OJK.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
