import { Calculator, RotateCcw } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { DEPOSIT_TIER_CARDS } from '../../data/products'
import {
  calculateTimeDeposit,
  DEPOSIT_TENOR_RATES,
  formatIDR,
  formatPercent,
  parseIDRInput,
  type DepositTenor,
} from '../../utils/finance'
import { KineticRevealText } from '../motion/KineticRevealText'

const MIN_DEPOSIT_AMOUNT = 1_000_000
const DEFAULT_DEPOSIT_AMOUNT = 10_000_000

export function DepositMaturityCalculator() {
  const [nominalInput, setNominalInput] = useState(String(DEFAULT_DEPOSIT_AMOUNT))
  const [tenor, setTenor] = useState<DepositTenor>(12)
  const [calculatedPrincipal, setCalculatedPrincipal] = useState(DEFAULT_DEPOSIT_AMOUNT)
  const [calculatedTenor, setCalculatedTenor] = useState<DepositTenor>(12)
  const [error, setError] = useState<string | null>(null)

  const currentRate = DEPOSIT_TENOR_RATES[tenor]
  const result = calculateTimeDeposit(calculatedPrincipal, calculatedTenor)

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault()
    const amount = parseIDRInput(nominalInput)
    if (amount < MIN_DEPOSIT_AMOUNT) {
      setError('Minimal penempatan e-Deposito adalah Rp1.000.000.')
      return
    }
    setError(null)
    setCalculatedPrincipal(amount)
    setCalculatedTenor(tenor)
  }

  const handleReset = () => {
    setNominalInput(String(DEFAULT_DEPOSIT_AMOUNT))
    setTenor(12)
    setCalculatedPrincipal(DEFAULT_DEPOSIT_AMOUNT)
    setCalculatedTenor(12)
    setError(null)
  }

  const handleTierSelect = (selectedTenor: DepositTenor) => {
    setTenor(selectedTenor)
    const amount = parseIDRInput(nominalInput)
    if (amount >= MIN_DEPOSIT_AMOUNT) {
      setError(null)
      setCalculatedPrincipal(amount)
      setCalculatedTenor(selectedTenor)
    }
  }

  return (
    <section id="kalkulator" className="bg-ivory py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <KineticRevealText
          as="h2"
          surface="light"
          segments={[
            { text: 'Kalkulator Imbal Hasil ' },
            { text: 'Deposito', accent: true },
          ]}
          className="font-display text-3xl font-semibold text-espresso md:text-4xl"
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Dark Input Form */}
          <form
            onSubmit={handleCalculate}
            className="flex flex-col justify-between rounded-[16px] border border-dark-border bg-espresso p-6 text-ivory shadow-lg sm:p-8 lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="deposit-nominal" className="block text-xs font-medium text-ivory">
                  Nominal Penempatan
                </label>
                <input
                  id="deposit-nominal"
                  type="text"
                  inputMode="numeric"
                  value={nominalInput}
                  onChange={(e) => setNominalInput(e.target.value.replace(/\D/g, ''))}
                  className="mt-2 w-full rounded-[8px] bg-cream px-4 py-2.5 text-sm font-medium text-espresso tabular-lining focus:outline-none focus:ring-2 focus:ring-champagne"
                />
                <p className="mt-1.5 text-[11px] text-ink-dark-muted">
                  Minimal penempatan Rp1.000.000
                </p>
              </div>

              <div>
                <label htmlFor="deposit-tenor" className="block text-xs font-medium text-ivory">
                  Jangka Waktu (bulan)
                </label>
                <select
                  id="deposit-tenor"
                  value={tenor}
                  onChange={(e) => setTenor(Number(e.target.value) as DepositTenor)}
                  className="mt-2 w-full rounded-[8px] bg-cream px-4 py-2.5 text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-champagne"
                >
                  {DEPOSIT_TIER_CARDS.map((tier) => (
                    <option key={tier.tenor} value={tier.tenor}>
                      {tier.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end justify-between border-t border-dark-border pt-4">
                <div>
                  <p className="text-xs font-medium text-ivory">Suku Bunga Efektif per Tahun</p>
                  <p className="mt-0.5 text-[11px] text-ink-dark-muted">
                    Otomatis sesuai tenor · Dijamin LPS
                  </p>
                </div>
                <p className="font-display text-2xl font-semibold text-champagne tabular-lining">
                  {formatPercent(currentRate)}
                </p>
              </div>

              {error && (
                <p className="rounded-[8px] border border-red-300/60 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-dark-border bg-cocoa py-2.5 text-xs font-semibold text-ivory transition-colors hover:border-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="submit"
                className="btn-gold-glow inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] py-2.5 text-xs font-semibold"
              >
                <Calculator className="h-3.5 w-3.5" />
                Hitung
              </button>
            </div>
          </form>

          {/* Light Result Box */}
          <div className="flex flex-col justify-between rounded-[16px] border border-taupe bg-cream p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                Estimasi Nett Setelah PPh 20%
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-espresso">
                Rincian Jatuh Tempo
              </h3>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">Suku bunga per tahun</dt>
                  <dd className="font-semibold text-espresso tabular-lining">
                    {formatPercent(result.rate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">
                    Bunga bruto ({result.tenorMonths} bulan)
                  </dt>
                  <dd className="font-medium text-espresso tabular-lining">
                    {formatIDR(result.estimatedInterest)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">PPh Final (20% untuk saldo &gt; Rp7,5 jt)</dt>
                  <dd
                    data-testid="deposit-tax"
                    className="font-medium text-bronze tabular-lining"
                  >
                    -{formatIDR(result.estimatedTax)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-taupe/80 pt-3">
                  <dt className="font-medium text-espresso">
                    Estimasi bunga bersih ({result.tenorMonths} bulan)
                  </dt>
                  <dd
                    data-testid="deposit-interest"
                    className="font-semibold text-espresso tabular-lining"
                  >
                    {formatIDR(result.netInterest)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex items-center justify-between rounded-[8px] border border-taupe/70 bg-ivory px-5 py-4">
              <span className="text-xs font-medium text-ink-muted">Total bersih saat jatuh tempo</span>
              <span
                data-testid="deposit-total"
                className="font-display text-2xl font-semibold text-espresso tabular-lining sm:text-3xl"
              >
                {formatIDR(result.netTotalAtMaturity)}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Tenor Tier Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DEPOSIT_TIER_CARDS.map((tier) => {
            const selected = tenor === tier.tenor
            return (
              <button
                key={tier.tenor}
                type="button"
                onClick={() => handleTierSelect(tier.tenor)}
                className={`flex cursor-pointer items-center justify-between rounded-[8px] border px-4 py-3 text-xs transition-colors ${
                  selected
                    ? 'border-gold bg-sand/70 font-semibold text-espresso'
                    : 'border-taupe bg-cream text-ink-muted hover:border-gold/60'
                }`}
              >
                <span>{tier.label}</span>
                <span className="font-semibold text-espresso tabular-lining">{tier.rateLabel}</span>
              </button>
            )
          })}
        </div>

        <p className="mt-4 font-display text-xs italic text-ink-muted">
          Estimasi berdasarkan suku bunga efektif tahunan setelah potongan PPh Final 20% untuk
          penempatan di atas Rp7.500.000.
        </p>
      </div>
    </section>
  )
}
