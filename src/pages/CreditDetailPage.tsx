import { ArrowLeft, ArrowRight, Check, CheckCircle2, Info, Link2 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { CreditInstallmentCalculator } from '../components/calculators/CreditInstallmentCalculator'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { useOnboarding } from '../context/useOnboarding'
import {
  CREDIT_PRODUCTS,
  KONSUMTIF_CREDITS,
  PRODUKTIF_CREDITS,
  type CreditProductId,
} from '../data/credits'

export function CreditDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { openCreditModal } = useOnboarding()

  const product = slug && slug in CREDIT_PRODUCTS ? CREDIT_PRODUCTS[slug as CreditProductId] : null

  if (!product) {
    return <Navigate to="/produk?tab=kredit" replace />
  }

  const siblingCredits = (
    product.category === 'konsumtif' ? KONSUMTIF_CREDITS : PRODUKTIF_CREDITS
  ).filter((item) => item.id !== product.id)

  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Hero */}
      <FramedHeroCard
        backgroundImage="/images/hero-teller.jpg"
        eyebrow={product.categoryLabel}
        title={product.name}
        description={product.summary}
        breadcrumb={[
          { label: 'Produk', to: '/produk?tab=kredit' },
          {
            label: product.category === 'konsumtif' ? 'Kredit Konsumtif' : 'Kredit Produktif',
            to: `/produk?tab=kredit#${product.category}`,
          },
          { label: product.name },
        ]}
        rightNote={`${product.plafonLabel} · Diawasi OJK & SLIK Transparan`}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openCreditModal(product.id)}
              className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              <span className="md:hidden">Ajukan Kredit</span>
              <span className="hidden md:inline">Ajukan {product.name}</span>
            </button>
            <a
              href="#kalkulator-kredit"
              className="inline-flex items-center justify-center rounded-[8px] border border-gold/40 bg-ivory/5 px-5 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
            >
              Hitung Cicilan &amp; Tarif
            </a>
          </div>
        }
      />

      {/* 2. Ringkasan Fasilitas */}
      <section className="mx-auto w-full bg-sand/65 py-14 md:w-[97%] md:rounded-[24px] md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="text-center md:text-left">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Ringkasan ' },
                { text: 'Fasilitas', accent: true },
              ]}
              className="font-display text-3xl font-semibold text-espresso md:text-4xl"
            />
          </div>

          {/* Mobile Stacked Key-Value Summary */}
          <div className="mt-6 rounded-[16px] border border-taupe bg-cream p-5 shadow-xs md:hidden">
            <dl className="divide-y divide-taupe/70 text-xs">
              {product.highlights.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[12px] font-semibold uppercase tracking-wider text-bronze">
                    {item.label}
                  </dt>
                  <dd className="text-right font-semibold text-espresso tabular-lining">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Desktop 5-Column Hairline Card */}
          <div className="mt-8 hidden grid-cols-5 divide-x divide-taupe overflow-clip rounded-[16px] border border-taupe bg-cream md:grid">
            {product.highlights.map((item) => (
              <div key={item.label} className="p-6">
                <p className="text-[12px] text-ink-muted">{item.label}</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-espresso tabular-lining">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Manfaat, Sinergi Ekosistem & Persyaratan */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Manfaat + Sinergi Simpanan + Ketentuan */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <KineticRevealText
                  as="h2"
                  surface="light"
                  segments={[
                    { text: 'Keunggulan ' },
                    { text: 'Fasilitas', accent: true },
                  ]}
                  className="font-display text-2xl font-semibold text-espresso md:text-3xl"
                />
                <ul className="mt-5 divide-y divide-taupe/80 border-t border-taupe/80">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 py-4 text-sm leading-relaxed text-espresso/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                        strokeWidth={1.75}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ecosystem Synergy Callout */}
              <div className="rounded-[12px] border border-gold/45 bg-sand/70 p-6">
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  <Link2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Sinergi Ekosistem ZUVÉRA</span>
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-espresso">
                  Terhubung dengan {product.ecosystemLink.productName}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {product.ecosystemLink.benefit}
                </p>
                <Link
                  to={product.ecosystemLink.path}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-bronze underline-offset-4 hover:text-espresso hover:underline"
                >
                  <span>Lihat detail {product.ecosystemLink.productName}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-espresso">
                  Ketentuan Lain
                </h3>
                <div className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
                  {product.otherTerms.map((term) => (
                    <p key={term}>{term}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Target Nasabah & Persyaratan */}
            <aside className="lg:col-span-5">
              <div className="rounded-[16px] border border-taupe bg-sand/70 p-7 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-espresso">
                  Target Debitur &amp; Persyaratan
                </h2>

                <p className="mt-5 text-[12px] font-medium text-ink-muted">Cocok untuk</p>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso">
                  {product.targetAudienceDesc}
                </p>

                <div className="my-6 h-px bg-taupe" />

                <p className="text-[12px] font-semibold uppercase tracking-wider text-bronze">
                  Dokumen &amp; persyaratan pengajuan
                </p>
                <ul className="mt-4 space-y-3">
                  {product.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3 text-sm text-espresso">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={2} />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-taupe pt-5">
                  <Link
                    to="/produk?tab=kredit"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze underline-offset-4 hover:text-espresso hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Bandingkan seluruh produk kredit</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Locked Interactive Credit Calculator */}
      <CreditInstallmentCalculator key={product.id} lockedProductId={product.id} />

      {/* 5. Tabel Suku Bunga & Struktur Biaya */}
      <section id="tarif-bunga" className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-bronze">
                STRUKTUR SUKU BUNGA &amp; BIAYA
              </p>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Tarif Kredit ' },
                  { text: 'Transparan', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
              />
            </div>
            <button
              type="button"
              onClick={() => openCreditModal(product.id)}
              className="btn-gold-glow inline-flex w-fit cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              Ajukan {product.name}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Rate Tiers Table */}
            <div className="overflow-hidden rounded-[16px] border border-taupe bg-cream lg:col-span-7">
              <div className="border-b border-taupe bg-sand/55 px-6 py-4">
                <h3 className="font-display text-lg font-semibold text-espresso">
                  Skema Suku Bunga {product.name}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">{product.rateSubnote}</p>
              </div>
              <div className="divide-y divide-taupe/75">
                {product.rateTiers.map((tier) => (
                  <div
                    key={tier.tier}
                    className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-espresso">{tier.tier}</p>
                      {tier.note && <p className="mt-0.5 text-xs text-ink-muted">{tier.note}</p>}
                    </div>
                    <p className="shrink-0 font-display text-xl font-semibold text-bronze tabular-lining">
                      {tier.rate}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee Schedule Table */}
            <div className="overflow-hidden rounded-[16px] border border-taupe bg-cream lg:col-span-5">
              <div className="border-b border-taupe bg-sand/55 px-6 py-4">
                <h3 className="font-display text-lg font-semibold text-espresso">
                  Provisi &amp; Biaya Layanan
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Ditampilkan terbuka sebelum penandatanganan akad
                </p>
              </div>
              <dl className="divide-y divide-taupe/75 text-xs">
                {product.feeSchedule.map((row) => (
                  <div key={row.item} className="flex items-start justify-between gap-4 px-6 py-3.5">
                    <dt className="text-ink-muted">{row.item}</dt>
                    <dd className="text-right font-semibold text-espresso tabular-lining">
                      {row.fee}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex items-start gap-2 border-t border-taupe bg-ivory/75 px-6 py-3.5 text-[12px] text-ink-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" strokeWidth={1.75} />
                <span>
                  Agunan utama: <strong className="text-espresso">{product.collateralLabel}</strong>.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sibling Credits Strip */}
      <section className="bg-ivory pb-20 pt-2">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="border-t border-taupe pt-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-bronze">
              {product.category === 'konsumtif'
                ? 'KREDIT KONSUMTIF LAINNYA'
                : 'KREDIT PRODUKTIF LAINNYA'}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {siblingCredits.map((sibling) => (
                <Link
                  key={sibling.id}
                  to={sibling.path}
                  className="group flex flex-col justify-between rounded-[16px] border border-taupe bg-cream p-6 transition-colors hover:border-espresso/45"
                >
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      {sibling.shortCategory}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-espresso">
                      {sibling.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {sibling.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-taupe/70 pt-3.5 text-xs font-semibold">
                    <span className="text-bronze tabular-lining">{sibling.rateLabel}</span>
                    <span className="inline-flex items-center gap-1 text-espresso">
                      <span>Detail</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
