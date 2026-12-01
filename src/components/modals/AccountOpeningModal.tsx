import { CheckCircle2, ExternalLink, FileCheck2, ShieldCheck, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useOnboarding } from '../../context/useOnboarding'
import {
  ACCOUNT_OPENING_FORM_URL,
  PRODUCTS,
  PRODUCT_LIST,
  type ProductId,
} from '../../data/products'
import { ZuveraLogo } from '../brand/ZuveraLogo'

export function AccountOpeningModal() {
  const { modalOpen, modalProduct, closeModal } = useOnboarding()
  const [overrideId, setOverrideId] = useState<ProductId | null>(null)
  const selectedId = overrideId ?? modalProduct

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOverrideId(null)
        closeModal()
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
  }, [modalOpen, closeModal])

  const handleClose = () => {
    setOverrideId(null)
    closeModal()
  }

  const product = PRODUCTS[selectedId]

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pembukaan Rekening Digital ZUVÉRA BANK"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-3 sm:p-6"
        >
          <motion.div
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
                  Pembukaan Rekening Digital
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Pilih jenis rekening untuk mengecek alur dan dokumen sebelum mengisi formulir.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup modal"
                className="cursor-pointer rounded-[8px] p-1.5 text-espresso transition-colors hover:bg-sand/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Product Selector Tabs */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {PRODUCT_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOverrideId(item.id)}
                  className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors ${
                    selectedId === item.id
                      ? 'border-espresso bg-umber text-ivory'
                      : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                  }`}
                >
                  {item.name.replace('ZUVÉRA ', '')}
                </button>
              ))}
            </div>

            {/* Selected Product Highlights */}
            <div className="mt-5 rounded-[8px] border border-taupe bg-sand/70 p-5 text-espresso">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                    {product.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-bronze">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span>Dijamin LPS</span>
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-taupe pt-4 text-xs">
                <div>
                  <dt className="text-ink-muted">Setoran awal</dt>
                  <dd className="mt-0.5 font-semibold text-espresso tabular-lining">
                    {product.minDepositLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Suku bunga</dt>
                  <dd className="mt-0.5 font-semibold text-bronze tabular-lining">
                    {product.interestLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Biaya admin</dt>
                  <dd className="mt-0.5 font-semibold text-espresso tabular-lining">
                    {product.adminFeeLabel}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 3-Step Onboarding Flow */}
            <div className="mt-4 rounded-[8px] border border-taupe bg-cream p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                Alur Pembukaan Rekening
              </p>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-espresso">
                {product.onboardingSteps.map((step, idx) => (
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
                Dokumen yang Perlu Disiapkan
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-espresso sm:grid-cols-2">
                {product.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" strokeWidth={1.75} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Google Form CTA */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={ACCOUNT_OPENING_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-glow inline-flex flex-1 items-center justify-center gap-2 rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                <span>Lanjutkan ke Formulir Pengajuan</span>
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
              Formulir terbuka di tab baru. Butuh bantuan? Hubungi ZUVÉRA Care 24/7 di 1500-988.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
