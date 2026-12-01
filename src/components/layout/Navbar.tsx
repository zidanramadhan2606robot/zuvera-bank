import { ChevronRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import { ZuveraLogo } from '../brand/ZuveraLogo'

const NAV_ITEMS = [
  { label: 'Beranda', path: '/' },
  { label: 'Profil Bank', path: '/profil' },
  { label: 'Produk Simpanan', path: '/produk' },
  { label: 'Layanan Digital', path: '/layanan-digital' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { openModal } = useOnboarding()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <>
      {/* Fixed Floating Glassmorphic Pill Navbar (Lr -> Ir Entrance) */}
      <header className="pointer-events-none fixed inset-x-0 top-2.5 z-40">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.001, y: -150 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'tween', duration: 1, ease: [0, -0.02, 0, 0.98] }}
          className="pointer-events-auto mx-auto flex h-16 w-[95%] items-center justify-between rounded-[12px] border border-gold/25 bg-espresso/80 px-3.5 text-ivory shadow-[0_14px_34px_-12px_rgba(30,20,16,0.55)] backdrop-blur-xl md:grid md:h-[72px] md:w-[97%] md:grid-cols-[1fr_auto_1fr] md:items-center md:rounded-[24px] md:px-6 lg:px-8"
        >
          <Link to="/" aria-label="Beranda ZUVÉRA BANK" className="shrink-0 md:justify-self-start">
            <span className="md:hidden">
              <ZuveraLogo variant="dark" size="sm" />
            </span>
            <span className="hidden md:inline-flex">
              <ZuveraLogo variant="dark" size="md" />
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-7 md:flex md:justify-self-center lg:gap-10"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    active ? 'text-champagne' : 'text-ink-dark-muted hover:text-champagne'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-champagne"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex md:items-center md:justify-self-end">
            <motion.button
              type="button"
              onClick={() => openModal('savings')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="btn-gold-glow cursor-pointer rounded-[14px] px-5 py-2.5 text-xs font-semibold tracking-wide text-espresso"
            >
              Buka Rekening
            </motion.button>
          </div>

          {/* Mobile Compact CTA + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <motion.button
              type="button"
              onClick={() => openModal('savings')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="btn-gold-glow shrink-0 cursor-pointer whitespace-nowrap rounded-[10px] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-espresso"
            >
              Buka Rekening
            </motion.button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="cursor-pointer rounded-[10px] border border-gold/25 bg-cocoa/70 p-2 text-ivory transition-colors hover:border-champagne/50 hover:text-champagne"
            >
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile GPU Slide Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-espresso/70 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi Mobile"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: '0%' }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between border-l border-gold/25 bg-espresso px-5 py-5 text-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-dark-border pb-4">
                <Link to="/" onClick={() => setDrawerOpen(false)}>
                  <ZuveraLogo variant="dark" size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="cursor-pointer rounded-[10px] border border-gold/25 bg-cocoa/80 p-2 text-ivory transition-colors hover:border-champagne/50 hover:text-champagne"
                >
                  <X className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>

              <nav aria-label="Menu Mobile" className="mx-auto flex w-full max-w-xs flex-col items-center">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.path)
                  return (
                    <div key={item.path} className="w-full text-center">
                      {idx > 0 && <div className="mx-auto h-px w-48 bg-dark-border" />}
                      <Link
                        to={item.path}
                        onClick={() => setDrawerOpen(false)}
                        className={`inline-flex items-center justify-center gap-2.5 py-5 font-display text-2xl transition-colors ${
                          active
                            ? 'font-semibold text-champagne'
                            : 'text-ivory/85 hover:text-champagne'
                        }`}
                      >
                        {active && <ChevronRight className="h-4 w-4 text-champagne" strokeWidth={2} />}
                        <span>{item.label}</span>
                      </Link>
                    </div>
                  )
                })}

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false)
                    openModal('savings')
                  }}
                  className="btn-gold-glow mt-6 w-full cursor-pointer rounded-[14px] py-3.5 text-sm font-semibold text-espresso"
                >
                  Buka Rekening
                </button>
              </nav>

              <p className="mx-auto max-w-xs pb-2 text-center text-xs leading-relaxed text-ink-dark-muted">
                <strong className="font-semibold text-champagne">ZUVÉRA Care 24/7</strong> · 1500-988
                · halo@zuverabank.id
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
