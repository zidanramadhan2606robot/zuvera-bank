export interface OptimizedImageProps {
  name: 'hero-exterior' | 'hero-teller' | 'atrium-ceiling'
  alt: string
  width: number
  height: number
  priority?: boolean
  sizes?: string
  className?: string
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
  return (
    <picture className="block h-full w-full">
      <source
        type="image/webp"
        srcSet={`/images/${name}-sm.webp 768w, /images/${name}.webp 1400w`}
        sizes={sizes}
      />
      <img
        src={`/images/${name}.jpg`}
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
