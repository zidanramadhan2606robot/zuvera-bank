import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { WarmAtmosphereBg } from '../components/motion/WarmAtmosphereBg'
import { SavingsVariantsSection } from '../components/products/SavingsVariantsSection'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { useSimulation } from '../context/SimulationContext'
import { PRODUCT_LIST } from '../data/products'

export function KatalogProdukPage() {
  const { openModal } = useSimulation()

  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Rounded Dark Hero */}
      <FramedHeroCard
        backgroundImage="/images/hero-teller.jpg"
        eyebrow="PRODUK SIMPANAN"
        title="Katalog Produk Simpanan"
        description="Pilih produk simpanan ZUVÉRA BANK yang paling selaras dengan kebutuhan harian, arus kas usaha, atau rencana penempatan dana jangka panjang Anda. Seluruh bunga, biaya administrasi, dan ketentuan disajikan terbuka."
        rightNote="3 Produk Utama · Informasi Transparan"
        actions={
          <button
            type="button"
            onClick={() => openModal('savings')}
            className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[14px] px-6 py-3 text-xs font-semibold tracking-wide"
          >
            Simulasi Buka Rekening
          </button>
        }
      />

      {/* 2. Light Perbandingan Langsung */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Perbandingan ' },
                  { text: 'Langsung', accent: true },
                ]}
                className="font-display text-3xl font-semibold text-espresso md:text-4xl"
              />
              <p className="mt-2 max-w-xl text-sm text-ink-muted">
                Bandingkan setoran awal, saldo minimum, biaya administrasi, dan suku bunga indikatif
                dari ketiga rekening simpanan ZUVÉRA BANK.
              </p>
            </div>
            <span className="self-start rounded-full border border-taupe bg-tint px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-bronze md:self-auto">
              SIMULASI AKADEMIK
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-3">
            {PRODUCT_LIST.map((prod) => {
              const featured = Boolean(prod.featured)
              return (
                <article
                  key={prod.id}
                  className={`relative flex flex-col justify-between overflow-clip rounded-[24px] p-6 sm:p-7 ${
                    featured
                      ? 'border border-gold/50 bg-espresso text-ivory shadow-xl'
                      : 'border border-taupe bg-cream text-espresso'
                  }`}
                >
                  {featured && <WarmAtmosphereBg variant="pill" />}

                  <div className="relative z-10">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        featured
                          ? 'border border-gold/40 bg-umber/80 text-champagne'
                          : 'border border-taupe bg-tint text-bronze'
                      }`}
                    >
                      <span className="md:hidden">{prod.shortCategory}</span>
                      <span className="hidden md:inline">{prod.category}</span>
                    </span>

                    <h3
                      className={`mt-3 font-display text-2xl font-semibold ${
                        featured ? 'text-ivory' : 'text-espresso'
                      }`}
                    >
                      {prod.name}
                    </h3>

                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        featured ? 'text-ink-dark-muted' : 'text-ink-muted'
                      }`}
                    >
                      {prod.tagline}
                    </p>

                    {prod.id === 'savings' && (
                      <a
                        href="#varian-tabungan"
                        className="mt-3 inline-flex items-center gap-1 border-b border-gold/70 pb-0.5 text-[11px] font-medium text-champagne hover:text-ivory"
                      >
                        <span>4 varian tabungan</span>
                        <ArrowDown className="h-3 w-3" strokeWidth={2} />
                      </a>
                    )}

                    <dl
                      className={`mt-6 divide-y border-t text-xs ${
                        featured
                          ? 'divide-dark-border border-dark-border'
                          : 'divide-taupe/70 border-taupe/70'
                      }`}
                    >
                      <div className="flex items-center justify-between py-3">
                        <dt className={featured ? 'text-ink-dark-muted' : 'text-ink-muted'}>
                          {prod.id === 'deposito' ? 'Min. penempatan' : 'Setoran awal'}
                        </dt>
                        <dd
                          className={`font-semibold tabular-lining ${
                            featured ? 'text-ivory' : 'text-espresso'
                          }`}
                        >
                          {prod.minDepositLabel}
                        </dd>
                      </div>

                      {prod.id === 'deposito' ? (
                        <div className="flex items-center justify-between py-3">
                          <dt className="text-ink-muted">Pilihan tenor</dt>
                          <dd className="font-semibold text-espresso tabular-lining">
                            {prod.tenorLabel}
                          </dd>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between py-3">
                          <dt className={featured ? 'text-ink-dark-muted' : 'text-ink-muted'}>
                            Saldo minimum
                          </dt>
                          <dd
                            className={`font-semibold tabular-lining ${
                              featured ? 'text-ivory' : 'text-espresso'
                            }`}
                          >
                            {prod.minBalanceLabel}
                          </dd>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-4 py-3">
                        <dt className={featured ? 'text-ink-dark-muted' : 'text-ink-muted'}>
                          Biaya administrasi
                        </dt>
                        <dd
                          className={`text-right font-semibold tabular-lining ${
                            featured ? 'text-ivory' : 'text-espresso'
                          }`}
                        >
                          {prod.adminFeeNote ?? prod.adminFeeLabel}
                        </dd>
                      </div>

                      <div className="flex items-center justify-between py-3">
                        <dt className={featured ? 'text-ink-dark-muted' : 'text-ink-muted'}>
                          Suku bunga
                        </dt>
                        <dd
                          className={`font-semibold tabular-lining ${
                            featured ? 'text-champagne' : 'text-espresso'
                          }`}
                        >
                          {prod.interestLabel}
                        </dd>
                      </div>
                    </dl>

                    <div
                      className={`mt-4 border-t pt-4 ${
                        featured ? 'border-dark-border' : 'border-taupe/70'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-wider ${
                          featured ? 'text-champagne' : 'text-bronze'
                        }`}
                      >
                        {prod.id === 'deposito' ? 'TARGET NASABAH' : 'Cocok untuk'}
                      </p>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          featured ? 'text-ink-dark-muted' : 'text-ink-muted'
                        }`}
                      >
                        {prod.targetShort}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={prod.path}
                    className={`relative z-10 mt-6 block w-full rounded-[14px] py-3 text-center text-[11px] font-semibold uppercase tracking-widest transition-colors ${
                      featured
                        ? 'btn-gold-glow'
                        : 'bg-umber text-ivory hover:bg-espresso'
                    }`}
                  >
                    <span className="md:hidden">LIHAT DETAIL</span>
                    <span className="hidden md:inline">
                      {prod.id === 'savings'
                        ? 'LIHAT DETAIL SAVINGS'
                        : prod.id === 'giro'
                          ? 'LIHAT DETAIL GIRO'
                          : 'LIHAT DETAIL DEPOSIT'}
                    </span>
                  </Link>
                </article>
              )
            })}
          </div>

          <p className="mt-6 text-center font-display text-xs italic text-ink-muted">
            Angka suku bunga, biaya administrasi, dan setoran bersifat asumsi simulasi akademik.
          </p>
        </div>
      </section>

      {/* 3. Dark SavingsVariantsSection */}
      <div id="varian-tabungan">
        <SavingsVariantsSection />
      </div>

      {/* 4. Light Panduan Memilih Simpanan */}
      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-12 md:px-6 lg:px-8">
          <div className="md:col-span-5">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Panduan Memilih ' },
                { text: 'Simpanan', accent: true },
              ]}
              className="font-display text-3xl font-semibold text-espresso md:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Tiga pendekatan sederhana untuk menyesuaikan produk simpanan dengan pola likuiditas
              dan target keuangan Anda.
            </p>
            <button
              type="button"
              onClick={() => openModal('savings')}
              className="mt-6 cursor-pointer rounded-[14px] bg-umber px-6 py-3 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
            >
              Buka Simulasi Rekening
            </button>
          </div>

          <div className="divide-y divide-taupe rounded-[24px] border border-taupe bg-cream px-6 py-2 md:col-span-7">
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Kebutuhan Harian &amp; Fleksibel
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Gunakan ZUVÉRA Savings bila Anda mengutamakan akses penarikan kapan saja dengan
                setoran awal ringan Rp100.000 dan perhitungan bunga dari saldo harian.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Arus Kas &amp; Transaksi Usaha
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Pilih ZUVÉRA Business Giro untuk memisahkan pencatatan transaksi bisnis dengan
                kapasitas saldo minimum Rp500.000 yang tertata rapi.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Optimalisasi Imbal Hasil
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Tempatkan dana cadangan pada ZUVÉRA Time Deposit dengan tenor 1, 3, 6, atau 12 bulan
                untuk imbal hasil hingga 3,50% per tahun dan biaya admin Rp0.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
