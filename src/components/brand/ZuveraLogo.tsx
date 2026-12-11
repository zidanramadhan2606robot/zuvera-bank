interface ZuveraLogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

interface ZuveraMarkProps {
  variant?: 'light' | 'dark'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  decorative?: boolean
}

const LOGO_SIZE_CLASS: Record<NonNullable<ZuveraLogoProps['size']>, string> = {
  sm: 'h-8 w-auto',
  md: 'h-10 w-auto',
  lg: 'h-12 w-auto',
}

const MARK_SIZE_CLASS: Record<NonNullable<ZuveraMarkProps['size']>, string> = {
  xs: 'h-4 w-4',
  sm: 'h-7 w-7',
  md: 'h-10 w-10',
  lg: 'h-14 w-14 md:h-16 md:w-16',
}

/**
 * Official horizontal ZUVÉRA BANK logo lockup (Logo v2).
 */
export function ZuveraLogo({ variant = 'dark', size = 'md', className }: ZuveraLogoProps) {
  const src =
    variant === 'dark'
      ? '/brand/zuvera-logo-dark.svg?v=20261211'
      : '/brand/zuvera-logo-light.svg?v=20261211'

  return (
    <img
      src={src}
      alt="ZUVÉRA BANK"
      width={370}
      height={104}
      decoding="async"
      className={`${className ?? LOGO_SIZE_CLASS[size]} shrink-0 select-none object-contain`}
    />
  )
}

/**
 * Official ZUVÉRA monogram crest icon (Logo v2 Mark).
 */
export function ZuveraMark({
  variant = 'dark',
  size = 'md',
  className,
  decorative = true,
}: ZuveraMarkProps) {
  const src =
    variant === 'dark'
      ? '/brand/zuvera-mark-dark.svg?v=20261211'
      : '/brand/zuvera-mark-light.svg?v=20261211'

  return (
    <img
      src={src}
      alt={decorative ? '' : 'ZUVÉRA BANK'}
      aria-hidden={decorative ? true : undefined}
      width={104}
      height={104}
      decoding="async"
      className={`${className ?? MARK_SIZE_CLASS[size]} shrink-0 select-none object-contain`}
    />
  )
}
