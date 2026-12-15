import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { expertise, type Capability } from '../content/expertise'
import { useLang } from '../i18n'
import { ParallaxLayer } from '../motion/layers'
import { ArrowDown } from './Icons'
import Reveal, { Line, StaggerReveal, useRevealed } from './Reveal'

const container = 'mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14'

/** Desktop stagger: each group steps down the grid for an editorial cascade. */
const STAGGER = ['lg:mt-0', 'lg:mt-14', 'lg:mt-28']

function CapabilityGroup({
  cap,
  index,
  total,
  state,
  onEnter,
  onLeave,
}: {
  cap: Capability
  index: number
  total: number
  state: 'idle' | 'active' | 'muted'
  onEnter: (e: PointerEvent) => void
  onLeave: () => void
}) {
  const n = String(index + 1).padStart(2, '0')
  return (
    <article
      id={cap.id}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      aria-labelledby={`${cap.id}-title`}
      className="relative scroll-mt-10 pt-5"
    >
      {/* rule: hairline + an ink line that draws in on focus. Emphasis lives only in the rule and the number, never in the text's opacity, so every label keeps its contrast. */}
      <span
        className={`absolute inset-x-0 top-0 h-px transition-colors duration-500 ease-editorial ${state === 'muted' ? 'bg-ink/[0.06]' : 'bg-ink/15'}`}
        data-draw
        aria-hidden="true"
      />
      <span
        className={`absolute inset-x-0 top-0 h-px origin-left bg-ink transition-transform duration-700 ease-editorial ${state === 'active' ? 'scale-x-100' : 'scale-x-0'}`}
        aria-hidden="true"
      />

      <div className="flex items-baseline justify-between">
        <span
          className={`font-display text-[clamp(3rem,10vw,4.25rem)] leading-none font-light tracking-[-0.06em] transition-colors duration-500 ${state === 'active' ? 'text-ink' : 'text-taupe'}`}
        >
          <ParallaxLayer depth={22} className="block">
            {n}
          </ParallaxLayer>
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-taupe-text" aria-hidden="true">
          {n} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-10">
      <div>
      <h3 id={`${cap.id}-title`} className="mt-7 font-display text-[clamp(1.75rem,7vw,2.25rem)] leading-[1] font-medium tracking-[-0.035em] lg:text-[clamp(1.75rem,2.5vw,2.25rem)]">
        {cap.titleA} <br />
        <span className="font-serif text-[1.12em] font-light tracking-[-0.01em] text-charcoal italic">{cap.titleB}</span>
      </h3>

      <p className="mt-5 max-w-[24rem] pr-2 text-[15px] leading-[1.7] text-charcoal">{cap.description}</p>
      </div>

      <div className="mt-8 md:max-lg:mt-7">
        <span className="font-mono text-[10px] tracking-[0.16em] text-taupe-text uppercase">— {cap.listLabel}</span>
        <StaggerReveal as="ul" delay={160} className="mt-3 border-t border-ink/10">
          {cap.items.map((item, i) => (
            <li key={item.label} className="flex items-baseline gap-4 border-b border-ink/10 py-3 text-[14.5px] text-ink">
              <span className="w-5 shrink-0 font-mono text-[9.5px] text-taupe-text" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className={item.note ? 'text-charcoal' : undefined}>{item.label}</span>
              {item.note && (
                <span className="ml-auto flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.12em] whitespace-nowrap text-charcoal uppercase">
                  <span className="size-[7px] rounded-full border border-taupe" aria-hidden="true" />
                  {item.note}
                </span>
              )}
            </li>
          ))}
        </StaggerReveal>
      </div>
      </div>
    </article>
  )
}

function ToolRow({ label, items, variant }: { label: string; items: string[]; variant: 'current' | 'learning' }) {
  const learning = variant === 'learning'
  const listRef = useRef<HTMLUListElement>(null)
  const [lineStarts, setLineStarts] = useState<boolean[]>([])
  useRevealed(listRef)

  useLayoutEffect(() => {
    const ul = listRef.current
    if (!ul) return
    const measure = () => {
      const lis = Array.from(ul.children) as HTMLElement[]
      const next = lis.map((li, i) => i > 0 && li.offsetTop > lis[i - 1].offsetTop + 2)
      setLineStarts((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(ul)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [items])

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[11rem_1fr] lg:gap-8">
      <span className="flex items-center gap-2 self-start font-mono text-[10px] tracking-[0.16em] text-charcoal uppercase lg:pt-5">
        <span
          className={`size-[7px] shrink-0 rounded-full ${learning ? 'border border-taupe' : 'bg-ink'}`}
          aria-hidden="true"
        />
        {label}
      </span>
      {/*
        No clipping: items wrap as whole names onto the next line (a name only
        breaks internally if it is wider than the column). Dividers sit in the
        column gap and are omitted for any item that starts a line, which is
        measured after layout and re-measured on resize or font load.
      */}
      <ul
        ref={listRef}
        data-stagger="rise"
        className={`relative flex min-w-0 flex-wrap items-baseline gap-x-[0.9em] gap-y-1.5 leading-[1.15] ${
          learning
            ? 'font-serif text-[clamp(1.5rem,7vw,3.1rem)] font-light tracking-[-0.01em] text-charcoal italic'
            : 'font-display text-[clamp(1.4rem,6.2vw,2.75rem)] font-medium tracking-[-0.04em] text-ink'
        }`}
      >
        {items.map((t, i) => (
          <li key={t} className="relative min-w-0 [overflow-wrap:break-word]">
            {i > 0 && !lineStarts[i] && (
              <span
                className="absolute top-1/2 -left-[0.45em] h-[0.6em] w-px -translate-y-[38%] bg-stone"
                aria-hidden="true"
              />
            )}
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Expertise() {
  const { lang } = useLang()
  const c = expertise[lang]
  const [active, setActive] = useState<number | null>(null)

  const enter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(i)
  }

  return (
    <section id="expertise" className="relative scroll-mt-6 pt-28 pb-28 md:pt-36 md:pb-36 lg:pt-44 lg:pb-44">
      <div className={container}>
        {/* ── A. Introduction ─────────────────── */}
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-charcoal uppercase md:text-[11px]">
            <span className="text-taupe-text">(03)</span>
            <span className="h-px w-8 bg-ink/30 md:w-12" data-draw />
            <span>{c.meta}</span>
          </div>
        </Reveal>

        <StaggerReveal
          as="h2"
          variant="line"
          delay={80}
          className="mt-7 font-display text-[clamp(2rem,9.4vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink md:mt-9 lg:text-[clamp(3.5rem,5.6vw,5.5rem)]"
        >
          {c.headline.map((line, i) => (
            <Line key={i} className={line.indent ? 'pl-[0.8em] min-[375px]:pl-[1.4em] md:pl-[3.2em]' : undefined}>
              {line.parts.map((p) =>
                p.serif ? (
                  <span key={p.text} className="font-serif text-[1.1em] font-light tracking-[-0.015em] whitespace-nowrap text-charcoal italic">
                    {p.text}
                  </span>
                ) : (
                  <span key={p.text}>{p.text}</span>
                ),
              )}
            </Line>
          ))}
        </StaggerReveal>

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-16">
          <Reveal className="col-span-12 md:col-span-7 lg:col-span-4 lg:col-start-5" delay={140}>
            <p className="max-w-[26rem] text-[15px] leading-[1.65] text-charcoal md:text-[16px]">{c.support}</p>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9" delay={200}>
            <nav aria-label={c.indexLabel}>
              <span className="font-mono text-[10px] tracking-[0.16em] text-taupe-text uppercase">— {c.indexLabel}</span>
              <StaggerReveal as="ul" delay={240} className="mt-3 border-b border-ink/10">
                {c.capabilities.map((cap, i) => (
                  <li key={cap.id} className="border-t border-ink/10">
                    <a href={`#${cap.id}`} className="group flex min-h-12 items-center gap-4 py-3 focus-visible:outline-offset-4">
                      <span className="font-mono text-[10px] text-taupe-text" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <span className="relative text-[14.5px] text-ink">
                        {cap.titleA} {cap.titleB}
                        <span className="wipe -bottom-0.5" />
                      </span>
                      <ArrowDown className="ml-auto size-3.5 shrink-0 text-ink/45 transition-[transform,color] duration-500 ease-editorial group-hover:translate-y-0.5 group-hover:text-ink group-focus-visible:translate-y-0.5 group-focus-visible:text-ink" />
                    </a>
                  </li>
                ))}
              </StaggerReveal>
            </nav>
          </Reveal>
        </div>

        {/* ── B. Capability groups ────────────── */}
        <div className="mt-24 grid grid-cols-1 gap-y-20 md:mt-28 md:gap-y-24 lg:mt-36 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0" onPointerLeave={() => setActive(null)}>
          {c.capabilities.map((cap, i) => (
            <Reveal key={cap.id} className={`lg:col-span-4 ${STAGGER[i]}`} delay={i * 120}>
              <CapabilityGroup
                cap={cap}
                index={i}
                total={c.capabilities.length}
                state={active === null ? 'idle' : active === i ? 'active' : 'muted'}
                onEnter={enter(i)}
                onLeave={() => setActive(null)}
              />
            </Reveal>
          ))}
        </div>

        {/* ── C. Tools & technologies ─────────── */}
        <Reveal className="mt-24 md:mt-32 lg:mt-40">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink/15 pt-6">
            <div className="col-span-12 xl:col-span-3">
              <h3 className="font-mono text-[10.5px] tracking-[0.16em] text-ink uppercase md:text-[11px]">{c.tools.title}</h3>
              <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-charcoal uppercase">{c.tools.note}</p>
            </div>
            <div className="col-span-12 space-y-8 md:space-y-10 xl:col-span-9">
              <ToolRow label={c.tools.current.label} items={c.tools.current.items} variant="current" />
              <div className="h-px bg-ink/10" />
              <ToolRow label={c.tools.learning.label} items={c.tools.learning.items} variant="learning" />
            </div>
          </div>
        </Reveal>

        {/* ── D. Closing statement ────────────── */}
        <Reveal className="mt-24 md:mt-32 lg:mt-40">
          <div className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-ink/15 pt-6">
            <span className="col-span-12 font-mono text-[10.5px] tracking-[0.16em] text-taupe-text uppercase lg:col-span-3">
              — {c.closing.label}
            </span>
            <StaggerReveal
              as="p"
              variant="fade"
              delay={120}
              className="col-span-12 font-display text-[clamp(2rem,8.4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-ink lg:col-span-9 lg:text-[clamp(3rem,4.6vw,4.5rem)]"
            >
              {c.closing.line.map((w, i) =>
                w.ref ? (
                  <a key={i} href={`#${w.ref}`} className="group relative inline-block focus-visible:outline-offset-4">
                    {w.text}
                    <sup aria-hidden="true" className="absolute top-[0.18em] -right-[0.05em] translate-x-full font-mono text-[0.2em] leading-none font-normal tracking-[0.08em] text-taupe-text transition-colors group-hover:text-ink group-focus-visible:text-ink">
                      {w.n}
                    </sup>
                    <span className="wipe bottom-[0.06em] h-[0.04em] min-h-px" />
                  </a>
                ) : (
                  <span key={i}>{w.text}</span>
                ),
              )}
              <br />
              <span className="font-serif text-[1.1em] font-light tracking-[-0.015em] text-charcoal italic">{c.closing.accent}</span>
            </StaggerReveal>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
