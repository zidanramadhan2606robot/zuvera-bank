export type OptimizedImageName =
  | 'hero-exterior'
  | 'hero-teller'
  | 'atrium-ceiling'
  | 'poster-savings'
  | 'poster-giro'
  | 'poster-vault'
  | 'poster-ecosystem'

export interface OptimizedImageProps {
  name: OptimizedImageName
  alt: string
  width: number
  height: number
  priority?: boolean
  sizes?: string
  className?: string
}

const IMAGE_ASSET_VERSION = '20261211'

const IMAGE_WIDTHS: Record<OptimizedImageName, { sm: number; lg: number }> = {
  'hero-exterior': { sm: 768, lg: 1400 },
  'hero-teller': { sm: 768, lg: 1400 },
  'atrium-ceiling': { sm: 768, lg: 1120 },
  'poster-savings': { sm: 768, lg: 1120 },
  'poster-giro': { sm: 768, lg: 1120 },
  'poster-vault': { sm: 768, lg: 1120 },
  'poster-ecosystem': { sm: 768, lg: 1040 },
}

/**
 * Responsive <picture> element serving mobile/desktop WebP with progressive JPEG fallback.
 */
export function OptimizedImage({
  name,
  alt,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 1400px',
  className = '',
}: OptimizedImageProps) {
  const dims = IMAGE_WIDTHS[name]
  return (
    <picture className="block h-full w-full">
      <source
        type="image/webp"
        srcSet={`/images/${name}-sm.webp?v=${IMAGE_ASSET_VERSION} ${dims.sm}w, /images/${name}.webp?v=${IMAGE_ASSET_VERSION} ${dims.lg}w`}
        sizes={sizes}
      />
      <img
        src={`/images/${name}.jpg?v=${IMAGE_ASSET_VERSION}`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
