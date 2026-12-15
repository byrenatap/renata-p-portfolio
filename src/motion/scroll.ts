/**
 * One scroll driver and one set of viewport observers for the whole page.
 *
 * Scroll-linked values are written straight to the DOM as CSS custom
 * properties, so scrolling never re-renders React. Work happens at most once
 * per frame, only after a scroll or resize, and only for elements near the
 * viewport. When the page is idle nothing runs.
 */

export type Frame = {
  /** Viewport height */
  vh: number
  scrollY: number
  /** Distance left to scroll */
  remaining: number
}

type Subscriber = {
  /** Layout reads only. All reads of a frame happen before any write. */
  read: (frame: Frame) => void
  write: () => void
}

const subscribers = new Set<Subscriber>()
let raf = 0
let resizeObserver: ResizeObserver | null = null

function flush() {
  raf = 0
  const vh = window.innerHeight
  const scrollY = window.scrollY
  const remaining = Math.max(0, document.documentElement.scrollHeight - vh - scrollY)
  const frame: Frame = { vh, scrollY, remaining }
  subscribers.forEach((s) => s.read(frame))
  subscribers.forEach((s) => s.write())
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(flush)
}

export function subscribe(subscriber: Subscriber) {
  if (subscribers.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // page height also changes without a resize: language switch, late fonts
    resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(document.body)
  }
  subscribers.add(subscriber)
  schedule()

  return () => {
    subscribers.delete(subscriber)
    if (subscribers.size > 0) return
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    resizeObserver?.disconnect()
    resizeObserver = null
    cancelAnimationFrame(raf)
    raf = 0
  }
}

/** A measure turns an element's position into the value of its custom property. */
export type Measure = (rect: DOMRect, frame: Frame) => number

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

/** 1 as the element enters from below, 0 when centred, -1 as it leaves at the top. */
export const view: Measure = (rect, { vh }) =>
  clamp((rect.top + rect.height / 2 - vh / 2) / ((vh + rect.height) / 2), -1, 1)

/** 0 to 1 while the top edge climbs 70% of the screen; always reaches 1 by the end of the page. */
export const enter: Measure = (rect, { vh, remaining }) => {
  const visible = vh - rect.top
  return clamp(visible / Math.max(1, Math.min(vh * 0.7, visible + remaining)))
}

/** 0 until the element nears the top of the screen, 1 once it has scrolled out. */
export const leave: Measure = (rect, { vh, scrollY }) => {
  const top = rect.top + scrollY
  const start = Math.max(0, top - vh * 0.15)
  return clamp((scrollY - start) / Math.max(1, top + rect.height - start))
}

/** 0 to 1 while a tall sequence passes through the reading zone. */
export const draw: Measure = (rect, { vh }) => clamp((vh * 0.88 - rect.top) / (rect.height + vh * 0.18))

/**
 * Writes to `el` and the `data-layer` elements inside it. The properties are
 * registered as non-inheriting (see index.css), so only elements that actually
 * move are restyled, never the text around them.
 */
export function writeVar(el: HTMLElement, property: string, value: string) {
  el.style.setProperty(property, value)
  el.querySelectorAll<HTMLElement | SVGElement>('[data-layer]').forEach((layer) => layer.style.setProperty(property, value))
}

export function clearVar(el: HTMLElement, property: string) {
  el.style.removeProperty(property)
  el.querySelectorAll<HTMLElement | SVGElement>('[data-layer]').forEach((layer) => layer.style.removeProperty(property))
}

/** Keeps `property` up to date on `el` and its layers while it is near the viewport. */
export function track(el: HTMLElement, property: string, measure: Measure) {
  let next = ''
  let current = ''
  const subscriber: Subscriber = {
    read: (frame) => {
      next = measure(el.getBoundingClientRect(), frame).toFixed(4)
    },
    write: () => {
      if (next === current) return
      current = next
      writeVar(el, property, next)
    },
  }

  let unsubscribe: (() => void) | null = null
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !unsubscribe) {
        unsubscribe = subscribe(subscriber)
        el.dataset.active = ''
      } else if (!entry.isIntersecting && unsubscribe) {
        unsubscribe()
        unsubscribe = null
        delete el.dataset.active
      }
    },
    { rootMargin: '20% 0px' },
  )
  observer.observe(el)

  return () => {
    observer.disconnect()
    unsubscribe?.()
    delete el.dataset.active
    clearVar(el, property)
  }
}

/* ── Reveal once ─────────────────────────────── */

const callbacks = new WeakMap<Element, () => void>()
const observers = new Map<string, IntersectionObserver>()

function observerFor(rootMargin: string) {
  let observer = observers.get(rootMargin)
  if (!observer) {
    observer = new IntersectionObserver(
      (entries, self) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          self.unobserve(entry.target)
          callbacks.get(entry.target)?.()
          callbacks.delete(entry.target)
        }
      },
      { rootMargin },
    )
    observers.set(rootMargin, observer)
  }
  return observer
}

/**
 * Calls back once, the first time `el` enters the viewport. `bottom` moves the
 * trigger line. The margin above is effectively endless, so content skipped by a
 * fast scroll or an anchor jump counts as seen and is never left hidden.
 */
export function onceVisible(el: Element, bottom: string, callback: () => void) {
  const observer = observerFor(`100000px 0px ${bottom} 0px`)
  callbacks.set(el, callback)
  observer.observe(el)
  return () => {
    observer.unobserve(el)
    callbacks.delete(el)
  }
}
