import { useState } from 'react'
import { useOnboarding } from '../../context/useOnboarding'
import type { ProductId } from '../../data/products'
import {
  calculateAnnualProjection,
  formatIDR,
  formatPercent,
  parseIDRInput,
} from '../../utils/finance'
import { KineticRevealText } from '../motion/KineticRevealText'

const PLANNER_PRODUCTS: {
  id: ProductId
  label: string
  rate: number
  rateSub: string
}[] = [
  { id: 'savings', label: 'ZUVÉRA Savings', rate: 2.5, rateSub: 'Hingga 2,50% p.a.' },
  { id: 'giro', label: 'Business Giro', rate: 1.5, rateSub: '0,50% - 2,25% p.a.' },
  { id: 'deposito', label: 'Time Deposit', rate: 4.25, rateSub: 'Hingga 4,25% p.a.' },
]

const PRESETS = [
  { label: 'Rp5 jt', value: 5_000_000 },
  { label: 'Rp25 jt', value: 25_000_000 },
  { label: 'Rp100 jt', value: 100_000_000 },
]

interface SavingsProjectionCalculatorProps {
  embedded?: boolean
  selectedId?: ProductId
  onSelectProduct?: (id: ProductId) => void
}

export function SavingsProjectionCalculator({
  embedded = false,
  selectedId: controlledSelectedId,
  onSelectProduct,
}: SavingsProjectionCalculatorProps) {
  const { openModal } = useOnboarding()
  const [internalSelectedId, setInternalSelectedId] = useState<ProductId>('deposito')
  const [amount, setAmount] = useState<number>(25_000_000)

  const selectedId = controlledSelectedId ?? internalSelectedId
  const handleSelectProduct = (id: ProductId) => {
    setInternalSelectedId(id)
    onSelectProduct?.(id)
  }

  const active = PLANNER_PRODUCTS.find((p) => p.id === selectedId) ?? PLANNER_PRODUCTS[2]
  const { interest, estimatedTax, netInterest, netFinalBalance } = calculateAnnualProjection(
    amount,
    active.rate,
  )

  const calculatorControls = (
    <>
      {/* Product Tabs */}
      <div className="grid grid-cols-3 gap-3 border-b border-dark-border pb-4">
        {PLANNER_PRODUCTS.map((tab) => {
          const isActive = tab.id === selectedId
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectProduct(tab.id)}
              className={`relative cursor-pointer pb-2 text-left transition-colors ${
                isActive ? 'text-ivory' : 'text-ink-dark-muted hover:text-ivory'
              }`}
            >
              <span className="block text-xs font-semibold sm:text-sm">{tab.label}</span>
              <span className="mt-0.5 block text-xs text-ink-dark-muted">{tab.rateSub}</span>
              {isActive && (
                <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-gold" />
              )}
            </button>
          )
        })}
      </div>

      {/* Amount Input & Preset Chips */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="beranda-planner-amount"
            className="text-xs font-medium text-ink-dark-muted"
          >
            Rencana penempatan dana
          </label>
          <div className="flex items-center gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setAmount(preset.value)}
                className={`cursor-pointer rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                  amount === preset.value
                    ? 'border-gold bg-umber text-champagne'
                    : 'border-dark-border bg-cocoa text-ink-dark-muted hover:border-gold/60'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <input
          id="beranda-planner-amount"
          type="text"
          inputMode="numeric"
          value={amount ? formatIDR(amount) : ''}
          onChange={(e) => setAmount(parseIDRInput(e.target.value))}
          className={`mt-3 w-full rounded-[8px] border border-dark-border px-4 py-3 font-display text-xl text-ivory tabular-lining focus:border-gold focus:outline-none ${
            embedded ? 'bg-cocoa' : 'bg-espresso'
          }`}
        />
      </div>

      {/* Projection Result (Gross, Tax, Net) */}
      <div
        className={`mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
          embedded ? 'pb-1' : 'border-b border-dark-border pb-5'
        }`}
      >
        <div>
          <p className="text-xs text-ink-dark-muted">
            Estimasi bunga bersih 12 bln ({formatPercent(active.rate)})
          </p>
          <p
            data-testid="planner-interest"
            className="mt-1 font-display text-3xl font-semibold text-champagne tabular-lining"
          >
            {formatIDR(netInterest)}
          </p>
          <p className="mt-1 text-[12px] text-ink-dark-muted tabular-lining">
            Bruto {formatIDR(interest)} · PPh 20%: {formatIDR(estimatedTax)}
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-dark-muted">Proyeksi saldo akhir (nett)</p>
          <p
            data-testid="planner-final-balance"
            className="mt-1 font-display text-3xl font-semibold text-ivory tabular-lining"
          >
            {formatIDR(netFinalBalance)}
          </p>
          <p className="mt-1 text-[12px] text-ink-dark-muted">
            Biaya admin Rp0 · Dijamin penuh LPS
          </p>
        </div>
      </div>
    </>
  )

  if (embedded) {
    return (
      <div className="space-y-6">
        {calculatorControls}

        <div className="flex flex-col items-start justify-between gap-4 border-t border-dark-border pt-6 sm:flex-row sm:items-center">
          <p className="max-w-lg text-xs leading-relaxed text-ink-dark-muted">
            Suku bunga efektif per tahun dalam batas penjaminan LPS (≤ 4,25% p.a.). PPh Final 20%
            diterapkan pada total simpanan di atas Rp7.500.000.
          </p>
          <button
            type="button"
            onClick={() => openModal(selectedId)}
            className="btn-gold-glow inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide"
          >
            Buka Rekening Sekarang
          </button>
        </div>
      </div>
    )
  }

  return (
    <section className="section-shell-dark py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <KineticRevealText
              as="h2"
              surface="dark"
              segments={[
                { text: 'Rencanakan Simpanan Secara ' },
                { text: 'Terukur', accent: true },
              ]}
              className="font-display text-3xl font-semibold leading-tight text-ivory md:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-dark-muted">
              Hitung perkiraan bunga bersih setelah PPh Final 20% untuk Tabungan, Giro Usaha, dan
              Deposito sebelum menentukan penempatan dana Anda.
            </p>
            <button
              type="button"
              onClick={() => openModal(selectedId)}
              className="btn-gold-glow mt-7 inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide"
            >
              Buka Rekening Sekarang
            </button>
          </div>

          {/* Right Interactive Calculator Card */}
          <div className="rounded-[16px] border border-dark-border bg-cocoa-light/75 p-6 sm:p-8 lg:col-span-7">
            {calculatorControls}

            <p className="mt-4 text-xs leading-relaxed text-ink-dark-muted">
              Suku bunga efektif per tahun dalam batas penjaminan LPS (≤ 4,25% p.a.). PPh Final 20%
              berlaku untuk total simpanan di atas Rp7.500.000.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
