import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import { ZuveraLogo } from '../brand/ZuveraLogo'

const NAV_ITEMS = [
  { label: 'Beranda', path: '/' },
  { label: 'Profil Bank', path: '/profil' },
  { label: 'Produk', path: '/produk', hasDropdown: true },
  { label: 'Layanan Digital', path: '/layanan-digital' },
]

interface ProductMenuItem {
  label: string
  meta: string
  to: string
}

interface ProductMenuGroup {
  id: string
  heading: string
  headingTo: string
  items: ProductMenuItem[]
}

/**
 * Lightweight static nav metadata kept separate from src/data/credits.ts
 * so the `/` entry bundle stays lean while offering 1-click access to every product.
 */
const PRODUCT_MENU_GROUPS: ProductMenuGroup[] = [
  {
    id: 'simpanan',
    heading: 'Simpanan',
    headingTo: '/produk',
    items: [
      { label: 'ZUVÉRA Savings', meta: 'Hingga 2,50% p.a. · Admin Rp0', to: '/produk/tabungan' },
      { label: 'ZUVÉRA Business Giro', meta: 'Jasa giro 0,50%–2,25% p.a.', to: '/produk/giro' },
      { label: 'ZUVÉRA Time Deposit', meta: 'Hingga 4,25% p.a. · Plafon LPS', to: '/produk/deposito' },
      { label: '4 Varian Tabungan', meta: 'Reguler · Impian · Prestise · Tunas', to: '/produk#varian-tabungan' },
    ],
  },
  {
    id: 'konsumtif',
    heading: 'Kredit Konsumtif',
    headingTo: '/produk?tab=kredit#konsumtif',
    items: [
      { label: 'ZUVÉRA Griya', meta: 'KPR fixed 4,99% · Cap 9,50%', to: '/produk/kredit/griya' },
      { label: 'ZUVÉRA Flexi', meta: 'KTA digital · Mulai 0,69%/bln', to: '/produk/kredit/flexi' },
      { label: 'ZUVÉRA Cashline', meta: 'Agunan deposito · LTV 90%', to: '/produk/kredit/cashline' },
      { label: 'ZUVÉRA Cendekia', meta: 'Kredit pendidikan · 8,50% p.a.', to: '/produk/kredit/cendekia' },
    ],
  },
  {
    id: 'produktif',
    heading: 'Kredit Produktif',
    headingTo: '/produk?tab=kredit#produktif',
    items: [
      { label: 'ZUVÉRA Usaha', meta: 'UMKM skor QRIS · 7,50% p.a.', to: '/produk/kredit/usaha' },
      { label: 'ZUVÉRA Modal Kerja', meta: 'KMK revolving Giro · 8,75%', to: '/produk/kredit/modal-kerja' },
      { label: 'ZUVÉRA Investasi', meta: 'Ekspansi aset · Tenor 10 thn', to: '/produk/kredit/investasi' },
      { label: 'ZUVÉRA Invoice Financing', meta: 'Cair 85% tagihan B2B', to: '/produk/kredit/invoice' },
    ],
  },
]

export function Navbar() {
  const { pathname, search } = useLocation()
  const locationKey = `${pathname}${search}`
  const { openModal } = useOnboarding()
  const [drawerOpenKey, setDrawerOpenKey] = useState<string | null>(null)
  const [dropdownOpenKey, setDropdownOpenKey] = useState<string | null>(null)
  const [mobileProdukExpanded, setMobileProdukExpanded] = useState(false)
  const drawerOpen = drawerOpenKey === locationKey
  const dropdownOpen = dropdownOpenKey === locationKey
  const prefersReducedMotion = useReducedMotion()
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const openDropdown = () => {
    cancelScheduledClose()
    setDropdownOpenKey(locationKey)
  }

  const scheduleCloseDropdown = () => {
    cancelScheduledClose()
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpenKey(null)
    }, 140)
  }

  const closeDropdownNow = () => {
    cancelScheduledClose()
    setDropdownOpenKey(null)
  }

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!drawerOpen && !dropdownOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpenKey(null)
        setDropdownOpenKey(null)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownOpen &&
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setDropdownOpenKey(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mousedown', onPointerDown)
    }
  }, [drawerOpen, dropdownOpen])

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <>
      {/* Fixed Floating Glassmorphic Pill Navbar (Compositor GPU Entrance) */}
      <header className="pointer-events-none fixed inset-x-0 top-2.5 z-40">
        <div
          ref={dropdownWrapperRef}
          className="animate-nav-in pointer-events-auto relative mx-auto flex h-16 w-[95%] items-center justify-between rounded-[12px] border border-gold/25 bg-espresso/80 px-3.5 text-ivory shadow-[0_14px_34px_-12px_rgba(30,20,16,0.55)] backdrop-blur-xl md:grid md:h-[72px] md:w-[97%] md:grid-cols-[1fr_auto_1fr] md:items-center md:rounded-[24px] md:px-6 lg:px-8"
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
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.path}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      aria-controls="navbar-produk-menu"
                      onClick={() =>
                        dropdownOpen ? closeDropdownNow() : openDropdown()
                      }
                      className={`relative inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                        active || dropdownOpen
                          ? 'text-champagne'
                          : 'text-ink-dark-muted hover:text-champagne'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-champagne' : ''
                        }`}
                        strokeWidth={2}
                      />
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-champagne"
                        />
                      )}
                    </button>
                  </div>
                )
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={closeDropdownNow}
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
            <m.button
              type="button"
              onClick={() => {
                closeDropdownNow()
                openModal('savings')
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="btn-gold-glow cursor-pointer rounded-[14px] px-5 py-2.5 text-xs font-semibold tracking-wide text-espresso"
            >
              Buka Rekening
            </m.button>
          </div>

          {/* Mobile Compact CTA + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <m.button
              type="button"
              onClick={() => openModal('savings')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="btn-gold-glow shrink-0 cursor-pointer whitespace-nowrap rounded-[10px] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-espresso"
            >
              Buka Rekening
            </m.button>
            <button
              type="button"
              onClick={() => setDrawerOpenKey(locationKey)}
              aria-label="Buka menu navigasi"
              className="cursor-pointer rounded-[10px] border border-gold/25 bg-cocoa/70 p-2 text-ivory transition-colors hover:border-champagne/50 hover:text-champagne"
            >
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>

          {/* Desktop Architectural Mega-Dropdown for Produk */}
          <AnimatePresence>
            {dropdownOpen && (
              <m.div
                id="navbar-produk-menu"
                role="menu"
                aria-label="Daftar Produk Simpanan dan Kredit ZUVÉRA BANK"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.99 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-full z-50 mt-2.5 hidden w-[min(92vw,780px)] -translate-x-1/2 overflow-hidden rounded-[16px] border border-gold/35 bg-espresso text-ivory shadow-[0_28px_60px_-14px_rgba(8,5,4,0.88)] md:block"
              >
                <div className="grid grid-cols-3 divide-x divide-dark-border p-2">
                  {PRODUCT_MENU_GROUPS.map((group) => (
                    <div key={group.id} className="p-3.5">
                      <Link
                        to={group.headingTo}
                        onClick={closeDropdownNow}
                        className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne transition-colors hover:text-ivory"
                      >
                        <span>{group.heading}</span>
                        <ArrowRight
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={2}
                        />
                      </Link>
                      <ul className="mt-2.5 space-y-1">
                        {group.items.map((prod) => (
                          <li key={prod.to}>
                            <Link
                              to={prod.to}
                              role="menuitem"
                              onClick={closeDropdownNow}
                              className="group block rounded-[8px] px-2.5 py-2 transition-colors hover:bg-cocoa-light/90"
                            >
                              <span className="block text-xs font-semibold text-ivory transition-colors group-hover:text-champagne">
                                {prod.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] text-ink-dark-muted tabular-lining">
                                {prod.meta}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Footer Quick-Jump Bar */}
                <div className="flex items-center justify-between border-t border-dark-border bg-cocoa/70 px-5 py-3 text-xs">
                  <Link
                    to="/produk"
                    onClick={closeDropdownNow}
                    className="inline-flex items-center gap-1.5 font-semibold text-ivory/90 transition-colors hover:text-champagne"
                  >
                    <span>Lihat Seluruh Katalog Produk</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                  <Link
                    to="/produk?tab=kredit#kalkulator-kredit"
                    onClick={closeDropdownNow}
                    className="inline-flex items-center gap-1.5 font-semibold text-champagne transition-colors hover:text-ivory"
                  >
                    <span>Kalkulator Angsuran Kredit</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile GPU Slide Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setDrawerOpenKey(null)}
              className="fixed inset-0 bg-espresso/70 backdrop-blur-xs"
              aria-hidden="true"
            />
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi Mobile"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: '0%' }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-gold/25 bg-espresso px-5 py-5 text-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-dark-border pb-4">
                <Link to="/" onClick={() => setDrawerOpenKey(null)}>
                  <ZuveraLogo variant="dark" size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpenKey(null)}
                  aria-label="Tutup menu navigasi"
                  className="cursor-pointer rounded-[10px] border border-gold/25 bg-cocoa/80 p-2 text-ivory transition-colors hover:border-champagne/50 hover:text-champagne"
                >
                  <X className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>

              <nav
                aria-label="Menu Mobile"
                className="mx-auto my-6 flex w-full max-w-xs flex-col items-center"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.path)

                  if (item.hasDropdown) {
                    return (
                      <div key={item.path} className="w-full text-center">
                        {idx > 0 && <div className="mx-auto h-px w-48 bg-dark-border" />}
                        <button
                          type="button"
                          aria-expanded={mobileProdukExpanded}
                          onClick={() => setMobileProdukExpanded((prev) => !prev)}
                          className={`inline-flex cursor-pointer items-center justify-center gap-2 py-5 font-display text-2xl transition-colors ${
                            active
                              ? 'font-semibold text-champagne'
                              : 'text-ivory/85 hover:text-champagne'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileProdukExpanded ? 'rotate-180 text-champagne' : ''
                            }`}
                            strokeWidth={2}
                          />
                        </button>

                        {mobileProdukExpanded && (
                          <div className="mb-4 space-y-4 rounded-[12px] border border-dark-border bg-cocoa/70 p-4 text-left">
                            {PRODUCT_MENU_GROUPS.map((group) => (
                              <div key={group.id}>
                                <Link
                                  to={group.headingTo}
                                  onClick={() => setDrawerOpenKey(null)}
                                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne"
                                >
                                  {group.heading}
                                </Link>
                                <ul className="mt-1.5 space-y-1">
                                  {group.items.map((prod) => (
                                    <li key={prod.to}>
                                      <Link
                                        to={prod.to}
                                        onClick={() => setDrawerOpenKey(null)}
                                        className="block rounded-[6px] px-2 py-1.5 text-xs font-medium text-ivory/90 transition-colors hover:bg-espresso/70 hover:text-champagne"
                                      >
                                        {prod.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  }

                  return (
                    <div key={item.path} className="w-full text-center">
                      {idx > 0 && <div className="mx-auto h-px w-48 bg-dark-border" />}
                      <Link
                        to={item.path}
                        onClick={() => setDrawerOpenKey(null)}
                        className={`inline-flex items-center justify-center gap-2.5 py-5 font-display text-2xl transition-colors ${
                          active
                            ? 'font-semibold text-champagne'
                            : 'text-ivory/85 hover:text-champagne'
                        }`}
                      >
                        {active && (
                          <ChevronRight className="h-4 w-4 text-champagne" strokeWidth={2} />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    </div>
                  )
                })}

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpenKey(null)
                    openModal('savings')
                  }}
                  className="btn-gold-glow mt-6 w-full cursor-pointer rounded-[14px] py-3.5 text-sm font-semibold text-espresso"
                >
                  Buka Rekening
                </button>
              </nav>

              <p className="mx-auto max-w-xs pb-2 text-center text-xs leading-relaxed text-ink-dark-muted">
                <strong className="font-semibold text-champagne">ZUVÉRA Care 24/7</strong> ·
                1500-988 · halo@zuverabank.id
              </p>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
