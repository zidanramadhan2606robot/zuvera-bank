import { motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import { useSimulation } from '../../context/SimulationContext'
import { PaperEdgeShader } from '../motion/PaperEdgeShader'

const FOOTER_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil Bank', to: '/profil' },
  { label: 'Produk Simpanan', to: '/produk' },
  { label: 'ZUVÉRA Savings', to: '/produk/tabungan' },
  { label: 'Business Giro', to: '/produk/giro' },
  { label: 'Time Deposit', to: '/produk/deposito' },
]

export function Footer() {
  const { openModal } = useSimulation()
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
          <div className="relative flex h-14 w-14 items-center justify-center border border-gold/80 bg-espresso/85 p-1.5 md:h-16 md:w-16">
            <div className="flex h-full w-full items-center justify-center border border-gold/45">
              <span className="font-display text-2xl font-semibold leading-none text-ivory md:text-3xl">
                Z
              </span>
            </div>
          </div>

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

        {/* Centered Pill CTA */}
        <div className="mt-8 flex justify-center">
          <motion.button
            type="button"
            onClick={() => openModal('savings')}
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'tween', duration: 1, ease: [0, -0.02, 0, 0.98] }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="btn-gold-glow cursor-pointer rounded-full px-8 py-3.5 text-xs font-semibold tracking-wide text-espresso"
          >
            Buka Rekening
          </motion.button>
        </div>

        {/* Bottom Copyright & Palembang Academic Disclaimer Bar */}
        <div className="mt-10 w-full space-y-2 border-t border-dark-border/70 pt-6 text-xs leading-relaxed text-ink-dark-muted">
          <p className="flex flex-col items-center gap-1 font-medium text-ivory/90 sm:block">
            <span>Kantor Pusat Palembang · halo@zuverabank.id</span>
            <span className="hidden sm:inline"> · </span>
            <span>© 2026 ZUVÉRA BANK</span>
          </p>
          <p className="mx-auto max-w-[65ch] text-ink-dark-muted/85">
            ZUVÉRA BANK adalah bank konseptual yang dibuat khusus untuk keperluan proyek akademik.
            Seluruh angka suku bunga, biaya administrasi, setoran awal, saldo contoh, dan alamat
            kantor merupakan ilustrasi simulasi akademik serta bukan penawaran layanan keuangan
            sungguhan.
          </p>
        </div>
      </div>
    </footer>
  )
}
