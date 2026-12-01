import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useOnboarding } from '../../context/useOnboarding'
import { SAVINGS_VARIANTS } from '../../data/products'
import { KineticRevealText } from '../motion/KineticRevealText'

interface SavingsVariantsSectionProps {
  currentDetailPage?: boolean
}

/**
 * "Empat Varian Tabungan Aktif" — All 4 ZUVÉRA Savings accounts (Reguler, Impian, Prestise, Tunas)
 * framed inside the 97%-width rounded dark shell.
 */
export function SavingsVariantsSection({
  currentDetailPage = false,
}: SavingsVariantsSectionProps) {
  const { openModal } = useOnboarding()

  return (
    <section className="section-shell-dark py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
            {currentDetailPage ? 'LINI TABUNGAN ZUVÉRA' : 'TABUNGAN'}
          </p>
          <KineticRevealText
            as="h2"
            surface="dark"
            segments={[
              { text: 'Satu Rumpun, Empat ' },
              { text: 'Pilihan Aktif', accent: true },
            ]}
            className="mt-2 font-display text-3xl font-semibold text-ivory md:text-4xl"
          />
          <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
            {currentDetailPage
              ? 'Selain Savings Reguler, tersedia tiga varian lain untuk kebutuhan pelajar, menabung rutin autodebit, hingga nasabah prioritas.'
              : 'Empat pilihan rekening tabungan aktif dari rekening pelajar bebas setoran awal hingga layanan prioritas dengan bunga sampai 3,50% p.a.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SAVINGS_VARIANTS.map((variant) => {
            const isPrimary = variant.id === 'reguler'
            return (
              <article
                key={variant.id}
                className={`flex flex-col justify-between rounded-[16px] border p-6 transition-colors ${
                  isPrimary
                    ? 'border-gold/55 bg-umber/85 shadow-lg'
                    : 'border-dark-border bg-cocoa-light/75 hover:border-gold/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-dark-border/80 pb-3">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        isPrimary ? 'text-champagne' : 'text-gold/90'
                      }`}
                    >
                      {variant.badge}
                    </span>
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${isPrimary ? 'text-champagne' : 'text-gold/75'}`}
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-ivory">
                    {variant.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted">
                    {variant.description}
                  </p>

                  <dl className="mt-5 divide-y divide-dark-border border-y border-dark-border text-xs">
                    {variant.specs.map((spec) => (
                      <div key={spec.label} className="flex items-start justify-between gap-3 py-2.5">
                        <dt className="text-ink-dark-muted">{spec.label}</dt>
                        <dd className="text-right font-semibold text-ivory tabular-lining">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-champagne">
                      Cocok untuk
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-dark-muted">
                      {variant.audience}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  {isPrimary && !currentDetailPage ? (
                    <Link
                      to="/produk/tabungan"
                      className="btn-gold-glow block w-full rounded-[8px] py-2.5 text-center text-xs font-semibold tracking-wide text-espresso"
                    >
                      Lihat Detail Savings
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openModal('savings')}
                      className={`w-full cursor-pointer rounded-[8px] py-2.5 text-center text-xs font-semibold tracking-wide transition-colors ${
                        isPrimary
                          ? 'btn-gold-glow text-espresso'
                          : 'border border-gold/45 bg-espresso/75 text-champagne hover:border-champagne hover:text-ivory'
                      }`}
                    >
                      Buka {variant.name.replace('ZUVÉRA ', '')}
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {!currentDetailPage && (
          <p className="mt-6 text-center font-display text-xs italic text-ink-dark-muted">
            Seluruh varian tabungan ZUVÉRA dijamin LPS dalam batas Tingkat Bunga Penjaminan Bank
            Umum.
          </p>
        )}
      </div>
    </section>
  )
}
