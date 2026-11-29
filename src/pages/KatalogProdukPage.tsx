import { Link } from 'react-router-dom'
import { SavingsVariantsSection } from '../components/products/SavingsVariantsSection'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { useSimulation } from '../context/SimulationContext'
import { PRODUCT_LIST } from '../data/products'

export function KatalogProdukPage() {
  const { openModal } = useSimulation()

  return (
    <div>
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
            className="hidden cursor-pointer rounded-xs bg-ivory px-6 py-3 text-xs font-semibold text-espresso transition-colors hover:bg-sand md:inline-block"
          >
            Simulasi Buka Rekening
          </button>
        }
      />

      {/* Perbandingan Langsung */}
      <section className="bg-sand/85 py-14 md:bg-ivory md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="hidden items-end justify-between gap-6 md:flex">
            <div>
              <h2 className="font-serif text-4xl font-semibold text-espresso">
                Perbandingan Langsung
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted">
                Bandingkan setoran awal, saldo minimum, biaya administrasi, dan suku bunga indikatif
                dari ketiga rekening simpanan ZUVÉRA BANK.
              </p>
            </div>
            <span className="rounded-xs border border-taupe bg-tint px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-bronze">
              SIMULASI AKADEMIK
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-3">
            {PRODUCT_LIST.map((prod) => {
              const featured = Boolean(prod.featured)
              return (
                <article
                  key={prod.id}
                  className={`flex flex-col justify-between rounded-sm p-6 sm:p-7 ${
                    featured
                      ? 'border border-taupe bg-cream md:border-none md:bg-umber md:text-ivory md:shadow-xl'
                      : 'border border-taupe bg-cream md:bg-white'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-xs px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        featured
                          ? 'border border-taupe bg-tint text-bronze md:border-none md:bg-transparent md:p-0 md:text-champagne'
                          : 'border border-taupe bg-tint text-bronze md:border-none md:bg-transparent md:p-0'
                      }`}
                    >
                      <span className="md:hidden">{prod.shortCategory}</span>
                      <span className="hidden md:inline">{prod.category}</span>
                    </span>

                    <h3
                      className={`mt-2.5 font-serif text-2xl font-semibold ${
                        featured ? 'text-espresso md:text-ivory' : 'text-espresso'
                      }`}
                    >
                      {prod.name}
                    </h3>

                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'
                      }`}
                    >
                      {prod.tagline}
                    </p>

                    {prod.id === 'savings' && (
                      <a
                        href="#varian-tabungan"
                        className="mt-3 hidden border-b border-gold/70 pb-0.5 text-[11px] font-medium text-champagne hover:text-ivory md:inline-block"
                      >
                        4 varian tabungan ↓
                      </a>
                    )}

                    <dl
                      className={`mt-6 divide-y border-t text-xs ${
                        featured
                          ? 'divide-taupe/70 border-taupe/70 md:divide-dark-border md:border-dark-border'
                          : 'divide-taupe/70 border-taupe/70'
                      }`}
                    >
                      <div className="flex items-center justify-between py-3">
                        <dt className={featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'}>
                          {prod.id === 'deposito' ? 'Min. penempatan' : 'Setoran awal'}
                        </dt>
                        <dd
                          className={`font-semibold tabular-lining ${
                            featured ? 'text-espresso md:text-ivory' : 'text-espresso'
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
                          <dt className={featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'}>
                            Saldo minimum
                          </dt>
                          <dd
                            className={`font-semibold tabular-lining ${
                              featured ? 'text-espresso md:text-ivory' : 'text-espresso'
                            }`}
                          >
                            {prod.minBalanceLabel}
                          </dd>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-4 py-3">
                        <dt className={featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'}>
                          Biaya administrasi
                        </dt>
                        <dd
                          className={`text-right font-semibold tabular-lining ${
                            featured ? 'text-espresso md:text-ivory' : 'text-espresso'
                          }`}
                        >
                          {prod.adminFeeNote ?? prod.adminFeeLabel}
                        </dd>
                      </div>

                      <div className="flex items-center justify-between py-3">
                        <dt className={featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'}>
                          Suku bunga
                        </dt>
                        <dd
                          className={`font-semibold tabular-lining ${
                            featured ? 'text-espresso md:text-ivory' : 'text-espresso'
                          }`}
                        >
                          {prod.interestLabel}
                        </dd>
                      </div>
                    </dl>

                    <div
                      className={`mt-4 border-t pt-4 ${
                        featured ? 'border-taupe/70 md:border-dark-border' : 'border-taupe/70'
                      }`}
                    >
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-wider ${
                          featured ? 'text-bronze md:text-champagne' : 'text-bronze'
                        }`}
                      >
                        {prod.id === 'deposito' ? 'TARGET NASABAH' : 'Cocok untuk'}
                      </p>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          featured ? 'text-ink-muted md:text-ink-dark-muted' : 'text-ink-muted'
                        }`}
                      >
                        {prod.targetShort}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={prod.path}
                    className={`mt-6 block w-full rounded-xs py-3 text-center text-[11px] font-semibold uppercase tracking-widest transition-colors ${
                      featured
                        ? 'bg-umber text-ivory hover:bg-espresso md:bg-ivory md:text-espresso md:hover:bg-champagne'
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

          <p className="mt-6 text-center font-serif text-xs italic text-ink-muted">
            Angka suku bunga, biaya administrasi, dan setoran bersifat asumsi simulasi akademik.
          </p>
        </div>
      </section>

      {/* Satu Rumpun, Beberapa Pilihan */}
      <div id="varian-tabungan">
        <SavingsVariantsSection />
      </div>

      {/* Panduan Memilih Simpanan */}
      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-12 md:px-6 lg:px-8">
          <div className="md:col-span-5">
            <h2 className="font-serif text-3xl font-semibold text-espresso md:text-4xl">
              Panduan Memilih Simpanan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Tiga pendekatan sederhana untuk menyesuaikan produk simpanan dengan pola likuiditas
              dan target keuangan Anda.
            </p>
            <button
              type="button"
              onClick={() => openModal('savings')}
              className="mt-6 cursor-pointer rounded-xs bg-umber px-6 py-3 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
            >
              Buka Simulasi Rekening
            </button>
          </div>

          <div className="divide-y divide-taupe border-t border-taupe md:col-span-7">
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-serif text-base font-semibold text-espresso sm:col-span-5">
                Kebutuhan Harian &amp; Fleksibel
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Gunakan ZUVÉRA Savings bila Anda mengutamakan akses penarikan kapan saja dengan
                setoran awal ringan Rp100.000 dan perhitungan bunga dari saldo harian.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-serif text-base font-semibold text-espresso sm:col-span-5">
                Arus Kas &amp; Transaksi Usaha
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Pilih ZUVÉRA Business Giro untuk memisahkan pencatatan transaksi bisnis dengan
                kapasitas saldo minimum Rp500.000 yang tertata rapi.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-serif text-base font-semibold text-espresso sm:col-span-5">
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
