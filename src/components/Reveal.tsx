import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode, type RefObject } from 'react'
import { onceVisible } from '../motion/scroll'

/**
 * rise: fade and settle upwards (default)
 * line: a masked line of type rising into place, for headlines
 * fade: opacity only, for small or absolutely placed text
 * clip: an image uncovered from the bottom while it settles to scale
 */
export type RevealVariant = 'rise' | 'line' | 'fade' | 'clip'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  variant?: RevealVariant
  className?: string
  style?: CSSProperties
  delay?: number
  id?: string
  /** Reveal as soon as one pixel shows; for content at the very end of the page. */
  eager?: boolean
}

/**
 * Marks `ref` with `data-shown` the first time it enters the viewport. The
 * animation itself is CSS (see "Motion" in index.css), so revealing costs no
 * React render. With reduced motion the CSS does not hide anything.
 */
export function useRevealed(ref: RefObject<HTMLElement | null>, eager = false) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    return onceVisible(el, eager ? '0px' : '-10%', () => {
      // already on show because the keyboard got here first: don't replay it under the focus
      el.dataset.shown = el.contains(document.activeElement) ? 'instant' : ''
    })
  }, [ref, eager])
}

const delayVar = (delay: number, style?: CSSProperties) =>
  (delay ? { ...style, '--reveal-delay': `${delay}ms` } : style) as CSSProperties | undefined

/** Reveals one block when it first enters the viewport. */
export default function Reveal({ children, as: Tag = 'div', variant = 'rise', delay = 0, style, eager, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  useRevealed(ref, eager)
  return (
    <Tag ref={ref} data-reveal={variant} style={delayVar(delay, style)} {...rest}>
      {children}
    </Tag>
  )
}

/** One line of a headline; the space after it keeps words apart for screen readers and search. Use inside `StaggerReveal variant="line"`, or alone with `animate-line`. */
export function Line({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <>
      <span className={`line ${className}`} style={style}>
        <span className="line-text">{children}</span>
      </span>{' '}
    </>
  )
}

/** Same as `Reveal`, but its direct children follow one another at the shared stagger interval. */
export function StaggerReveal({ children, as: Tag = 'div', variant = 'rise', delay = 0, style, eager, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  useRevealed(ref, eager)
  return (
    <Tag ref={ref} data-stagger={variant} style={delayVar(delay, style)} {...rest}>
      {children}
    </Tag>
  )
}
