import { Link, useLocation } from 'react-router-dom'
import { useSimulation } from '../../context/SimulationContext'
import { ZuveraLogo } from '../brand/ZuveraLogo'

export function Footer() {
  const { openModal } = useSimulation()
  const { pathname } = useLocation()

  return (
    <footer className="bg-espresso text-ivory">
      {/* Desktop Footer */}
      <div className="mx-auto hidden max-w-6xl px-6 pb-10 pt-16 md:block lg:px-8">
        <div className="grid grid-cols-12 gap-10 pb-12">
          <div className="col-span-5 pr-6">
            <ZuveraLogo variant="dark" />
            <p className="mt-5 font-serif text-sm font-medium text-champagne">
              A Legacy of Trust. A Future of Possibilities.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-dark-muted">
              ZUVÉRA BANK memadukan ketelitian perbankan konvensional dengan akses layanan digital
              yang tenang, terukur, dan transparan bagi nasabah perorangan maupun pelaku usaha.
            </p>

            <div className="mt-6 space-y-1 text-[11px] leading-relaxed text-ink-dark-muted/85">
              <p>Kantor Pusat, JL Pendidikan, Jakabaring Palembang Sumatera Selatan</p>
              <p>Layanan Informasi Nasabah · halo@zuverabank.id · (021) 500-8820</p>
            </div>
          </div>

          <div className="col-span-2">
            <h3 className="font-serif text-sm font-semibold text-ivory">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-dark-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-champagne">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/profil" className="transition-colors hover:text-champagne">
                  Profil Bank
                </Link>
              </li>
              <li>
                <Link to="/produk" className="transition-colors hover:text-champagne">
                  Produk Simpanan
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal('savings')}
                  className="cursor-pointer transition-colors hover:text-champagne"
                >
                  Simulasi Rekening
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-2">
            <h3 className="font-serif text-sm font-semibold text-ivory">Produk Simpanan</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-dark-muted">
              <li>
                <Link to="/produk/tabungan" className="transition-colors hover:text-champagne">
                  ZUVÉRA Savings
                </Link>
              </li>
              <li>
                <Link to="/produk/giro" className="transition-colors hover:text-champagne">
                  ZUVÉRA Business Giro
                </Link>
              </li>
              <li>
                <Link to="/produk/deposito" className="transition-colors hover:text-champagne">
                  ZUVÉRA Time Deposit
                </Link>
              </li>
              <li>
                <Link
                  to="/produk/deposito#kalkulator"
                  className="transition-colors hover:text-champagne"
                >
                  Kalkulator Bunga
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-3">
            <h3 className="font-serif text-sm font-semibold text-ivory">Tata Kelola & Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-dark-muted">
              <li>
                <Link to="/produk" className="transition-colors hover:text-champagne">
                  Ringkasan Biaya & Bunga
                </Link>
              </li>
              <li>
                <Link to="/produk/tabungan" className="transition-colors hover:text-champagne">
                  Persyaratan Pembukaan
                </Link>
              </li>
              <li>
                <Link to="/profil" className="transition-colors hover:text-champagne">
                  Model Digital-First
                </Link>
              </li>
              <li>
                <span className="text-ink-dark-muted/80">Layanan Web · 24/7 Informasi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-dark-border pt-6 text-[11px] leading-relaxed text-ink-dark-muted/80 lg:flex-row lg:items-center">
          <p className="max-w-2xl">
            ZUVÉRA BANK adalah bank konseptual yang dibuat khusus untuk keperluan proyek akademik.
            Seluruh angka suku bunga, biaya administrasi, setoran awal, saldo contoh, dan alamat
            kantor merupakan ilustrasi simulasi akademik serta bukan penawaran layanan keuangan
            sungguhan.
          </p>
          <p className="shrink-0">© 2026 ZUVÉRA BANK · Simulasi Perbankan Digital</p>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="bg-umber px-6 py-10 text-center md:hidden">
        <div className="flex justify-center">
          <ZuveraLogo variant="dark" size="sm" />
        </div>

        <nav className="mt-7 flex flex-col items-center gap-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory">
          <Link to="/" className={pathname === '/' ? 'text-champagne' : 'hover:text-champagne'}>
            Beranda
          </Link>
          <Link
            to="/profil"
            className={pathname === '/profil' ? 'text-champagne' : 'hover:text-champagne'}
          >
            Profil Bank
          </Link>
          <Link
            to="/produk"
            className={pathname.startsWith('/produk') ? 'text-champagne' : 'hover:text-champagne'}
          >
            Produk Simpanan
          </Link>
        </nav>

        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gold/40" />
          <span className="ornament-diamond" />
          <span className="h-px w-12 bg-gold/40" />
        </div>

        <p className="mx-auto max-w-xs text-[11px] leading-relaxed text-ink-dark-muted">
          <strong className="font-semibold text-ivory">ZUVÉRA</strong> BANK adalah bank fiktif yang
          dibuat untuk keperluan proyek akademik. Seluruh angka bunga, biaya, setoran, dan saldo
          merupakan asumsi simulasi akademik.
        </p>
      </div>
    </footer>
  )
}
