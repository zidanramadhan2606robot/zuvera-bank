import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { ProductSpec } from '../../data/products'
import { FramedHeroCard } from '../ui/FramedHeroCard'
import { AccountSimulationSection } from './AccountSimulationSection'

interface ProductDetailTemplateProps {
  product: ProductSpec
  heroCtaLabel: string
  heroSubnote: string
  beforeSimulation?: ReactNode
  afterSimulation?: ReactNode
}

export function ProductDetailTemplate({
  product,
  heroCtaLabel,
  heroSubnote,
  beforeSimulation,
  afterSimulation,
}: ProductDetailTemplateProps) {
  return (
    <div>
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
          <a
            href="#simulasi"
            className="rounded-xs bg-umber px-6 py-3 text-center text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-espresso md:bg-ivory md:text-espresso md:hover:bg-champagne"
          >
            <span className="md:hidden">Buka Rekening</span>
            <span className="hidden md:inline">{heroCtaLabel}</span>
          </a>
        }
      />

      {/* Ringkasan Produk */}
      <section className="bg-sand/85 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl font-semibold text-espresso md:text-4xl">
              Ringkasan Produk
            </h2>
            <p className="mt-2 hidden text-sm text-ink-muted md:block">
              Struktur biaya dan parameter rekening {product.name} yang ringkas dan dapat dievaluasi
              sebelum pembukaan.
            </p>
          </div>

          {/* Mobile Stacked Key-Value Summary */}
          <div className="mt-6 rounded-sm border border-taupe bg-white p-5 shadow-xs md:hidden">
            <dl className="divide-y divide-taupe/70 text-xs">
              {product.highlights.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-bronze">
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
          <div className="mt-8 hidden grid-cols-5 divide-x divide-taupe border border-taupe bg-cream md:grid">
            {product.highlights.map((item) => (
              <div key={item.label} className="p-6">
                <p className="text-[11px] text-ink-muted">{item.label}</p>
                <p className="mt-3 font-serif text-xl font-semibold leading-snug text-espresso tabular-lining">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center font-serif text-xs italic text-ink-muted md:hidden">
            Angka bersifat asumsi simulasi akademik.
          </p>
        </div>
      </section>

      {/* Manfaat Produk & Target Nasabah */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Manfaat, Karakteristik (if Giro), Ketentuan Lain */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-espresso md:text-3xl">
                  Manfaat Produk
                </h2>
                <ul className="mt-5 divide-y divide-taupe/80 border-t border-taupe/80">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 py-4 text-sm leading-relaxed text-espresso/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.characteristics && (
                <div>
                  <h3 className="font-serif text-xl font-semibold text-espresso">Karakteristik</h3>
                  <ul className="mt-4 divide-y divide-taupe/80 rounded-sm border border-taupe bg-white px-5">
                    {product.characteristics.map((char) => (
                      <li key={char} className="flex items-start gap-3 py-3.5 text-sm text-espresso">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                        <span>{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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
              <div className="rounded-sm border border-taupe bg-sand/70 p-7 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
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
                    className="text-xs font-semibold text-bronze underline-offset-4 hover:text-espresso hover:underline"
                  >
                    ← Bandingkan dengan produk simpanan lain
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {beforeSimulation}

      <AccountSimulationSection product={product} />

      {afterSimulation}
    </div>
  )
}
