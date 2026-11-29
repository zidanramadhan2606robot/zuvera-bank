interface ZuveraLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md'
}

/**
 * ZUVÉRA BANK emblem and wordmark matching the framed 'Z' crest and horizontal BANK rule.
 */
export function ZuveraLogo({ variant = 'dark', size = 'md' }: ZuveraLogoProps) {
  const textColor = variant === 'dark' ? 'text-ivory' : 'text-espresso'
  const subColor = variant === 'dark' ? 'text-ink-dark-muted' : 'text-bronze'
  const dividerBg = variant === 'dark' ? 'bg-gold/55' : 'bg-gold/70'

  const emblemBox = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10'

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Double-framed crest */}
      <span
        className={`relative flex ${emblemBox} items-center justify-center border border-gold/80 bg-transparent p-[3px]`}
      >
        <span className="flex h-full w-full items-center justify-center border border-gold/45">
          <span
            className={`font-display ${size === 'sm' ? 'text-lg' : 'text-xl'} font-semibold leading-none ${textColor}`}
          >
            Z
          </span>
        </span>
      </span>

      {/* Vertical hairline separator with tiny center diamond */}
      <span className="relative flex h-8 w-px items-center justify-center">
        <span className={`h-full w-px ${dividerBg}`} />
        <span className="absolute h-1.5 w-1.5 rotate-45 bg-gold" />
      </span>

      {/* Wordmark */}
      <span className="flex flex-col items-center leading-none">
        <span
          className={`font-display ${size === 'sm' ? 'text-sm tracking-[0.26em]' : 'text-[15px] tracking-[0.28em]'} font-medium ${textColor}`}
        >
          ZUVÉRA
        </span>
        <span className="mt-1.5 flex w-full items-center gap-1.5">
          <span className="h-px flex-1 bg-gold/60" />
          <span className={`text-[11px] font-medium tracking-[0.22em] ${subColor}`}>BANK</span>
          <span className="h-px flex-1 bg-gold/60" />
        </span>
      </span>
    </span>
  )
}
