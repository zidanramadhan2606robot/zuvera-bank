import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SAVINGS_VARIANTS } from '../../data/products'
import { KineticRevealText } from '../motion/KineticRevealText'

interface SavingsVariantsSectionProps {
  currentDetailPage?: boolean
}

/**
 * "Satu Rumpun, Beberapa Pilihan" — 4 ZUVÉRA Savings variants (Reguler active + 3 roadmap items)
 * framed inside the 97%-width rounded dark shell.
 */
export function SavingsVariantsSection({
  currentDetailPage = false,
}: SavingsVariantsSectionProps) {
  return (
    <section className="section-shell-dark py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
            {currentDetailPage ? 'VARIAN TABUNGAN' : 'TABUNGAN'}
          </p>
          <KineticRevealText
            as="h2"
            surface="dark"
            segments={[
              { text: 'Satu Rumpun, Beberapa ' },
              { text: 'Pilihan', accent: true },
            ]}
            className="mt-2 font-display text-3xl font-semibold text-ivory md:text-4xl"
          />
          <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
            ZUVÉRA Savings hadir dalam empat varian untuk kebutuhan menabung yang berbeda. Satu
            varian tersedia sekarang, tiga lainnya masih dalam rencana pengembangan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SAVINGS_VARIANTS.map((variant) => (
            <article
              key={variant.id}
              className={`flex flex-col justify-between rounded-[24px] border p-6 transition-colors ${
                variant.available
                  ? 'border-gold/60 bg-umber/90 shadow-lg'
                  : 'border-dark-border bg-cocoa-light/70'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                    variant.available
                      ? 'bg-gold text-espresso'
                      : 'border border-dark-border bg-cocoa text-champagne'
                  }`}
                >
                  {variant.badge}
                </span>

                {currentDetailPage && variant.available && (
                  <p className="mt-2.5 text-[11px] font-medium text-champagne">
                    Varian yang sedang Anda lihat
                  </p>
                )}

                <h3 className="mt-3 font-display text-xl font-semibold text-ivory">
                  {variant.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted">
                  {variant.description}
                </p>

                {variant.specs ? (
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
                ) : (
                  <>
                    <ul className="mt-5 space-y-2 text-xs text-ink-dark-muted">
                      {variant.bullets?.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    {variant.audience && (
                      <div className="mt-5 border-t border-dark-border pt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-champagne">
                          COCOK UNTUK
                        </p>
                        <p className="mt-1 text-xs text-ink-dark-muted">{variant.audience}</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-6">
                {variant.available ? (
                  currentDetailPage ? (
                    <p className="border-t border-dashed border-gold/40 pt-3 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne">
                      SEDANG DITAMPILKAN
                    </p>
                  ) : (
                    <Link
                      to="/produk/tabungan"
                      className="btn-gold-glow block w-full rounded-[14px] py-2.5 text-center text-xs font-semibold tracking-wide"
                    >
                      Lihat detail Savings
                    </Link>
                  )
                ) : (
                  <p className="border-t border-dashed border-dark-border pt-3 text-center font-display text-xs italic text-ink-dark-muted">
                    menyusul.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center font-display text-xs italic text-ink-dark-muted">
          Varian tabungan dalam proses pengembangan dulu.
        </p>
      </div>
    </section>
  )
}
