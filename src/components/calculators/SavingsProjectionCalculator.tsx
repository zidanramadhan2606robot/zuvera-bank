import { useState } from 'react'
import { useSimulation } from '../../context/SimulationContext'
import type { ProductId } from '../../data/products'
import {
  calculateAnnualProjection,
  formatIDR,
  formatPercent,
  parseIDRInput,
} from '../../utils/finance'

const PLANNER_PRODUCTS: {
  id: ProductId
  label: string
  rate: number
  rateSub: string
}[] = [
  { id: 'savings', label: 'ZUVÉRA Savings', rate: 1.5, rateSub: '1,50% per tahun' },
  { id: 'giro', label: 'Business Giro', rate: 0.25, rateSub: '0,25% per tahun' },
  { id: 'deposito', label: 'Time Deposit', rate: 3.5, rateSub: '3,50% per tahun' },
]

const PRESETS = [
  { label: 'Rp5 jt', value: 5_000_000 },
  { label: 'Rp25 jt', value: 25_000_000 },
  { label: 'Rp100 jt', value: 100_000_000 },
]

export function SavingsProjectionCalculator() {
  const { openModal } = useSimulation()
  const [selectedId, setSelectedId] = useState<ProductId>('deposito')
  const [amount, setAmount] = useState<number>(25_000_000)

  const active = PLANNER_PRODUCTS.find((p) => p.id === selectedId) ?? PLANNER_PRODUCTS[2]
  const { interest, finalBalance } = calculateAnnualProjection(amount, active.rate)

  return (
    <section className="bg-cocoa py-16 text-ivory md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory md:text-4xl">
              Rencanakan Simpanan Secara Terukur
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-dark-muted">
              Bandingkan proyeksi bunga tahunan antara Tabungan, Giro Usaha, dan Deposito ZUVÉRA
              BANK sebelum menentukan alokasi simpanan yang paling selaras dengan kebutuhan
              likuiditas Anda.
            </p>
            <button
              type="button"
              onClick={() => openModal(selectedId)}
              className="mt-7 cursor-pointer rounded-xs bg-ivory px-6 py-3 text-xs font-semibold tracking-wide text-espresso transition-colors hover:bg-champagne"
            >
              Mulai Simulasi Rekening
            </button>
          </div>

          {/* Right Interactive Calculator Card */}
          <div className="rounded-sm border border-dark-border bg-cocoa-light/70 p-6 sm:p-8 lg:col-span-7">
            {/* Product Tabs */}
            <div className="grid grid-cols-3 gap-3 border-b border-dark-border pb-4">
              {PLANNER_PRODUCTS.map((tab) => {
                const isActive = tab.id === selectedId
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedId(tab.id)}
                    className={`relative cursor-pointer pb-2 text-left transition-colors ${
                      isActive ? 'text-ivory' : 'text-ink-dark-muted hover:text-ivory'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{tab.label}</span>
                    <span className="mt-0.5 block text-[11px] text-ink-dark-muted">
                      {tab.rateSub}
                    </span>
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
                      className={`cursor-pointer rounded-xs border px-2.5 py-1 text-[11px] font-medium transition-colors ${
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
                className="mt-3 w-full rounded-xs border border-dark-border bg-espresso px-4 py-3 font-serif text-xl text-ivory tabular-lining focus:border-gold focus:outline-none"
              />
            </div>

            {/* Projection Result */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-b border-dark-border pb-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] text-ink-dark-muted">
                  Estimasi bunga 12 bulan ({formatPercent(active.rate)})
                </p>
                <p
                  data-testid="planner-interest"
                  className="mt-1 font-serif text-3xl font-semibold text-champagne tabular-lining"
                >
                  {formatIDR(interest)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-dark-muted">Proyeksi saldo akhir</p>
                <p
                  data-testid="planner-final-balance"
                  className="mt-1 font-serif text-3xl font-semibold text-ivory tabular-lining"
                >
                  {formatIDR(finalBalance)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-ink-dark-muted">
              Perhitungan bersifat ilustrasi simulasi akademik sebelum pemotongan pajak bunga
              sesuai ketentuan perpajakan yang berlaku.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
