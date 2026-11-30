import { Landmark } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { KineticRevealText, type TextSegment } from '../motion/KineticRevealText'
import { WarmAtmosphereBg } from '../motion/WarmAtmosphereBg'
import { OptimizedImage, type OptimizedImageName } from './OptimizedImage'

interface FramedHeroCardProps {
  backgroundImage?: string
  imageName?: OptimizedImageName
  eyebrow: string
  title: string
  titleSegments?: TextSegment[]
  subtitle?: string
  description: string
  breadcrumb?: { label: string; to?: string }[]
  actions?: ReactNode
  rightNote?: string
}

function splitTitleSegments(title: string): TextSegment[] {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) {
    return [{ text: trimmed, accent: true }]
  }
  return [
    { text: trimmed.slice(0, lastSpace + 1) },
    { text: trimmed.slice(lastSpace + 1), accent: true },
  ]
}

/**
 * Editorial dark rounded-shell hero (`97%` width, `24px` radius on md+) with WebP OptimizedImage
 * backdrop, shader-backed eyebrow pill, kinetic serif display reveal, and warm espresso overlays.
 */
export function FramedHeroCard({
  backgroundImage,
  imageName,
  eyebrow,
  title,
  titleSegments,
  subtitle,
  description,
  breadcrumb,
  actions,
  rightNote,
}: FramedHeroCardProps) {
  const resolvedImageName =
    imageName ?? (backgroundImage?.includes('teller') ? 'hero-teller' : 'hero-exterior')
  const segments = titleSegments ?? splitTitleSegments(title)

  return (
    <section className="section-shell-dark relative min-h-[420px] overflow-clip pt-28 pb-16 md:pt-32 lg:min-h-[470px]">
      <div className="pointer-events-none absolute inset-0">
        <OptimizedImage
          name={resolvedImageName}
          alt={title}
          width={1376}
          height={768}
          priority
          sizes="(max-width: 767px) 100vw, 97vw"
          className="h-full w-full object-cover object-center opacity-45"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E1410]/95 via-[#1E1410]/82 to-[#1E1410]/55" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1410]/90 via-transparent to-[#1E1410]/65" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-6 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs">
            {breadcrumb.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-ink-dark-muted">/</span>}
                {item.to ? (
                  <Link
                    to={item.to}
                    className="text-champagne/90 transition-colors hover:text-champagne"
                  >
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
            <div className="relative inline-flex items-center gap-2 overflow-clip rounded-full border border-gold/35 bg-cocoa/85 px-4 py-1.5">
              <WarmAtmosphereBg variant="pill" />
              <Landmark className="relative z-10 h-3.5 w-3.5 text-champagne" strokeWidth={1.75} />
              <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                {eyebrow}
              </span>
            </div>

            <KineticRevealText
              as="h1"
              surface="dark"
              immediate
              segments={segments}
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-4xl lg:text-5xl"
            />

            {subtitle && (
              <p className="mt-2.5 font-display text-lg text-champagne sm:text-xl lg:text-2xl">
                {subtitle}
              </p>
            )}

            <div className="my-5 h-px w-12 bg-gold/60" />

            <p className="max-w-xl text-sm leading-relaxed text-ink-dark-muted lg:text-[15px]">
              {description}
            </p>

            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          {rightNote && (
            <div className="shrink-0 self-start lg:self-end lg:text-right">
              <p className="inline-flex items-center rounded-full border border-gold/25 bg-espresso/60 px-4 py-2 text-xs text-ink-dark-muted backdrop-blur-md">
                {rightNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
