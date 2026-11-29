import { Wifi } from 'lucide-react'

/**
 * Interactive CSS/SVG render of the ZUVÉRA Gold Card Debit featured on the Beranda page.
 */
export function ZuveraDebitCard() {
  return (
    <div className="flex flex-col items-center">
      <div className="group relative w-full max-w-[340px] overflow-hidden rounded-xl border border-gold/30 bg-gradient-to-br from-[#2B1F18] via-[#1B120E] to-[#120B08] p-6 text-ivory shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1">
        {/* Subtle metallic sheen */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/10 blur-2xl transition-opacity duration-300 group-hover:opacity-90" />

        {/* Top Row: ZUVÉRA crest + Savings */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center border border-gold/70 font-display text-xs font-semibold text-gold">
              Z
            </span>
            <span className="font-display text-xs tracking-[0.22em] text-ivory">ZUVÉRA</span>
          </div>
          <span className="text-xs font-medium text-ink-dark-muted">Savings</span>
        </div>

        {/* Middle Row: EMV Chip + Contactless */}
        <div className="mt-7 flex items-center justify-between">
          <div className="h-8 w-11 rounded-[5px] border border-gold/60 bg-gradient-to-br from-champagne/75 via-gold/65 to-bronze/80 p-1">
            <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-[1px] opacity-55">
              <span className="border border-espresso/40" />
              <span className="border border-espresso/40" />
              <span className="border border-espresso/40" />
              <span className="border border-espresso/40" />
              <span className="border border-espresso/40" />
              <span className="border border-espresso/40" />
            </div>
          </div>
          <Wifi className="h-5 w-5 rotate-90 text-gold/80" />
        </div>

        {/* Card Number */}
        <p className="mt-6 font-display text-lg tracking-[0.18em] text-ivory/95 tabular-lining">
          4532 · 8910 · 2406
        </p>

        {/* Footer Row */}
        <div className="mt-4 flex items-end justify-between gap-4 text-xs">
          <span className="whitespace-nowrap text-ink-dark-muted">Nasabah ZUVÉRA</span>
          <span className="whitespace-nowrap font-medium text-champagne">Digital Debit</span>
        </div>
      </div>

      <p className="mt-3 text-xs tracking-wide text-ink-dark-muted">Gold Card Debit</p>
    </div>
  )
}
