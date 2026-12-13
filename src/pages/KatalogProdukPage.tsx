import { ArrowDown, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { CreditCatalogSection } from '../components/products/CreditCatalogSection'
import { SavingsVariantsSection } from '../components/products/SavingsVariantsSection'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { useOnboarding } from '../context/useOnboarding'
import { HIMBARA_COMPARISON_ROWS, PRODUCT_LIST } from '../data/products'

type CatalogTab = 'simpanan' | 'kredit'

interface KatalogProdukPageProps {
  defaultTab?: CatalogTab
}

export function KatalogProdukPage({ defaultTab = 'simpanan' }: KatalogProdukPageProps) {
  const { openModal, openCreditModal } = useOnboarding()
  const [searchParams, setSearchParams] = useSearchParams()

  const paramTab = searchParams.get('tab')
  const activeTab: CatalogTab =
    paramTab === 'kredit'
      ? 'kredit'
      : paramTab === 'simpanan'
        ? 'simpanan'
        : defaultTab

  const handleSelectTab = (tab: CatalogTab) => {
    setSearchParams(tab === 'kredit' ? { tab: 'kredit' } : {}, { replace: true })
  }

  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Rounded Dark Hero */}
      <FramedHeroCard
        backgroundImage="/images/hero-teller.jpg"
        eyebrow={activeTab === 'kredit' ? 'PRODUK KREDIT' : 'PRODUK SIMPANAN'}
        title={
          activeTab === 'kredit'
            ? 'Kredit Konsumtif & Produktif'
            : 'Katalog Produk Simpanan'
        }
        description={
          activeTab === 'kredit'
            ? 'Delapan fasilitas kredit konsumtif dan produktif dengan suku bunga transparan, batas atas floating KPR, hingga pembiayaan berbasis QRIS dan Business Giro.'
            : 'Tiga produk simpanan untuk transaksi harian, arus kas bisnis, dan penempatan berjangka dengan suku bunga efektif dalam batas penjaminan LPS.'
        }
        rightNote={
          activeTab === 'kredit'
            ? 'SBDK Transparan · Terintegrasi Savings, Deposito & Business Giro'
            : 'Dijamin LPS hingga Rp2 Miliar · Pengajuan 100% digital'
        }
        actions={
          activeTab === 'kredit' ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openCreditModal('griya')}
                className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                Ajukan Kredit Sekarang
              </button>
              <a
                href="#kalkulator-kredit"
                className="inline-flex items-center justify-center rounded-[8px] border border-gold/40 bg-ivory/5 px-5 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
              >
                Kalkulator Cicilan
              </a>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openModal('savings')}
              className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              Buka Rekening Sekarang
            </button>
          )
        }
      />

      {/* 2. Unified Product Category Tab Switcher (Simpanan | Kredit) */}
      <div className="bg-ivory pt-8 md:pt-10">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Kategori Produk ZUVÉRA BANK"
            className="grid grid-cols-2 gap-2 rounded-[12px] border border-taupe bg-cream p-1.5 sm:inline-grid sm:w-auto sm:min-w-[440px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'simpanan'}
              onClick={() => handleSelectTab('simpanan')}
              className={`cursor-pointer rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                activeTab === 'simpanan'
                  ? 'bg-espresso text-ivory shadow-xs'
                  : 'text-ink-muted hover:bg-sand/55 hover:text-espresso'
              }`}
            >
              Simpanan (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kredit'}
              onClick={() => handleSelectTab('kredit')}
              className={`cursor-pointer rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                activeTab === 'kredit'
                  ? 'bg-espresso text-ivory shadow-xs'
                  : 'text-ink-muted hover:bg-sand/55 hover:text-espresso'
              }`}
            >
              Kredit Konsumtif &amp; Produktif (8)
            </button>
          </div>
        </div>
      </div>

      {/* 3. Active Catalog Tab Body */}
      {activeTab === 'kredit' ? (
        <div role="tabpanel" aria-label="Kredit Konsumtif dan Produktif">
          <CreditCatalogSection />
        </div>
      ) : (
        <div role="tabpanel" aria-label="Produk Simpanan" className="flex flex-col gap-2.5">
          {/* Light Perbandingan Langsung */}
          <section className="bg-ivory py-12 md:py-16">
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
                </div>
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span>Suku Bunga Efektif · Dijamin LPS</span>
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-3">
                {PRODUCT_LIST.map((prod) => {
                  const featured = Boolean(prod.featured)
                  return (
                    <article
                      key={prod.id}
                      className={`relative flex flex-col justify-between overflow-clip rounded-[16px] p-6 sm:p-7 ${
                        featured
                          ? 'border border-gold/45 bg-espresso text-ivory shadow-xl'
                          : 'border border-taupe bg-cream text-espresso'
                      }`}
                    >
                      <div className="relative z-10">
                        <p
                          className={`text-[12px] font-semibold uppercase tracking-[0.16em] ${
                            featured ? 'text-champagne' : 'text-bronze'
                          }`}
                        >
                          <span className="md:hidden">{prod.shortCategory}</span>
                          <span className="hidden md:inline">{prod.category}</span>
                        </p>

                        <h3
                          className={`mt-2.5 font-display text-2xl font-semibold ${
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
                            className="mt-3 inline-flex items-center gap-1 border-b border-gold/70 pb-0.5 text-[12px] font-medium text-champagne hover:text-ivory"
                          >
                            <span>4 varian tabungan aktif</span>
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
                            className={`text-[12px] font-semibold uppercase tracking-wider ${
                              featured ? 'text-champagne' : 'text-bronze'
                            }`}
                          >
                            {prod.id === 'deposito' ? 'Target nasabah' : 'Cocok untuk'}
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
                        className={`relative z-10 mt-6 block w-full rounded-[8px] py-3 text-center text-[12px] font-semibold uppercase tracking-widest transition-colors ${
                          featured
                            ? 'btn-gold-glow text-espresso'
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
            </div>
          </section>

          {/* Dark SavingsVariantsSection */}
          <div id="varian-tabungan">
            <SavingsVariantsSection />
          </div>

          {/* Benchmark Table: ZUVÉRA vs Rata-Rata Bank Himbara & Konvensional */}
          <section className="bg-ivory py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bronze">
                  BENCHMARK NILAI NASABAH
                </p>
                <KineticRevealText
                  as="h2"
                  surface="light"
                  segments={[
                    { text: 'ZUVÉRA vs Rata-Rata ' },
                    { text: 'Bank Himbara', accent: true },
                  ]}
                  className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Perbandingan langsung suku bunga, biaya bulanan, transfer antarbank, dan ketentuan
                  deposito terhadap rata-rata bank konvensional di Indonesia.
                </p>
              </div>

              <div className="mt-10 overflow-x-auto rounded-[16px] border border-taupe bg-cream shadow-sm">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-taupe bg-sand/55">
                      <th className="px-6 py-4 font-semibold text-espresso">Parameter Layanan</th>
                      <th className="px-6 py-4 font-medium text-ink-muted">
                        Rata-Rata Himbara &amp; Konvensional
                      </th>
                      <th className="px-6 py-4 font-semibold text-espresso">ZUVÉRA BANK</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-taupe/75">
                    {HIMBARA_COMPARISON_ROWS.map((row) => (
                      <tr key={row.metric} className={row.highlight ? 'bg-ivory/75' : ''}>
                        <td className="px-6 py-4 font-medium text-espresso">{row.metric}</td>
                        <td className="px-6 py-4 text-ink-muted tabular-lining">
                          {row.himbaraAvg}
                        </td>
                        <td className="px-6 py-4 font-semibold text-espresso tabular-lining">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-bronze"
                              strokeWidth={1.75}
                            />
                            <span>{row.zuveraValue}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Light Panduan Memilih Simpanan */}
          <section className="bg-ivory pb-20 pt-4">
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
                  Sesuaikan pilihan rekening dengan seberapa sering dana akan ditarik dan tujuan
                  penggunaannya.
                </p>
                <button
                  type="button"
                  onClick={() => openModal('savings')}
                  className="mt-6 cursor-pointer rounded-[8px] bg-umber px-6 py-3 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
                >
                  Buka Rekening Sekarang
                </button>
              </div>

              <div className="divide-y divide-taupe rounded-[16px] border border-taupe bg-cream px-6 py-2 md:col-span-7">
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                    Dana Harian &amp; Transaksi Rutin
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                    Gunakan ZUVÉRA Savings untuk rekening gaji, pembayaran QRIS, dan dana yang
                    sewaktu-waktu perlu ditarik tanpa terikat jangka waktu.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                    Kas Usaha &amp; Pembayaran Tim
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                    Pilih ZUVÉRA Business Giro saat transaksi usaha mulai rutin dan Anda perlu
                    memisahkan kas bisnis dari rekening pribadi dengan persetujuan berjenjang.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                    Dana Cadangan Berjangka
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                    Tempatkan dana yang tidak dipakai dalam 1 sampai 12 bulan ke ZUVÉRA Time Deposit
                    untuk mendapatkan bunga tetap lebih tinggi tanpa risiko potongan pokok jika
                    dicairkan lebih awal.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
