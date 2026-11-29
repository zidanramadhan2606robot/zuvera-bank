import { Link } from 'react-router-dom'
import { SAVINGS_VARIANTS } from '../../data/products'

interface SavingsVariantsSectionProps {
  currentDetailPage?: boolean
}

/**
 * "Satu Rumpun, Beberapa Pilihan" — 4 ZUVÉRA Savings variants (Reguler active + 3 roadmap items).
 */
export function SavingsVariantsSection({ currentDetailPage = false }: SavingsVariantsSectionProps) {
  return (
    <section className="bg-sand/85 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
            {currentDetailPage ? 'VARIAN TABUNGAN' : 'TABUNGAN'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso md:text-4xl">
            Satu Rumpun, Beberapa Pilihan
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            ZUVÉRA Savings hadir dalam empat varian untuk kebutuhan menabung yang berbeda. Satu
            varian tersedia sekarang, tiga lainnya masih dalam rencana pengembangan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SAVINGS_VARIANTS.map((variant) => (
            <article
              key={variant.id}
              className={`flex flex-col justify-between rounded-sm border p-6 ${
                variant.available
                  ? 'border-gold/70 bg-white shadow-sm'
                  : 'border-taupe bg-cream/75'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-xs px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                    variant.available
                      ? 'bg-gold text-ivory'
                      : 'border border-taupe bg-tint text-bronze'
                  }`}
                >
                  {variant.badge}
                </span>

                {currentDetailPage && variant.available && (
                  <p className="mt-2 text-[11px] font-medium text-bronze">
                    Varian yang sedang Anda lihat
                  </p>
                )}

                <h3 className="mt-3 font-serif text-xl font-semibold text-espresso">
                  {variant.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{variant.description}</p>

                {variant.specs ? (
                  <dl className="mt-5 divide-y divide-taupe/70 border-y border-taupe/70 text-xs">
                    {variant.specs.map((spec) => (
                      <div key={spec.label} className="flex items-start justify-between gap-3 py-2.5">
                        <dt className="text-ink-muted">{spec.label}</dt>
                        <dd className="text-right font-semibold text-espresso tabular-lining">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <>
                    <ul className="mt-5 space-y-2 text-xs text-ink-muted">
                      {variant.bullets?.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    {variant.audience && (
                      <div className="mt-5 border-t border-taupe/70 pt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-bronze">
                          COCOK UNTUK
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">{variant.audience}</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-6">
                {variant.available ? (
                  currentDetailPage ? (
                    <p className="border-t border-dashed border-taupe pt-3 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      SEDANG DITAMPILKAN
                    </p>
                  ) : (
                    <Link
                      to="/produk/tabungan"
                      className="block w-full rounded-sm bg-umber py-2.5 text-center text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
                    >
                      Lihat detail Savings
                    </Link>
                  )
                ) : (
                  <p className="border-t border-dashed border-taupe pt-3 text-center font-serif text-xs italic text-ink-muted">
                    menyusul.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center font-serif text-xs italic text-ink-muted">
          Varian tabungan dalam proses pengembangan dulu.
        </p>
      </div>
    </section>
  )
}
