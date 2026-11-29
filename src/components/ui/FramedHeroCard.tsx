import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface FramedHeroCardProps {
  backgroundImage: string
  eyebrow: string
  title: string
  subtitle?: string
  description: string
  breadcrumb?: { label: string; to?: string }[]
  actions?: ReactNode
  rightNote?: string
}

/**
 * Dual-breakpoint Hero:
 * - Desktop (md+): Full-bleed dark editorial photo banner with warm espresso overlay.
 * - Mobile (<md): Ivory framed card with antique-gold hairline border & diamond corners.
 */
export function FramedHeroCard({
  backgroundImage,
  eyebrow,
  title,
  subtitle,
  description,
  breadcrumb,
  actions,
  rightNote,
}: FramedHeroCardProps) {
  return (
    <section className="relative">
      {/* Desktop Full-Bleed Dark Photo Hero */}
      <div className="relative hidden min-h-[420px] items-end overflow-hidden bg-espresso pt-28 pb-16 text-ivory md:flex lg:min-h-[470px]">
        <img
          src={backgroundImage}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1410]/95 via-[#1E1410]/80 to-[#1E1410]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/85 via-transparent to-[#1E1410]/60" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs">
              {breadcrumb.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span className="text-ink-dark-muted">/</span>}
                  {item.to ? (
                    <Link to={item.to} className="text-gold transition-colors hover:text-champagne">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-ink-dark-muted">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                {eyebrow}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-ivory lg:text-5xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-2 font-serif text-xl text-champagne lg:text-2xl">{subtitle}</p>
              )}
              <div className="my-5 h-px w-12 bg-gold/60" />
              <p className="max-w-xl text-sm leading-relaxed text-ink-dark-muted lg:text-[15px]">
                {description}
              </p>
              {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
            </div>

            {rightNote && (
              <div className="shrink-0 text-right">
                <p className="text-xs text-ink-dark-muted">{rightNote}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Framed Card Hero */}
      <div className="bg-ivory px-4 pb-8 pt-6 md:hidden">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-4">
            <Link
              to={breadcrumb[0].to ?? '/produk'}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-bronze hover:text-espresso"
            >
              <span>←</span>
              <span>Kembali ke Katalog</span>
            </Link>
          </div>
        )}

        <div className="relative border border-gold/65 bg-ivory px-5 py-8 text-center">
          {/* Four corner diamonds */}
          <span className="ornament-diamond absolute -left-[3.5px] -top-[3.5px]" />
          <span className="ornament-diamond absolute -right-[3.5px] -top-[3.5px]" />
          <span className="ornament-diamond absolute -bottom-[3.5px] -left-[3.5px]" />
          <span className="ornament-diamond absolute -bottom-[3.5px] -right-[3.5px]" />

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-gold/60" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
              {eyebrow}
            </p>
            <span className="h-px w-6 bg-gold/60" />
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-espresso">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-1.5 font-serif text-base font-medium text-espresso/90">{subtitle}</p>
          )}

          <div className="my-4 flex items-center justify-center">
            <span className="ornament-diamond" />
          </div>

          <p className="mx-auto max-w-xs text-sm leading-relaxed text-ink-muted">{description}</p>

          {actions && <div className="mt-6 flex flex-col gap-2.5">{actions}</div>}
        </div>
      </div>
    </section>
  )
}
