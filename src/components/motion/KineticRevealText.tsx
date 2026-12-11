import type { Variants } from 'motion/react'
import { m, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'

export interface TextSegment {
  text: string
  accent?: boolean
}

export interface KineticRevealTextProps {
  as?: 'h1' | 'h2' | 'h3'
  segments: TextSegment[]
  surface?: 'dark' | 'light'
  className?: string
  immediate?: boolean
  startDelay?: number
}

type Token =
  | { kind: 'space'; key: string }
  | { kind: 'word'; key: string; text: string; accent: boolean }

const containerVariants: Variants = {
  hidden: {},
  visible: (startDelay: number) => ({
    transition: {
      staggerChildren: 0.05,
      delayChildren: startDelay,
    },
  }),
}

const desktopCharVariants: Variants = {
  hidden: {
    opacity: 0.001,
    filter: 'blur(10px)',
    y: 10,
  },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: {
      type: 'spring',
      bounce: 0,
      duration: 0.6,
    },
    // Drop the filter once settled so glyphs rasterize razor-sharp (no lingering blur layer).
    transitionEnd: {
      filter: 'none',
    },
  },
}

const mobileWordVariants: Variants = {
  hidden: {
    opacity: 0.001,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      bounce: 0,
      duration: 0.4,
    },
  },
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false
    }
    return window.matchMedia('(min-width: 768px)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }
    const mql = window.matchMedia('(min-width: 768px)')
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches)
    }
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    }
    mql.addListener(onChange)
    return () => mql.removeListener(onChange)
  }, [])

  return isDesktop
}

/**
 * Expand-calibrated kinetic reveal: per-character desktop spring-blur sweep and GPU-only mobile word spring.
 */
export function KineticRevealText({
  as = 'h2',
  segments,
  surface = 'light',
  className = '',
  immediate = false,
  startDelay = 0,
}: KineticRevealTextProps) {
  const Tag = as
  const isDesktop = useIsDesktop()
  const prefersReducedMotion = Boolean(useReducedMotion())

  const fullText = useMemo(
    () =>
      segments
        .map((segment) => segment.text)
        .join('')
        .replace(/\s+/g, ' ')
        .trim(),
    [segments],
  )

  const tokens = useMemo(() => {
    const list: Token[] = []
    segments.forEach((segment, segIndex) => {
      const parts = segment.text.split(/(\s+)/)
      parts.forEach((part, partIndex) => {
        if (!part) return
        if (/^\s+$/.test(part)) {
          list.push({ kind: 'space', key: `space-${segIndex}-${partIndex}` })
        } else {
          list.push({
            kind: 'word',
            key: `word-${segIndex}-${partIndex}`,
            text: part,
            accent: Boolean(segment.accent),
          })
        }
      })
    })
    return list
  }, [segments])

  const accentClass = surface === 'dark' ? 'italic text-champagne' : 'italic text-bronze'

  if (prefersReducedMotion || immediate) {
    let wordIdx = 0
    return (
      <Tag aria-label={fullText} className={className}>
        <span aria-hidden="true" className="block">
          {tokens.map((token) => {
            if (token.kind === 'space') {
              return (
                <span key={token.key} aria-hidden="true">
                  {' '}
                </span>
              )
            }
            const delayMs = immediate && !prefersReducedMotion ? wordIdx * 24 : 0
            wordIdx += 1
            return (
              <span
                key={token.key}
                aria-hidden="true"
                style={delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
                className={`inline-block ${
                  immediate && !prefersReducedMotion ? 'animate-hero-word' : 'opacity-100'
                } ${token.accent ? accentClass : ''}`}
              >
                {token.text}
              </span>
            )
          })}
        </span>
      </Tag>
    )
  }

  return (
    <Tag aria-label={fullText} className={className}>
      <m.span
        aria-hidden="true"
        className="block"
        variants={containerVariants}
        custom={startDelay}
        initial="hidden"
        animate={immediate ? 'visible' : undefined}
        whileInView={immediate ? undefined : 'visible'}
        viewport={immediate ? undefined : { once: true, amount: 0.3 }}
      >
        {tokens.map((token) => {
          if (token.kind === 'space') {
            return (
              <span key={token.key} aria-hidden="true">
                {' '}
              </span>
            )
          }

          const wordAccentClass = token.accent ? accentClass : ''

          if (isDesktop) {
            const chars = Array.from(token.text)
            return (
              <span
                key={token.key}
                aria-hidden="true"
                className={`inline-block whitespace-nowrap ${wordAccentClass}`}
              >
                {chars.map((char, charIndex) => (
                  <m.span
                    key={`${token.key}-c-${charIndex}`}
                    variants={desktopCharVariants}
                    aria-hidden="true"
                    className="inline-block"
                  >
                    {char}
                  </m.span>
                ))}
              </span>
            )
          }

          return (
            <m.span
              key={token.key}
              variants={mobileWordVariants}
              aria-hidden="true"
              className={`inline-block ${wordAccentClass}`}
            >
              {token.text}
            </m.span>
          )
        })}
      </m.span>
    </Tag>
  )
}
