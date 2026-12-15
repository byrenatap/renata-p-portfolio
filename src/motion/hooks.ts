import { useEffect, useSyncExternalStore, type RefObject } from 'react'
import { clearVar, track, writeVar, type Measure } from './scroll'

const REDUCED = '(prefers-reduced-motion: reduce)'
/** Pointer effects need a real mouse or trackpad and the desktop layout. */
const POINTER = '(hover: hover) and (pointer: fine) and (min-width: 1024px)'

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
  )
}

export const useReducedMotion = () => useMediaQuery(REDUCED)

export function usePointerMotion() {
  const pointer = useMediaQuery(POINTER)
  const reduced = useReducedMotion()
  return pointer && !reduced
}

/** Ties a custom property on `ref` to scroll. Off, and reset to its resting value, under reduced motion. */
export function useScrollVar(ref: RefObject<HTMLElement | null>, property: string, measure: Measure) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!ref.current || reduced) return
    return track(ref.current, property, measure)
  }, [ref, property, measure, reduced])
}

/**
 * Reports the mouse position over `ref` as -1…1 on each axis, at most once per
 * frame, and 0,0 when it leaves. Writes `--mx` and `--my`; never re-renders.
 */
export function usePointerVars(ref: RefObject<HTMLElement | null>) {
  const enabled = usePointerMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let raf = 0
    let x = 0
    let y = 0
    const write = () => {
      raf = 0
      writeVar(el, '--mx', x.toFixed(3))
      writeVar(el, '--my', y.toFixed(3))
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(write)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      x = ((e.clientX - r.left) / r.width - 0.5) * 2
      y = ((e.clientY - r.top) / r.height - 0.5) * 2
      schedule()
    }
    const onLeave = () => {
      x = 0
      y = 0
      schedule()
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
      clearVar(el, '--mx')
      clearVar(el, '--my')
    }
  }, [ref, enabled])
}

/**
 * Lets a button lean up to `max` pixels towards the mouse. Only `translate`
 * changes, so the clickable area keeps its size. Mouse and desktop only.
 */
export function useMagnetic(ref: RefObject<HTMLElement | null>, max = 6) {
  const enabled = usePointerMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let raf = 0
    let x = 0
    let y = 0
    let rest: DOMRect | null = null
    const write = () => {
      raf = 0
      el.style.translate = x || y ? `${x.toFixed(1)}px ${y.toFixed(1)}px` : ''
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(write)
    }
    // measured before the button moves, so its own offset never feeds back
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') rest = el.getBoundingClientRect()
    }
    const onMove = (e: PointerEvent) => {
      if (!rest) return
      const lean = (v: number) => Math.max(-1, Math.min(1, v)) * max
      x = lean((e.clientX - rest.left - rest.width / 2) / (rest.width / 2))
      y = lean((e.clientY - rest.top - rest.height / 2) / (rest.height / 2))
      schedule()
    }
    const onLeave = () => {
      rest = null
      x = 0
      y = 0
      schedule()
    }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
      el.style.translate = ''
    }
  }, [ref, enabled, max])
}
