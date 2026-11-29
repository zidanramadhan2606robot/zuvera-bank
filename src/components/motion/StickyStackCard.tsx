import type { ReactNode } from 'react'

export interface StickyStackCardProps {
  index: number
  total: number
  children: ReactNode
  className?: string
}

/**
 * Sticky stacking card using native CSS sticky top offsets and GPU layer promotion.
 */
export function StickyStackCard({
  index,
  total: _total,
  children,
  className = '',
}: StickyStackCardProps) {
  return (
    <div
      style={{
        top: `calc(var(--stack-base, 170px) + ${index} * var(--stack-step, 24px))`,
        zIndex: index + 1,
      }}
      className={`sticky transform-gpu transition-transform duration-300 ease-out hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </div>
  )
}
