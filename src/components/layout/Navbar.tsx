import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSimulation } from '../../context/SimulationContext'
import { ZuveraLogo } from '../brand/ZuveraLogo'

const NAV_ITEMS = [
  { label: 'Beranda', path: '/' },
  { label: 'Profil Bank', path: '/profil' },
  { label: 'Produk Simpanan', path: '/produk' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { openModal } = useSimulation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <>
      {/* Desktop Sticky / Over-Hero Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 hidden transition-colors duration-200 md:block ${
          scrolled
            ? 'border-b border-dark-border/80 bg-[#1E1410]/95 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#1E1410]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
          <Link to="/" aria-label="Beranda ZUVÉRA BANK">
            <ZuveraLogo variant="dark" />
          </Link>

          <nav aria-label="Navigasi Utama" className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    active ? 'text-ivory' : 'text-ink-dark-muted hover:text-ivory'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gold" />
                  )}
                </Link>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => openModal('savings')}
            className="cursor-pointer rounded-sm bg-ivory px-5 py-2.5 text-xs font-semibold tracking-wide text-espresso transition-colors hover:bg-sand"
          >
            Buka Rekening
          </button>
        </div>
      </header>

      {/* Mobile Sticky Ivory Header */}
      <header className="sticky top-0 z-40 border-b border-taupe/80 bg-ivory/95 backdrop-blur-md md:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/" aria-label="Beranda ZUVÉRA BANK">
            <ZuveraLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Buka menu navigasi"
            className="cursor-pointer rounded p-2 text-espresso transition-colors hover:bg-sand/50"
          >
            <Menu className="h-6 w-6" strokeWidth={1.6} />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Cream Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mobile"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ivory px-5 py-4 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-taupe pb-4">
            <Link to="/" onClick={() => setDrawerOpen(false)}>
              <ZuveraLogo variant="light" size="sm" />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup menu navigasi"
              className="cursor-pointer rounded p-2 text-espresso hover:bg-sand/50"
            >
              <X className="h-6 w-6" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="mx-auto flex w-full max-w-xs flex-col items-center">
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.path)
              return (
                <div key={item.path} className="w-full text-center">
                  {idx > 0 && <div className="mx-auto h-px w-48 bg-taupe/80" />}
                  <Link
                    to={item.path}
                    onClick={() => setDrawerOpen(false)}
                    className={`inline-flex items-center justify-center gap-2.5 py-5 font-serif text-2xl transition-colors ${
                      active ? 'font-semibold text-espresso' : 'text-espresso/85 hover:text-espresso'
                    }`}
                  >
                    {active && <span className="ornament-diamond" />}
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
              className="mt-6 w-full cursor-pointer rounded-sm bg-umber py-3 text-sm font-semibold text-ivory transition-colors hover:bg-espresso"
            >
              Buka Rekening (Simulasi)
            </button>
          </nav>

          <p className="mx-auto max-w-xs pb-4 text-center text-xs leading-relaxed text-bronze">
            <strong className="font-semibold">ZUVÉRA</strong> BANK adalah bank fiktif untuk
            keperluan proyek akademik.
          </p>
        </div>
      )}
    </>
  )
}
