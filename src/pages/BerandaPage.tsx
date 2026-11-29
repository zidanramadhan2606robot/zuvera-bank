import { Building2, Eye, Gauge, Laptop, PiggyBank } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ZuveraDebitCard } from '../components/brand/ZuveraDebitCard'
import { SavingsProjectionCalculator } from '../components/calculators/SavingsProjectionCalculator'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { MobileSectionHeading } from '../components/ui/SectionOrnament'
import { useSimulation } from '../context/SimulationContext'
import { BANK_ADVANTAGES, PRODUCTS } from '../data/products'

const ADVANTAGE_ICONS = [Building2, PiggyBank, Eye, Laptop, Gauge]

export function BerandaPage() {
  const { openModal } = useSimulation()
  const savings = PRODUCTS.savings
  const giro = PRODUCTS.giro
  const deposito = PRODUCTS.deposito

  return (
    <div>
      {/* Hero Section */}
      <FramedHeroCard
        backgroundImage="/images/hero-exterior.jpg"
        eyebrow="BANK KONVENSIONAL DIGITAL"
        title="A Legacy of Trust. A Future of Possibilities."
        description="Layanan simpanan digital yang transparan, dan mudah diakses untuk setiap kebutuhan Anda. Warisan kepercayaan untuk masa depan yang penuh kemungkinan. ZUVÉRA ingin menghadirkan kepercayaan seperti bank klasik, tetapi dengan layanan digital yang membuka banyak pilihan bagi nasabah."
        actions={
          <>
            <Link
              to="/produk"
              className="rounded-xs bg-umber px-6 py-3 text-center text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-espresso md:bg-ivory md:text-espresso md:hover:bg-sand"
            >
              <span className="md:hidden">Lihat Produk</span>
              <span className="hidden md:inline">Jelajahi Produk Simpanan</span>
            </Link>
            <Link
              to="/profil"
              className="rounded-xs border border-taupe px-6 py-3 text-center text-xs font-semibold tracking-wide text-espresso transition-colors hover:bg-sand/50 md:border-ivory/40 md:text-ivory md:hover:border-ivory md:hover:bg-ivory/10"
            >
              <span className="md:hidden">Pelajari Selengkapnya</span>
              <span className="hidden md:inline">Profil Bank</span>
            </Link>
          </>
        }
      />

      {/* Mengapa ZUVÉRA BANK */}
      <section className="bg-sand/60 py-14 md:bg-ivory md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="md:hidden">
            <MobileSectionHeading eyebrow="KEUNGGULAN" title="Mengapa ZUVÉRA BANK" />
            <div className="mt-7 space-y-4">
              {BANK_ADVANTAGES.map((item, idx) => {
                const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length]
                return (
                  <article
                    key={item.id}
                    className="rounded-sm border border-taupe bg-cream p-5 shadow-2xs"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-taupe bg-tint text-bronze">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-espresso">
                          {item.mobileTitle}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Desktop Asymmetric Photo + 5 Editorial Rows */}
          <div className="hidden grid-cols-12 items-start gap-12 md:grid">
            <div className="col-span-5">
              <div className="rounded-sm border border-taupe bg-white p-3 shadow-xs">
                <img
                  src="/images/atrium-ceiling.jpg"
                  alt="Arsitektur Layanan - Bank Konvensional Digital"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                Arsitektur Layanan · Bank Konvensional Digital
              </p>
            </div>

            <div className="col-span-7">
              <h2 className="font-serif text-4xl font-semibold text-espresso">
                Mengapa ZUVÉRA BANK
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
                Perbankan konvensional yang dirancang ulang agar suku bunga, biaya administrasi,
                dan ketentuan produk mudah dipahami sejak hari pertama tanpa catatan kaki yang
                membingungkan.
              </p>

              <div className="mt-8 divide-y divide-taupe border-t border-taupe">
                {BANK_ADVANTAGES.map((item) => (
                  <div key={item.id} className="grid grid-cols-12 gap-6 py-5">
                    <h3 className="col-span-5 font-serif text-base font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="col-span-7 text-xs leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produk Simpanan Showcase */}
      <section className="bg-ivory py-14 md:bg-sand/85 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-end">
            <MobileSectionHeading eyebrow="PRODUK SIMPANAN" title="Produk Simpanan" />
            <Link
              to="/produk"
              className="hidden border-b border-espresso pb-0.5 text-xs font-semibold text-espresso transition-colors hover:border-bronze hover:text-bronze md:inline-block"
            >
              Bandingkan seluruh produk
            </Link>
          </div>

          {/* Desktop Featured Savings Dark Card */}
          <div className="mt-8 hidden overflow-hidden rounded-sm bg-umber text-ivory shadow-lg md:grid md:grid-cols-12">
            <div className="col-span-7 flex flex-col justify-between p-10">
              <div>
                <p className="text-xs font-medium text-champagne">{savings.category}</p>
                <h3 className="mt-2 font-serif text-4xl font-semibold text-ivory">
                  {savings.name}
                </h3>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-dark-muted">
                  {savings.tagline}
                </p>

                <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-dark-border pt-6">
                  <div>
                    <dt className="text-[11px] text-ink-dark-muted">Setoran awal</dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-ivory">
                      {savings.minDepositLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-ink-dark-muted">Saldo minimum</dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-ivory">
                      {savings.minBalanceLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-ink-dark-muted">Suku bunga</dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold text-ivory">
                      {savings.interestLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex items-center gap-5">
                <Link
                  to={savings.path}
                  className="rounded-xs bg-ivory px-5 py-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-champagne"
                >
                  Lihat detail Savings
                </Link>
                <button
                  type="button"
                  onClick={() => openModal('savings')}
                  className="cursor-pointer border-b border-ivory/60 pb-0.5 text-xs font-medium text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  Simulasi pembukaan
                </button>
              </div>
            </div>

            <div className="col-span-5 flex items-center justify-center bg-espresso/55 p-8">
              <ZuveraDebitCard />
            </div>
          </div>

          {/* Mobile: Savings Card (matching BERANDA-MOBILE.png) + Desktop 2-Col Giro & Deposit */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:mt-6 md:grid-cols-2">
            {/* Mobile-only Savings Card */}
            <article className="rounded-sm border border-taupe bg-cream p-6 md:hidden">
              <span className="inline-block rounded-xs bg-sand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bronze">
                {savings.shortCategory}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-espresso">
                {savings.name}
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-taupe/70 pt-4">
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                    SETORAN AWAL
                  </dt>
                  <dd className="mt-1 text-base font-bold text-espresso tabular-lining">
                    {savings.minDepositLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                    SUKU BUNGA
                  </dt>
                  <dd className="mt-1 text-base font-bold text-espresso tabular-lining">
                    {savings.interestLabel}
                  </dd>
                </div>
              </dl>
              <Link
                to={savings.path}
                className="mt-5 block w-full rounded-xs border border-taupe bg-tint py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-espresso hover:bg-sand/60"
              >
                Pelajari Selengkapnya
              </Link>
            </article>

            {/* Business Giro Card */}
            <article className="flex flex-col justify-between rounded-sm border border-taupe bg-cream p-6 md:bg-ivory md:p-8">
              <div>
                <span className="inline-block rounded-xs bg-sand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bronze md:bg-transparent md:p-0 md:normal-case md:tracking-normal">
                  <span className="md:hidden">{giro.shortCategory}</span>
                  <span className="hidden md:inline">{giro.category}</span>
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-espresso md:text-3xl">
                  {giro.name}
                </h3>
                <p className="mt-2 hidden text-xs leading-relaxed text-ink-muted md:block">
                  {giro.tagline}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-taupe/70 pt-4 md:grid-cols-3">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted md:normal-case md:tracking-normal">
                      Setoran awal
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-espresso tabular-lining md:text-xl">
                      {giro.minDepositLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted md:normal-case md:tracking-normal">
                      Suku bunga
                    </dt>
                    <dd className="mt-1 whitespace-nowrap font-serif text-base font-semibold text-espresso tabular-lining md:text-lg">
                      {giro.interestLabel}
                    </dd>
                  </div>
                  <div className="hidden md:block">
                    <dt className="text-[10px] text-ink-muted">Biaya admin</dt>
                    <dd className="mt-1 font-serif text-xl font-semibold text-espresso tabular-lining">
                      {giro.adminFeeLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-taupe/70 pt-4 md:flex-row md:items-center">
                <p className="hidden max-w-xs text-[11px] text-ink-muted md:block">
                  Untuk pemilik usaha kecil, wiraswasta, dan profesional bisnis.
                </p>
                <Link
                  to={giro.path}
                  className="shrink-0 rounded-xs border border-taupe bg-tint px-4 py-2.5 text-center text-xs font-semibold text-espresso transition-colors hover:bg-sand/60 md:border-espresso/40 md:bg-transparent"
                >
                  <span className="md:hidden">PELAJARI SELENGKAPNYA</span>
                  <span className="hidden md:inline">Lihat detail Giro</span>
                </Link>
              </div>
            </article>

            {/* Time Deposit Card */}
            <article className="flex flex-col justify-between rounded-sm border border-taupe bg-cream p-6 md:bg-ivory md:p-8">
              <div>
                <span className="inline-block rounded-xs bg-sand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bronze md:bg-transparent md:p-0 md:normal-case md:tracking-normal">
                  <span className="md:hidden">{deposito.shortCategory}</span>
                  <span className="hidden md:inline">{deposito.category}</span>
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-espresso md:text-3xl">
                  {deposito.name}
                </h3>
                <p className="mt-2 hidden text-xs leading-relaxed text-ink-muted md:block">
                  {deposito.tagline}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-taupe/70 pt-4 md:grid-cols-3">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted md:normal-case md:tracking-normal">
                      Min. penempatan
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-espresso tabular-lining md:text-xl">
                      {deposito.minDepositLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted md:normal-case md:tracking-normal">
                      Suku bunga
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-espresso tabular-lining md:text-xl">
                      Hingga 3,50%
                    </dd>
                  </div>
                  <div className="hidden md:block">
                    <dt className="text-[10px] text-ink-muted">Pilihan tenor</dt>
                    <dd className="mt-1 font-serif text-xl font-semibold text-espresso tabular-lining">
                      1–12 bulan
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-taupe/70 pt-4 md:flex-row md:items-center">
                <p className="hidden max-w-xs text-[11px] text-ink-muted md:block">
                  Untuk penempatan dana terencana dengan biaya admin Rp0.
                </p>
                <Link
                  to={deposito.path}
                  className="shrink-0 rounded-xs border border-taupe bg-tint px-4 py-2.5 text-center text-xs font-semibold text-espresso transition-colors hover:bg-sand/60 md:border-espresso/40 md:bg-transparent"
                >
                  <span className="md:hidden">PELAJARI SELENGKAPNYA</span>
                  <span className="hidden md:inline">Lihat detail Deposit</span>
                </Link>
              </div>
            </article>
          </div>

          <p className="mt-6 text-center font-serif text-xs italic text-ink-muted md:text-left">
            Angka suku bunga, biaya administrasi, dan setoran bersifat asumsi simulasi akademik.
          </p>
        </div>
      </section>

      {/* Interactive Calculator Section */}
      <SavingsProjectionCalculator />
    </div>
  )
}
