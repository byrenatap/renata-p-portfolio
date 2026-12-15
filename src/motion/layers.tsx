import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { useScrollVar } from './hooks'
import { enter, subscribe, view } from './scroll'

/**
 * Vertical drift for a `data-layer` inside an element that tracks `--view`.
 * Zero when that element is centred, so compositions rest exactly as designed.
 * Positive depth reads as foreground (moves faster than the page), negative as
 * background. `--parallax` scales it per breakpoint and is 0 for reduced motion.
 */
export const drift = (depth: number): CSSProperties => ({
  translate: `0 calc(var(--view, 0) * var(--parallax) * ${depth}px)`,
})

/** Self-contained parallax for a single element that has no tracked ancestor. */
export function ParallaxLayer({
  depth,
  className = '',
  children,
}: {
  depth: number
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  useScrollVar(ref, '--view', view)
  return (
    <span ref={ref} data-layer className={className} style={drift(depth)}>
      {children}
    </span>
  )
}

/**
 * The dark sheet behind a section. It arrives slightly narrower than the page
 * and widens to full bleed as the section scrolls in. The parent must be
 * `relative isolate`; content stays outside and never moves.
 */
export function DarkSurface({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollVar(ref, '--enter', enter)
  return (
    <div
      ref={ref}
      data-layer
      className="absolute inset-0 -z-10 overflow-hidden bg-ink"
      style={{ scale: 'calc(0.94 + var(--enter, 1) * 0.06) 1' }}
      aria-hidden="true"
    >
      {children}
    </div>
  )
}

/** Hairline along the top edge showing how much of the page has been read. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let progress = 0
    return subscribe({
      read: ({ scrollY, remaining }) => {
        const total = scrollY + remaining
        progress = total > 0 ? Math.max(0, Math.min(1, scrollY / total)) : 0
      },
      write: () => {
        el.style.transform = `scaleX(${progress.toFixed(4)})`
      },
    })
  }, [])

  return (
    // below the header's stacking level, so the open mobile menu covers it
    <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-[2px]" aria-hidden="true">
      <div ref={ref} className="h-full origin-left bg-taupe" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
