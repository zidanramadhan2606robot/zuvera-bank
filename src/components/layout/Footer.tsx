import { m, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import { ZuveraMark } from '../brand/ZuveraLogo'
import { PaperEdgeShader } from '../motion/PaperEdgeShader'

const FOOTER_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil Bank', to: '/profil' },
  { label: 'Produk', to: '/produk' },
  { label: 'Layanan Digital', to: '/layanan-digital' },
  { label: 'ZUVÉRA Savings', to: '/produk/tabungan' },
  { label: 'Business Giro', to: '/produk/giro' },
  { label: 'Time Deposit', to: '/produk/deposito' },
  { label: 'Kredit', to: '/produk?tab=kredit' },
]

export function Footer() {
  const { openModal } = useOnboarding()
  const { pathname } = useLocation()
  const prefersReducedMotion = useReducedMotion()

  return (
    <footer className="relative min-h-[640px] overflow-hidden bg-ivory text-ivory md:min-h-[820px]">
      {/* WebGL GLSL Edge Horizon Shader Background */}
      <PaperEdgeShader variant="edge" className="absolute inset-0 h-full w-full" />

      {/* Centered Content Sitting Cleanly Below Horizon Rim on Deep Espresso */}
      <div className="relative z-10 mx-auto flex min-h-[640px] max-w-5xl flex-col items-center justify-end px-6 pb-10 pt-36 text-center md:min-h-[820px] md:px-8 md:pt-56">
        {/* Oversized Crest + Display Wordmark */}
        <div className="flex flex-col items-center">
          <ZuveraMark variant="dark" size="lg" />

          <p className="mt-5 whitespace-nowrap font-display text-[clamp(1.75rem,8.4vw,2.25rem)] font-semibold tracking-[0.14em] text-ivory sm:text-5xl sm:tracking-[0.22em] md:text-6xl">
            ZUVÉRA BANK
          </p>

          <p className="mt-3 font-display text-sm font-medium tracking-[-0.01em] text-ivory/80 md:text-base">
            A Legacy of Trust. A Future of{' '}
            <span className="italic text-champagne">Possibilities.</span>
          </p>
        </div>

        {/* Navigation: 2-column grid on mobile, single row from sm */}
        <nav
          aria-label="Navigasi Footer"
          className="mt-10 grid w-full grid-cols-2 gap-x-4 gap-y-3.5 border-y border-dark-border/80 py-5 text-xs font-medium sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7 sm:gap-y-3"
        >
          {FOOTER_LINKS.map((link) => {
            const active =
              link.to === '/'
                ? pathname === '/'
                : pathname === link.to || (link.to === '/produk' && pathname.startsWith('/produk'))
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors ${
                  active ? 'text-champagne' : 'text-ink-dark-muted hover:text-champagne'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Centered CTA */}
        <div className="mt-8 flex justify-center">
          <m.button
            type="button"
            onClick={() => openModal('savings')}
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 1, ease: [0, -0.02, 0, 0.98] }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="btn-gold-glow cursor-pointer rounded-[14px] px-8 py-3.5 text-xs font-semibold tracking-wide text-espresso"
          >
            Buka Rekening
          </m.button>
        </div>

        {/* Bottom Copyright & Official Institutional Regulatory Bar */}
        <div className="mt-10 w-full space-y-2 border-t border-dark-border/70 pt-6 text-xs leading-relaxed text-ink-dark-muted">
          <p className="flex flex-col items-center gap-1 font-medium text-ivory/90 sm:block">
            <span>Menara Zuvéra Palembang · ZUVÉRA Care 1500-988 · halo@zuverabank.id</span>
            <span className="hidden sm:inline"> · </span>
            <span>© 2026 PT Bank Zuvéra Indonesia Tbk</span>
          </p>
          <p className="mx-auto max-w-[68ch] text-ink-dark-muted/85">
            PT Bank Zuvéra Indonesia Tbk berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK)
            serta Bank Indonesia, dan merupakan peserta penjaminan Lembaga Penjamin Simpanan (LPS).
            Maksimum nilai simpanan yang dijamin LPS per nasabah pada satu bank adalah
            Rp2.000.000.000 dengan tingkat bunga tidak melebihi Tingkat Bunga Penjaminan LPS.
          </p>
        </div>
      </div>
    </footer>
  )
}
