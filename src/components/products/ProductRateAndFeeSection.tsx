import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useOnboarding } from '../../context/useOnboarding'
import type { ProductSpec } from '../../data/products'
import { LPS_GUARANTEE_CAP_PERCENT, formatPercent } from '../../utils/finance'
import { KineticRevealText } from '../motion/KineticRevealText'

interface ProductRateAndFeeSectionProps {
  product: ProductSpec
}

/**
 * Institutional tiered interest rate table and transparent fee schedule
 * rendered inside the 97%-width dark rounded shell on product detail pages.
 */
export function ProductRateAndFeeSection({ product }: ProductRateAndFeeSectionProps) {
  const { openModal } = useOnboarding()

  return (
    <section id="tarif-bunga" className="section-shell-dark py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
              STRUKTUR SUKU BUNGA &amp; TARIF
            </p>
            <KineticRevealText
              as="h2"
              surface="dark"
              segments={[
                { text: 'Suku Bunga & Biaya ' },
                { text: 'Transparan', accent: true },
              ]}
              className="mt-2 font-display text-3xl font-semibold text-ivory md:text-4xl"
            />
          </div>
          <p className="inline-flex items-center gap-2 text-xs font-medium text-champagne">
            <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>Dijamin LPS (TBP maks. {formatPercent(LPS_GUARANTEE_CAP_PERCENT)} p.a.)</span>
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Tiered Interest Rates */}
          <div className="rounded-[16px] border border-dark-border bg-cocoa p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-ivory">
              Suku Bunga Efektif Berjenjang
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-dark-muted">
              Berlaku untuk {product.name}. Suku bunga dapat berubah sewaktu-waktu mengikuti suku
              bunga acuan dan batas TBP LPS.
            </p>

            <div className="mt-6 divide-y divide-dark-border border-y border-dark-border">
              {product.rateTiers.map((row) => (
                <div
                  key={row.tier}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div>
                    <p className="text-sm font-medium text-ivory">{row.tier}</p>
                    {row.note && <p className="mt-0.5 text-xs text-ink-dark-muted">{row.note}</p>}
                  </div>
                  <p className="shrink-0 font-display text-lg font-semibold text-champagne tabular-lining">
                    {row.rate}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Transparent Fee Schedule + Direct Onboarding CTA */}
          <div className="flex flex-col justify-between rounded-[16px] border border-gold/35 bg-cocoa-light/90 p-6 sm:p-8 lg:col-span-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-ivory">
                Tarif Layanan &amp; Fasilitas Transaksi
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-dark-muted">
                Rincian biaya administrasi, transfer antarbank, dan layanan transaksi {product.name}.
              </p>

              <dl className="mt-6 divide-y divide-dark-border border-y border-dark-border text-xs sm:text-sm">
                {product.feeSchedule.map((entry) => (
                  <div
                    key={entry.item}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <dt className="text-ink-dark-muted">{entry.item}</dt>
                    <dd className="font-semibold text-ivory sm:text-right tabular-lining">
                      {entry.fee}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-dark-border pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-ink-dark-muted">
                Siap membuka {product.name}? Proses pengajuan dilakukan 100% secara digital.
              </p>
              <button
                type="button"
                onClick={() => openModal(product.id)}
                className="btn-gold-glow inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                <span>Buka Rekening Sekarang</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
