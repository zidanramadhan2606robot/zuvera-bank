import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export interface MarqueeTrackProps {
  children: ReactNode
  direction?: 'left' | 'right'
  durationSeconds?: number
  speedPxPerSec?: number
  pauseOnHover?: boolean
  fadeInsetPercent?: number
  fadeWidthPercent?: number
  className?: string
  gapClassName?: string
}

/**
 * Seamless WAAPI pixel-speed horizontal marquee with dynamic edge fade, hover pause, and CSS fallback.
 */
export function MarqueeTrack({
  children,
  direction = 'left',
  durationSeconds,
  speedPxPerSec = 35,
  pauseOnHover = true,
  fadeInsetPercent,
  fadeWidthPercent,
  className = '',
  gapClassName = 'gap-4',
}: MarqueeTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const firstGroupRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<Animation | null>(null)
  const isHoveredRef = useRef(false)
  const isInViewRef = useRef(true)
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [useCssFallback, setUseCssFallback] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    const firstGroup = firstGroupRef.current
    if (!container || !track || !firstGroup) return

    const supportsWaapi = typeof track.animate === 'function'
    let disposed = false

    const syncPlaybackRate = () => {
      const anim = animRef.current
      if (!anim) return
      const shouldPause =
        prefersReducedMotion ||
        document.hidden ||
        !isInViewRef.current ||
        (pauseOnHover && isHoveredRef.current)
      anim.playbackRate = shouldPause ? 0 : 1
    }

    const rebuildAnimation = () => {
      if (disposed || !supportsWaapi) return
      const width = firstGroup.getBoundingClientRect().width
      if (width <= 0) {
        setUseCssFallback(true)
        return
      }

      animRef.current?.cancel()
      const durationMs =
        durationSeconds !== undefined && speedPxPerSec === 35
          ? durationSeconds * 1000
          : (width / Math.max(1, speedPxPerSec)) * 1000

      const fromTransform =
        direction === 'left' ? 'translate3d(0, 0, 0)' : `translate3d(-${width}px, 0, 0)`
      const toTransform =
        direction === 'left' ? `translate3d(-${width}px, 0, 0)` : 'translate3d(0, 0, 0)'

      const anim = track.animate(
        [{ transform: fromTransform }, { transform: toTransform }],
        {
          duration: Math.max(500, durationMs),
          iterations: Infinity,
          easing: 'linear',
        },
      )
      animRef.current = anim
      setUseCssFallback(false)
      syncPlaybackRate()
    }

    rebuildAnimation()

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            rebuildAnimation()
          })
        : null
    resizeObserver?.observe(firstGroup)

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0]
              isInViewRef.current = entry ? entry.isIntersecting : true
              syncPlaybackRate()
            },
            { threshold: 0.05 },
          )
        : null
    intersectionObserver?.observe(container)

    const onVisibilityChange = () => {
      syncPlaybackRate()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const onMouseEnter = () => {
      if (!pauseOnHover) return
      isHoveredRef.current = true
      syncPlaybackRate()
    }
    const onMouseLeave = () => {
      if (!pauseOnHover) return
      isHoveredRef.current = false
      syncPlaybackRate()
    }

    container.addEventListener('mouseenter', onMouseEnter)
    container.addEventListener('mouseleave', onMouseLeave)

    return () => {
      disposed = true
      animRef.current?.cancel()
      animRef.current = null
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      container.removeEventListener('mouseenter', onMouseEnter)
      container.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [direction, durationSeconds, speedPxPerSec, pauseOnHover, prefersReducedMotion])

  const hasCustomMask = fadeInsetPercent !== undefined || fadeWidthPercent !== undefined
  const inset = fadeInsetPercent ?? 0
  const width = fadeWidthPercent ?? 8
  const maskStyle: CSSProperties | undefined = hasCustomMask
    ? {
        WebkitMaskImage: `linear-gradient(to right, transparent 0%, transparent ${inset}%, black ${inset + width}%, black ${100 - inset - width}%, transparent ${100 - inset}%, transparent 100%)`,
        maskImage: `linear-gradient(to right, transparent 0%, transparent ${inset}%, black ${inset + width}%, black ${100 - inset - width}%, transparent ${100 - inset}%, transparent 100%)`,
      }
    : undefined

  const fallbackStyle: CSSProperties | undefined = useCssFallback
    ? {
        animationName: direction === 'left' ? 'marquee-left' : 'marquee-right',
        animationDuration: `${durationSeconds ?? 36}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      }
    : undefined

  return (
    <div
      ref={containerRef}
      style={maskStyle}
      className={`${hasCustomMask ? '' : 'marquee-mask '}group w-full overflow-hidden ${className}`}
    >
      <div
        ref={trackRef}
        style={fallbackStyle}
        className={`flex w-max items-stretch will-change-transform ${
          useCssFallback ? 'marquee-track ' : ''
        }${
          useCssFallback && pauseOnHover
            ? 'hover:[animation-play-state:paused] group-hover:[animation-play-state:paused]'
            : ''
        }`}
      >
        <div ref={firstGroupRef} className={`flex shrink-0 items-stretch ${gapClassName}`}>
          {children}
          <span className="w-0 shrink-0" aria-hidden="true" />
        </div>
        <div aria-hidden="true" className={`flex shrink-0 items-stretch ${gapClassName}`}>
          {children}
          <span className="w-0 shrink-0" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
