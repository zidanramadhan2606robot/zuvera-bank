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

export function DepositMaturityCalculator() {
  const [nominalInput, setNominalInput] = useState('5000000')
  const [tenor, setTenor] = useState<DepositTenor>(12)
  const [calculatedPrincipal, setCalculatedPrincipal] = useState(5_000_000)
  const [calculatedTenor, setCalculatedTenor] = useState<DepositTenor>(12)
  const [error, setError] = useState<string | null>(null)

  const currentRate = DEPOSIT_TENOR_RATES[tenor]
  const result = calculateTimeDeposit(calculatedPrincipal, calculatedTenor)

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault()
    const amount = parseIDRInput(nominalInput)
    if (amount < 5_000_000) {
      setError('Minimal penempatan deposito adalah Rp5.000.000.')
      return
    }
    setError(null)
    setCalculatedPrincipal(amount)
    setCalculatedTenor(tenor)
  }

  const handleReset = () => {
    setNominalInput('5000000')
    setTenor(12)
    setCalculatedPrincipal(5_000_000)
    setCalculatedTenor(12)
    setError(null)
  }

  const handleTierSelect = (selectedTenor: DepositTenor) => {
    setTenor(selectedTenor)
    const amount = parseIDRInput(nominalInput)
    if (amount >= 5_000_000) {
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
            { text: 'Kalkulator Estimasi Bunga ' },
            { text: 'Deposito', accent: true },
          ]}
          className="font-display text-3xl font-semibold text-espresso md:text-4xl"
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Dark Input Form */}
          <form
            onSubmit={handleCalculate}
            className="flex flex-col justify-between rounded-[24px] border border-dark-border bg-espresso p-6 text-ivory shadow-lg sm:p-8 lg:col-span-6"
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
                  className="mt-2 w-full rounded-[14px] bg-cream px-4 py-2.5 text-sm font-medium text-espresso tabular-lining focus:outline-none focus:ring-2 focus:ring-champagne"
                />
                <p className="mt-1.5 text-[11px] text-ink-dark-muted">Minimal Rp5.000.000</p>
              </div>

              <div>
                <label htmlFor="deposit-tenor" className="block text-xs font-medium text-ivory">
                  Jangka Waktu (bulan)
                </label>
                <select
                  id="deposit-tenor"
                  value={tenor}
                  onChange={(e) => setTenor(Number(e.target.value) as DepositTenor)}
                  className="mt-2 w-full rounded-[14px] bg-cream px-4 py-2.5 text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-champagne"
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
                  <p className="text-xs font-medium text-ivory">Suku Bunga per Tahun</p>
                  <p className="mt-0.5 text-[11px] text-ink-dark-muted">Otomatis sesuai tenor</p>
                </div>
                <p className="font-display text-2xl font-semibold text-champagne tabular-lining">
                  {formatPercent(currentRate)}
                </p>
              </div>

              {error && (
                <p className="rounded-[14px] border border-red-300/60 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[14px] border border-dark-border bg-cocoa py-2.5 text-xs font-semibold text-ivory transition-colors hover:border-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="submit"
                className="btn-gold-glow inline-flex cursor-pointer items-center justify-center gap-2 rounded-[14px] py-2.5 text-xs font-semibold"
              >
                <Calculator className="h-3.5 w-3.5" />
                Hitung
              </button>
            </div>
          </form>

          {/* Light Result Box */}
          <div className="flex flex-col justify-between rounded-[24px] border border-taupe bg-cream p-6 sm:p-8 lg:col-span-6">
            <div>
              <span className="inline-block rounded-full border border-taupe bg-tint px-3 py-1 text-[11px] font-medium text-ink-muted">
                Contoh perhitungan
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-espresso">
                Hasil Estimasi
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
                    Estimasi bunga ({result.tenorMonths} bulan)
                  </dt>
                  <dd
                    data-testid="deposit-interest"
                    className="font-semibold text-espresso tabular-lining"
                  >
                    {formatIDR(result.estimatedInterest)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex items-center justify-between rounded-[18px] border border-taupe/70 bg-ivory px-5 py-4">
              <span className="text-xs font-medium text-ink-muted">Total saat jatuh tempo</span>
              <span
                data-testid="deposit-total"
                className="font-display text-2xl font-semibold text-espresso tabular-lining sm:text-3xl"
              >
                {formatIDR(result.totalAtMaturity)}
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
                className={`flex cursor-pointer items-center justify-between rounded-[14px] border px-4 py-3 text-xs transition-colors ${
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
          Kalkulator ini membantu memperkirakan hasil bunga deposito sesuai nominal, tenor, dan
          suku bunga yang dipilih. Perhitungan merupakan estimasi sebelum pajak dan hanya contoh
          simulasi akademik.
        </p>
      </div>
    </section>
  )
}
