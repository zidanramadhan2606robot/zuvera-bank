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

const IMAGE_ASSET_VERSION = '20261202'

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
  return (
    <picture className="block h-full w-full">
      <source
        type="image/webp"
        srcSet={`/images/${name}-sm.webp?v=${IMAGE_ASSET_VERSION} 768w, /images/${name}.webp?v=${IMAGE_ASSET_VERSION} 1400w`}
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
