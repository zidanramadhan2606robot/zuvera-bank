import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Info,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSimulation } from '../../context/SimulationContext'
import { PRODUCTS, SAVINGS_VARIANTS } from '../../data/products'

export type ExpandableDeckId = 'savings' | 'giro' | 'deposito' | 'variants'

interface ProductDetailSheetProps {
  activeId: ExpandableDeckId | null
  onClose: () => void
}

const SHEET_DETAIL_ROUTE: Record<ExpandableDeckId, string> = {
  savings: '/produk/tabungan',
  giro: '/produk/giro',
  deposito: '/produk/deposito',
  variants: '/produk#varian-tabungan',
}

export function ProductDetailSheet({ activeId, onClose }: ProductDetailSheetProps) {
  const { openModal } = useSimulation()

  useEffect(() => {
    if (!activeId) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeId, onClose])

  // Scroll lock + background shader pause while open (compensates the scrollbar to avoid layout shift).
  const isOpen = activeId !== null
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const scrollbarWidth = window.innerWidth - root.clientWidth
    root.setAttribute('data-sheet-open', '')
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`
    return () => {
      root.removeAttribute('data-sheet-open')
      root.style.paddingRight = ''
    }
  }, [isOpen])

  const product = activeId && activeId !== 'variants' ? PRODUCTS[activeId] : null

  return (
    <AnimatePresence>
      {activeId && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={
            product
              ? `Detail Produk ${product.name}`
              : 'Varian Tabungan & Ekosistem Digital ZUVÉRA BANK'
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-[24px] border border-gold/35 bg-cocoa p-5 text-ivory shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] will-change-transform sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-dark-border pb-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-umber/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  {product ? product.category : 'Peta Pengembangan Produk'}
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ivory sm:text-3xl">
                  {product ? product.name : 'Varian Tabungan & Ekosistem Digital'}
                </h2>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                  {product
                    ? product.tagline
                    : 'Tahapan pengembangan varian ZUVÉRA Savings yang dirancang untuk menjawab tujuan finansial lintas segmen nasabah.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="shrink-0 cursor-pointer rounded-[12px] border border-dark-border bg-espresso/70 p-2 text-ivory transition-colors hover:border-gold/50 hover:text-champagne"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            {product ? (
              <div className="mt-6 space-y-6">
                {/* Ringkasan Produk */}
                <section className="rounded-[18px] border border-dark-border bg-espresso/70 p-5">
                  <h3 className="font-display text-lg font-semibold text-champagne">
                    Ringkasan Produk
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                    {product.summary}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dark-border pt-4 sm:grid-cols-3">
                    {product.highlights.map((item) => (
                      <div key={item.label} className="rounded-[12px] bg-cocoa-light/70 p-3">
                        <dt className="text-[10px] uppercase tracking-wider text-ink-dark-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-ivory tabular-lining sm:text-sm">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Manfaat Produk */}
                  <section className="rounded-[18px] border border-dark-border bg-espresso/60 p-5">
                    <h3 className="font-display text-lg font-semibold text-champagne">
                      Manfaat Produk
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-dark-muted">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Karakteristik */}
                  <section className="rounded-[18px] border border-dark-border bg-espresso/60 p-5">
                    <h3 className="font-display text-lg font-semibold text-champagne">
                      Karakteristik
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-dark-muted">
                      {(product.characteristics && product.characteristics.length > 0
                        ? product.characteristics
                        : product.highlights.map((item) => `${item.label}: ${item.value}`)
                      ).map((entry) => (
                        <li key={entry} className="flex items-start gap-2.5">
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* Target Nasabah & Persyaratan */}
                <section className="rounded-[18px] border border-dark-border bg-espresso/60 p-5">
                  <h3 className="font-display text-lg font-semibold text-champagne">
                    Target Nasabah &amp; Persyaratan
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                    {product.targetAudienceDesc}
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 border-t border-dark-border pt-3 text-xs text-ivory/90 sm:grid-cols-2">
                    {product.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" strokeWidth={1.75} />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Ketentuan Lain */}
                <section className="rounded-[18px] border border-dark-border bg-umber/45 p-5">
                  <h3 className="font-display text-base font-semibold text-champagne">
                    Ketentuan Lain
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-ink-dark-muted">
                    {product.otherTerms.map((term) => (
                      <li key={term} className="flex items-start gap-2">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/85" strokeWidth={1.75} />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            ) : (
              /* All 4 SAVINGS_VARIANTS */
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SAVINGS_VARIANTS.map((variant) => (
                  <article
                    key={variant.id}
                    className={`flex flex-col justify-between rounded-[18px] border p-5 ${
                      variant.available
                        ? 'border-gold/50 bg-espresso/85'
                        : 'border-dark-border bg-espresso/55'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          variant.available
                            ? 'bg-champagne text-espresso'
                            : 'border border-gold/30 bg-umber/70 text-champagne'
                        }`}
                      >
                        {variant.available ? (
                          <CheckCircle2 className="h-3 w-3" strokeWidth={2} />
                        ) : (
                          <Clock className="h-3 w-3" strokeWidth={2} />
                        )}
                        {variant.badge}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-semibold text-ivory">
                        {variant.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-dark-muted">
                        {variant.description}
                      </p>

                      {variant.specs && (
                        <dl className="mt-4 space-y-1.5 border-t border-dark-border pt-3 text-xs">
                          {variant.specs.map((spec) => (
                            <div key={spec.label} className="flex justify-between gap-3">
                              <dt className="text-ink-dark-muted">{spec.label}</dt>
                              <dd className="text-right font-semibold text-ivory tabular-lining">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {variant.bullets && (
                        <ul className="mt-3 space-y-1.5 border-t border-dark-border pt-3 text-xs text-ink-dark-muted">
                          {variant.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {variant.audience && (
                      <p className="mt-4 border-t border-dark-border pt-3 text-[11px] text-champagne/90">
                        Segmen: {variant.audience}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-6 flex flex-col gap-3 border-t border-dark-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to={SHEET_DETAIL_ROUTE[activeId]}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-gold/45 bg-espresso/60 px-5 py-3 text-xs font-semibold text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                <span>Buka Halaman Detail Lengkap</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  const targetProduct = activeId === 'variants' ? 'savings' : activeId
                  onClose()
                  openModal(targetProduct)
                }}
                className="btn-gold-glow cursor-pointer rounded-[14px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                Mulai Simulasi Rekening
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
