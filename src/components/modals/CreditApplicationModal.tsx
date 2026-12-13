import { CheckCircle2, ExternalLink, FileCheck2, ShieldCheck, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useState } from 'react'
import { useOnboarding } from '../../context/useOnboarding'
import {
  CREDIT_APPLICATION_FORM_URL,
  CREDIT_PRODUCTS,
  KONSUMTIF_CREDITS,
  PRODUKTIF_CREDITS,
  type CreditCategory,
  type CreditProductId,
} from '../../data/credits'
import { ZuveraLogo } from '../brand/ZuveraLogo'

export function CreditApplicationModal() {
  const { creditModalOpen, creditModalProduct, closeCreditModal } = useOnboarding()
  const [overrideId, setOverrideId] = useState<CreditProductId | null>(null)
  const selectedId = overrideId ?? creditModalProduct
  const product = CREDIT_PRODUCTS[selectedId]
  const activeCategory: CreditCategory = product.category

  useEffect(() => {
    if (!creditModalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOverrideId(null)
        closeCreditModal()
      }
    }
    const root = document.documentElement
    const scrollbarWidth = window.innerWidth - root.clientWidth
    root.setAttribute('data-sheet-open', '')
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      root.removeAttribute('data-sheet-open')
      root.style.paddingRight = ''
    }
  }, [creditModalOpen, closeCreditModal])

  const handleClose = () => {
    setOverrideId(null)
    closeCreditModal()
  }

  const handleSwitchCategory = (cat: CreditCategory) => {
    if (cat === activeCategory) return
    setOverrideId(cat === 'konsumtif' ? 'griya' : 'modal-kerja')
  }

  const categoryProducts = activeCategory === 'konsumtif' ? KONSUMTIF_CREDITS : PRODUKTIF_CREDITS

  return (
    <AnimatePresence>
      {creditModalOpen && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Pengajuan Kredit Digital ZUVÉRA BANK"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-3 sm:p-6"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-[16px] border border-gold/45 bg-ivory p-6 text-espresso shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-taupe pb-4">
              <div>
                <ZuveraLogo variant="light" size="sm" />
                <h2 className="mt-3 font-display text-2xl font-semibold text-espresso">
                  Pengajuan Kredit Digital
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Tinjau ringkasan suku bunga, alur verifikasi SLIK OJK, dan dokumen sebelum mengisi
                  formulir pengajuan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup modal kredit"
                className="cursor-pointer rounded-[8px] p-1.5 text-espresso transition-colors hover:bg-sand/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category Switcher */}
            <div className="mt-5 grid grid-cols-2 gap-2 border-b border-taupe pb-3">
              <button
                type="button"
                onClick={() => handleSwitchCategory('konsumtif')}
                className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === 'konsumtif'
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                }`}
              >
                Kredit Konsumtif (4)
              </button>
              <button
                type="button"
                onClick={() => handleSwitchCategory('produktif')}
                className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === 'produktif'
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                }`}
              >
                Kredit Produktif (4)
              </button>
            </div>

            {/* Product Selector within Active Category */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {categoryProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOverrideId(item.id)}
                  className={`cursor-pointer rounded-[8px] border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    selectedId === item.id
                      ? 'border-espresso bg-umber text-ivory'
                      : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                  }`}
                >
                  {item.name.replace('ZUVÉRA ', '')}
                </button>
              ))}
            </div>

            {/* Selected Credit Highlights */}
            <div className="mt-5 rounded-[8px] border border-taupe bg-sand/70 p-5 text-espresso">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    {product.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                    {product.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-bronze">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span>Diawasi OJK</span>
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-taupe pt-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-ink-muted">Plafon kredit</dt>
                  <dd className="mt-0.5 font-semibold text-espresso tabular-lining">
                    {product.plafonLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Suku bunga</dt>
                  <dd className="mt-0.5 font-semibold text-bronze tabular-lining">
                    {product.rateLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Pilihan tenor</dt>
                  <dd className="mt-0.5 font-semibold text-espresso tabular-lining">
                    {product.tenorLabel}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 3-Step Underwriting Flow */}
            <div className="mt-4 rounded-[8px] border border-taupe bg-cream p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                Alur Pengajuan &amp; Persetujuan
              </p>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-espresso">
                {product.applicationSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border border-taupe bg-sand/70 text-[11px] font-semibold text-espresso tabular-lining">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Document Checklist */}
            <div className="mt-4 rounded-[8px] border border-taupe bg-cream p-5">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                Dokumen &amp; Persyaratan
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-espresso sm:grid-cols-2">
                {product.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze"
                      strokeWidth={1.75}
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Form CTA */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={CREDIT_APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-glow inline-flex flex-1 items-center justify-center gap-2 rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                <span>Lanjutkan ke Formulir Pengajuan Kredit</span>
                <ExternalLink className="h-4 w-4" strokeWidth={2} />
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-[8px] border border-taupe bg-cream px-5 py-3 text-xs font-semibold text-espresso transition-colors hover:bg-sand/50"
              >
                Tutup
              </button>
            </div>

            <p className="mt-3 text-center text-[12px] text-ink-muted">
              Keputusan kredit mengikuti hasil verifikasi SLIK OJK dan analisis kelayakan. Bantuan
              24/7: ZUVÉRA Care 1500-988.
            </p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
