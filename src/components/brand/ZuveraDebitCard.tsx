import { Wifi } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent } from 'react'
import type { ProductId } from '../../data/products'

interface CardEdition {
  badge: string
  maskedDigits: string
  holderLabel: string
  programMark: string
  caption: string
  surfaceBg: string
  borderShadow: string
  foilAmbientBg: string
  foilAmbientOpacity: number
  foilShimmerColor: string
  glareColor: string
  isLightGold: boolean
}

const CARD_EDITIONS: Record<ProductId, CardEdition> = {
  savings: {
    badge: 'SIGNATURE',
    maskedDigits: '••••  2406',
    holderLabel: 'NASABAH PRIORITAS',
    programMark: 'ZUVÉRA SAVINGS',
    caption: 'Signature Metal Debit · Motif Songket Palembang',
    surfaceBg:
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, rgba(0,0,0,0.026) 1px, rgba(0,0,0,0.026) 2px), linear-gradient(135deg, #281B14 0%, #170F0B 52%, #0D0806 100%)',
    borderShadow:
      '0 28px 54px -18px rgba(0,0,0,0.82), inset 0 1px 0 rgba(229,193,138,0.48), 0 0 0 1px rgba(194,161,108,0.36)',
    foilAmbientBg: 'linear-gradient(135deg, #F5DFAF 0%, #D4AF72 48%, #8F6B3E 100%)',
    foilAmbientOpacity: 0.34,
    foilShimmerColor: 'rgba(255, 245, 218, 0.92)',
    glareColor: 'rgba(229, 193, 138, 0.14)',
    isLightGold: false,
  },
  giro: {
    badge: 'CORPORATE',
    maskedDigits: '••••  8810',
    holderLabel: 'KORPORASI & USAHA',
    programMark: 'BUSINESS GIRO',
    caption: 'Corporate Metal Card · Motif Songket Palembang',
    surfaceBg:
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, rgba(0,0,0,0.026) 1px, rgba(0,0,0,0.026) 2px), linear-gradient(135deg, #3E2A1E 0%, #241710 54%, #120B08 100%)',
    borderShadow:
      '0 28px 54px -18px rgba(0,0,0,0.82), inset 0 1px 0 rgba(233,221,201,0.46), 0 0 0 1px rgba(229,193,138,0.38)',
    foilAmbientBg: 'linear-gradient(135deg, #F8E5BE 0%, #DFB97C 50%, #9A7344 100%)',
    foilAmbientOpacity: 0.38,
    foilShimmerColor: 'rgba(255, 247, 226, 0.95)',
    glareColor: 'rgba(233, 221, 201, 0.15)',
    isLightGold: false,
  },
  deposito: {
    badge: 'SOLITAIRE',
    maskedDigits: '••••  9901',
    holderLabel: 'TREASURY PRIORITY',
    programMark: 'TIME DEPOSIT',
    caption: 'Solitaire Champagne Metal · Motif Songket Palembang',
    surfaceBg:
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.065) 0px, rgba(255,255,255,0.065) 1px, rgba(30,20,16,0.038) 1px, rgba(30,20,16,0.038) 2px), linear-gradient(135deg, #E5CA98 0%, #C6A36B 50%, #8C6A42 100%)',
    borderShadow:
      '0 28px 54px -18px rgba(0,0,0,0.82), inset 0 1px 0 rgba(255,249,235,0.72), 0 0 0 1px rgba(229,193,138,0.58)',
    foilAmbientBg: 'linear-gradient(135deg, #261810 0%, #4A3220 50%, #1A100B 100%)',
    foilAmbientOpacity: 0.46,
    foilShimmerColor: 'rgba(255, 253, 246, 0.96)',
    glareColor: 'rgba(255, 250, 236, 0.24)',
    isLightGold: true,
  },
}

const SONGKET_MASK_STYLE: CSSProperties = {
  WebkitMaskImage: "url('/images/card-songket-foil.svg')",
  maskImage: "url('/images/card-songket-foil.svg')",
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
}

export interface ZuveraDebitCardProps {
  activeProduct?: ProductId
}

/**
 * Interactive ISO-7810 anodized metal card featuring Palembang Songket × Guilloché gold-foil
 * Spot-UV shimmer, ref-driven 60fps 3D tilt, and live product tier synchronization.
 */
export function ZuveraDebitCard({ activeProduct = 'savings' }: ZuveraDebitCardProps) {
  const edition = CARD_EDITIONS[activeProduct]
  const prefersReducedMotion = Boolean(useReducedMotion())
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0
        const rotY = (px - 0.5) * 15
        const rotX = (0.5 - py) * 13
        el.style.transition = 'transform 60ms linear, box-shadow 200ms ease'
        el.style.transform = `perspective(960px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        el.style.setProperty('--glare-op', '1')
      })
    },
    [prefersReducedMotion],
  )

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current
    if (!el) return
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    el.style.transition = 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease'
    el.style.transform = 'perspective(960px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    el.style.setProperty('--mx', '76%')
    el.style.setProperty('--my', '34%')
    el.style.setProperty('--glare-op', '0.55')
  }, [])

  const isGold = edition.isLightGold

  return (
    <div className="flex w-full flex-col items-center">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          {
            backgroundImage: edition.surfaceBg,
            boxShadow: edition.borderShadow,
            '--mx': '76%',
            '--my': '34%',
            '--glare-op': '0.55',
          } as CSSProperties
        }
        className="relative flex aspect-[1.586/1] w-full max-w-[360px] select-none flex-col justify-between overflow-hidden rounded-[16px] p-5 sm:p-6"
      >
        {/* Layer 1: Ambient Hot-Stamped Songket Palembang × Guilloché Foil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            ...SONGKET_MASK_STYLE,
            background: edition.foilAmbientBg,
            opacity: edition.foilAmbientOpacity,
          }}
        />

        {/* Layer 2: Interactive Spot-UV Foil Shimmer on Songket Threads */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            ...SONGKET_MASK_STYLE,
            background: `radial-gradient(circle 195px at var(--mx, 76%) var(--my, 34%), ${edition.foilShimmerColor} 0%, rgba(229,193,138,0.38) 42%, transparent 74%)`,
            opacity: 'var(--glare-op, 0.55)',
          }}
        />

        {/* Layer 3: Soft Anodized Metal Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle 230px at var(--mx, 76%) var(--my, 34%), ${edition.glareColor} 0%, transparent 68%)`,
            opacity: 'var(--glare-op, 0.55)',
          }}
        />

        {/* Top Row: ZUVÉRA Monogram + Wordmark & Tier Pill */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-7 w-7 items-center justify-center border font-display text-xs font-semibold ${
                isGold ? 'border-espresso/65 text-espresso' : 'border-gold/75 text-champagne'
              }`}
            >
              Z
            </span>
            <span
              className={`font-display text-xs font-semibold tracking-[0.26em] ${
                isGold ? 'text-espresso' : 'text-ivory'
              }`}
            >
              ZUVÉRA
            </span>
          </div>

          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.14em] ${
              isGold
                ? 'border-espresso/30 bg-espresso/85 text-champagne'
                : 'border-gold/40 bg-espresso/65 text-champagne'
            }`}
          >
            {edition.badge}
          </span>
        </div>

        {/* Middle Row: Realistic Brushed Gold EMV Chip + Contactless */}
        <div className="relative z-10 my-auto flex items-center gap-3 py-1">
          <img
            src="/images/emv-chip-gold.svg"
            alt=""
            aria-hidden="true"
            width={44}
            height={32}
            className="h-8 w-11 shrink-0 select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
          />
          <Wifi
            aria-hidden="true"
            strokeWidth={1.85}
            className={`h-4 w-4 rotate-90 ${isGold ? 'text-espresso/75' : 'text-champagne/80'}`}
          />
        </div>

        {/* Bottom Row: Clean Priority Masked Digits + Program Mark */}
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <p
              className={`font-display text-xs font-medium tracking-[0.22em] tabular-lining sm:text-sm ${
                isGold ? 'text-espresso' : 'text-ivory/95'
              }`}
            >
              {edition.maskedDigits}
            </p>
            <p
              className={`mt-1 text-[11px] font-medium tracking-[0.12em] ${
                isGold ? 'text-espresso/80' : 'text-ink-dark-muted'
              }`}
            >
              {edition.holderLabel}
            </p>
          </div>

          <span
            className={`whitespace-nowrap text-[11px] font-semibold tracking-[0.14em] ${
              isGold ? 'text-espresso' : 'text-champagne'
            }`}
          >
            {edition.programMark}
          </span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs tracking-wide text-ink-dark-muted">
        {edition.caption}
      </p>
    </div>
  )
}
