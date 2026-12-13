import { ArrowRight, CheckCircle2, Landmark, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import {
  CREDIT_HIMBARA_COMPARISON_ROWS,
  KONSUMTIF_CREDITS,
  PRODUKTIF_CREDITS,
  SBDK_PERIOD_LABEL,
  SBDK_ROWS,
  type CreditProductSpec,
} from '../../data/credits'
import { CreditInstallmentCalculator } from '../calculators/CreditInstallmentCalculator'
import { KineticRevealText } from '../motion/KineticRevealText'

interface CreditCardProps {
  credit: CreditProductSpec
  surface: 'light' | 'dark'
}

function CreditCard({ credit, surface }: CreditCardProps) {
  const { openCreditModal } = useOnboarding()
  const isFeaturedOnLight = surface === 'light' && Boolean(credit.featured)
  const isDarkCard = surface === 'dark' || isFeaturedOnLight

  const cardSurfaceClass =
    surface === 'dark'
      ? credit.featured
        ? 'border border-gold/55 bg-espresso/95 text-ivory shadow-xl'
        : 'border border-dark-border bg-cocoa-light/70 text-ivory'
      : isFeaturedOnLight
        ? 'border border-gold/45 bg-espresso text-ivory shadow-xl'
        : 'border border-taupe bg-cream text-espresso'

  return (
    <article
      className={`relative flex flex-col justify-between overflow-clip rounded-[16px] p-6 sm:p-7 ${cardSurfaceClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <p
            className={`text-[12px] font-semibold uppercase tracking-[0.16em] ${
              isDarkCard ? 'text-champagne' : 'text-bronze'
            }`}
          >
            {credit.shortCategory}
          </p>
          <span
            className={`text-[12px] font-medium ${
              isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'
            }`}
          >
            {credit.ecosystemLink.productName}
          </span>
        </div>

        <h3
          className={`mt-2.5 font-display text-2xl font-semibold ${
            isDarkCard ? 'text-ivory' : 'text-espresso'
          }`}
        >
          {credit.name}
        </h3>

        <p
          className={`mt-2 text-xs leading-relaxed sm:text-sm ${
            isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'
          }`}
        >
          {credit.tagline}
        </p>

        <dl
          className={`mt-5 divide-y border-t text-xs ${
            isDarkCard ? 'divide-dark-border border-dark-border' : 'divide-taupe/70 border-taupe/70'
          }`}
        >
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className={isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'}>Plafon</dt>
            <dd
              className={`text-right font-semibold tabular-lining ${
                isDarkCard ? 'text-ivory' : 'text-espresso'
              }`}
            >
              {credit.plafonLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className={isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'}>Suku bunga</dt>
            <dd
              className={`text-right font-semibold tabular-lining ${
                isDarkCard ? 'text-champagne' : 'text-espresso'
              }`}
            >
              {credit.rateLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className={isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'}>Jangka waktu</dt>
            <dd
              className={`text-right font-semibold tabular-lining ${
                isDarkCard ? 'text-ivory' : 'text-espresso'
              }`}
            >
              {credit.tenorLabel}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4 py-3">
            <dt className={isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'}>Agunan</dt>
            <dd
              className={`text-right font-semibold ${isDarkCard ? 'text-ivory' : 'text-espresso'}`}
            >
              {credit.collateralLabel}
            </dd>
          </div>
        </dl>

        <div
          className={`mt-4 border-t pt-4 ${isDarkCard ? 'border-dark-border' : 'border-taupe/70'}`}
        >
          <p
            className={`text-[12px] font-semibold uppercase tracking-wider ${
              isDarkCard ? 'text-champagne' : 'text-bronze'
            }`}
          >
            Target nasabah
          </p>
          <p
            className={`mt-1 text-xs leading-relaxed ${
              isDarkCard ? 'text-ink-dark-muted' : 'text-ink-muted'
            }`}
          >
            {credit.targetShort}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <Link
          to={credit.path}
          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] px-4 py-3 text-xs font-semibold tracking-wide transition-colors ${
            isDarkCard
              ? 'border border-gold/40 bg-espresso/60 text-ivory hover:border-champagne hover:text-champagne'
              : 'border border-espresso/25 bg-ivory text-espresso hover:border-espresso hover:bg-sand/50'
          }`}
        >
          <span>Lihat Detail</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
        <button
          type="button"
          onClick={() => openCreditModal(credit.id)}
          className={`cursor-pointer rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide transition-colors ${
            credit.featured
              ? 'btn-gold-glow text-espresso'
              : isDarkCard
                ? 'bg-champagne text-espresso hover:bg-gold'
                : 'bg-umber text-ivory hover:bg-espresso'
          }`}
        >
          Ajukan
        </button>
      </div>
    </article>
  )
}

export function CreditCatalogSection() {
  const { openCreditModal } = useOnboarding()

  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Kredit Konsumtif (Light 2x2 Grid) */}
      <section id="konsumtif" className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bronze">
                01 · KREDIT KONSUMTIF (INDIVIDU &amp; KELUARGA)
              </p>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Pembiayaan Personal & ' },
                  { text: 'Keluarga', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
              />
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
                Empat fasilitas kredit konsumtif untuk hunian, dana cepat tanpa agunan, likuiditas
                berjaminan e-Bilyet deposito, hingga biaya pendidikan — seluruhnya terhubung dengan
                rekening ZUVÉRA Savings, Tunas, Prestise, dan Time Deposit.
              </p>
            </div>
            <p className="inline-flex shrink-0 items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-bronze">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>Bunga Transparan · SLIK OJK</span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-2">
            {KONSUMTIF_CREDITS.map((credit) => (
              <CreditCard key={credit.id} credit={credit} surface="light" />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Kredit Produktif (Dark 2x2 Grid) */}
      <section id="produktif" className="section-shell-dark py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-champagne">
                02 · KREDIT PRODUKTIF (UMKM, CV &amp; PT)
              </p>
              <KineticRevealText
                as="h2"
                surface="dark"
                segments={[
                  { text: 'Pembiayaan Usaha & ' },
                  { text: 'Ekspansi Bisnis', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-ivory md:text-4xl"
              />
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-dark-muted">
                Empat fasilitas kredit produktif yang membaca arus kas riil dari QRIS Bisnis dan
                ZUVÉRA Business Giro untuk mendorong perputaran modal kerja, ekspansi aset, dan
                pencairan tagihan B2B.
              </p>
            </div>
            <p className="inline-flex shrink-0 items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
              <Landmark className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              <span>Terintegrasi Business Giro</span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-2">
            {PRODUKTIF_CREDITS.map((credit) => (
              <CreditCard key={credit.id} credit={credit} surface="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Credit Calculator */}
      <CreditInstallmentCalculator />

      {/* 4. Publikasi SBDK OJK & Benchmark Kredit vs Bank Himbara */}
      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-16 px-4 md:px-6 lg:px-8">
          {/* SBDK OJK Table */}
          <div>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bronze">
                  TRANSPARANSI POJK · PRIME LENDING RATE
                </p>
                <KineticRevealText
                  as="h2"
                  surface="light"
                  segments={[
                    { text: 'Suku Bunga Dasar Kredit ' },
                    { text: '(SBDK)', accent: true },
                  ]}
                  className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
                />
              </div>
              <p className="text-xs font-medium text-ink-muted">{SBDK_PERIOD_LABEL}</p>
            </div>

            <div className="mt-7 overflow-x-auto rounded-[16px] border border-taupe bg-cream shadow-xs">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-taupe bg-sand/55">
                    <th className="px-6 py-4 font-semibold text-espresso">Segmen Bisnis Kredit</th>
                    <th className="px-6 py-4 font-semibold text-espresso">SBDK (% p.a.)</th>
                    <th className="px-6 py-4 font-medium text-ink-muted">Acuan Produk ZUVÉRA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-taupe/75">
                  {SBDK_ROWS.map((row) => (
                    <tr key={row.segment}>
                      <td className="px-6 py-3.5 font-medium text-espresso">{row.segment}</td>
                      <td className="px-6 py-3.5 font-display text-base font-semibold text-bronze tabular-lining">
                        {row.sbdkRate}
                      </td>
                      <td className="px-6 py-3.5 text-ink-muted">{row.referenceProducts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              SBDK digunakan sebagai dasar penetapan suku bunga kredit yang dikenakan kepada
              nasabah dan belum memperhitungkan komponen estimasi premi risiko yang bergantung pada
              penilaian kelayakan masing-masing debitur.
            </p>
          </div>

          {/* Benchmark Table vs Bank Himbara */}
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bronze">
                BENCHMARK PEMBIAYAAN
              </p>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Kredit ZUVÉRA vs Rata-Rata ' },
                  { text: 'Bank Himbara', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
              />
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Perbandingan struktur bunga floating, penalti pelunasan dini, agunan kas, dan biaya
                limit kerja terhadap praktik rata-rata bank konvensional di Indonesia.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-[16px] border border-taupe bg-cream shadow-xs">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-taupe bg-sand/55">
                    <th className="px-6 py-4 font-semibold text-espresso">Parameter Kredit</th>
                    <th className="px-6 py-4 font-medium text-ink-muted">
                      Rata-Rata Himbara &amp; Konvensional
                    </th>
                    <th className="px-6 py-4 font-semibold text-espresso">ZUVÉRA BANK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-taupe/75">
                  {CREDIT_HIMBARA_COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric} className={row.highlight ? 'bg-ivory/75' : ''}>
                      <td className="px-6 py-4 font-medium text-espresso">{row.metric}</td>
                      <td className="px-6 py-4 text-ink-muted tabular-lining">{row.himbaraAvg}</td>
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
        </div>
      </section>

      {/* 5. Panduan Memilih Fasilitas Kredit */}
      <section className="bg-ivory pb-20 pt-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-12 md:px-6 lg:px-8">
          <div className="md:col-span-5">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Panduan Memilih ' },
                { text: 'Fasilitas Kredit', accent: true },
              ]}
              className="font-display text-3xl font-semibold text-espresso md:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Cocokkan jenis fasilitas dengan sumber pengembalian dana agar biaya bunga tetap
              efisien dan arus kas pribadi maupun bisnis tetap sehat.
            </p>
            <button
              type="button"
              onClick={() => openCreditModal('griya')}
              className="mt-6 cursor-pointer rounded-[8px] bg-umber px-6 py-3 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
            >
              Ajukan Kredit Sekarang
            </button>
          </div>

          <div className="divide-y divide-taupe rounded-[16px] border border-taupe bg-cream px-6 py-2 md:col-span-7">
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Hunian &amp; Pendidikan Terencana
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Pilih ZUVÉRA Griya untuk pembelian atau take-over rumah dengan batas atas bunga
                floating 9,50%, atau ZUVÉRA Cendekia untuk biaya UKT/pascasarjana dengan opsi grace
                period pokok selama masa studi.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Dana Cepat &amp; Likuiditas Deposito
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Bila sudah memiliki ZUVÉRA Time Deposit, manfaatkan ZUVÉRA Cashline (net spread
                hanya 1,50%) agar pokok deposito tetap berbunga. Untuk kebutuhan tanpa agunan,
                gunakan ZUVÉRA Flexi dengan Rp0 penalti pelunasan dini.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <h3 className="font-display text-base font-semibold text-espresso sm:col-span-5">
                Perputaran Modal &amp; Ekspansi Bisnis
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7">
                Gunakan ZUVÉRA Usaha bagi merchant QRIS UMKM, ZUVÉRA Modal Kerja untuk plafon
                overdraft harian di Business Giro, ZUVÉRA Invoice Financing untuk mencairkan piutang
                B2B, dan ZUVÉRA Investasi untuk pembelian aset jangka panjang.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
