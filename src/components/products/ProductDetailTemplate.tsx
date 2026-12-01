import { ArrowLeft, Check, CheckCircle2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import type { ProductSpec } from '../../data/products'
import { KineticRevealText } from '../motion/KineticRevealText'
import { FramedHeroCard } from '../ui/FramedHeroCard'
import { ProductRateAndFeeSection } from './ProductRateAndFeeSection'

interface ProductDetailTemplateProps {
  product: ProductSpec
  heroCtaLabel: string
  heroSubnote: string
  beforeRateTable?: ReactNode
  afterRateTable?: ReactNode
}

export function ProductDetailTemplate({
  product,
  heroCtaLabel,
  heroSubnote,
  beforeRateTable,
  afterRateTable,
}: ProductDetailTemplateProps) {
  const { openModal } = useOnboarding()

  return (
    <div className="flex flex-col gap-2.5">
      <FramedHeroCard
        backgroundImage="/images/hero-teller.jpg"
        eyebrow={product.category}
        title={product.name}
        description={product.summary}
        breadcrumb={[
          { label: 'Produk Simpanan', to: '/produk' },
          { label: product.name },
        ]}
        rightNote={heroSubnote}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openModal(product.id)}
              className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              <span className="md:hidden">Buka Rekening</span>
              <span className="hidden md:inline">{heroCtaLabel}</span>
            </button>
            <a
              href="#tarif-bunga"
              className="inline-flex items-center justify-center rounded-[8px] border border-gold/40 bg-ivory/5 px-5 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
            >
              Lihat Tabel Bunga &amp; Tarif
            </a>
          </div>
        }
      />

      {/* Ringkasan Produk */}
      <section className="mx-auto w-full bg-sand/65 py-14 md:w-[97%] md:rounded-[24px] md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="text-center md:text-left">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Ringkasan ' },
                { text: 'Produk', accent: true },
              ]}
              className="font-display text-3xl font-semibold text-espresso md:text-4xl"
            />
          </div>

          {/* Mobile Stacked Key-Value Summary */}
          <div className="mt-6 rounded-[16px] border border-taupe bg-cream p-5 shadow-xs md:hidden">
            <dl className="divide-y divide-taupe/70 text-xs">
              {product.highlights.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {item.label}
                  </dt>
                  <dd className="text-right font-semibold text-espresso tabular-lining">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Desktop 5-Column Cards */}
          <div className="mt-8 hidden grid-cols-5 divide-x divide-taupe overflow-clip rounded-[16px] border border-taupe bg-cream md:grid">
            {product.highlights.map((item) => (
              <div key={item.label} className="p-6">
                <p className="text-[11px] text-ink-muted">{item.label}</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-espresso tabular-lining">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manfaat Produk & Target Nasabah */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Manfaat, Karakteristik (if Giro), Ketentuan Lain */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <KineticRevealText
                  as="h2"
                  surface="light"
                  segments={[
                    { text: 'Manfaat ' },
                    { text: 'Produk', accent: true },
                  ]}
                  className="font-display text-2xl font-semibold text-espresso md:text-3xl"
                />
                <ul className="mt-5 divide-y divide-taupe/80 border-t border-taupe/80">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 py-4 text-sm leading-relaxed text-espresso/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.75} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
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

            {/* Right Column: Target Nasabah & Persyaratan Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-[16px] border border-taupe bg-sand/70 p-7 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-espresso">
                  Target Nasabah &amp; Persyaratan
                </h2>

                <p className="mt-5 text-[11px] font-medium text-ink-muted">Cocok untuk</p>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso">
                  {product.targetAudienceDesc}
                </p>

                <div className="my-6 h-px bg-taupe" />

                <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                  Persyaratan pembukaan rekening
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
                    to="/produk"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze underline-offset-4 hover:text-espresso hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Bandingkan dengan produk simpanan lain</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {beforeRateTable}

      <ProductRateAndFeeSection product={product} />

      {afterRateTable}
    </div>
  )
}
