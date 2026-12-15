import { useRef, type CSSProperties } from 'react'
import auroraImg from '../assets/2047-rede-aurora-concept.jpg'
import { work } from '../content/work'
import { useLang } from '../i18n'
import { useScrollVar } from '../motion/hooks'
import { DarkSurface } from '../motion/layers'
import { view } from '../motion/scroll'
import { ArrowDown, ArrowRight } from './Icons'
import Reveal, { Line, StaggerReveal } from './Reveal'
import VersoMockup from './work/VersoMockup'

/**
 * Future case-study routes. While `ready` is false the slot renders as
 * static "in preparation" text; flip it to render a real link.
 */
const CASE_STUDIES = {
  verso: { anchor: 'verso-ai', href: '/projetos/verso-ai', ready: false },
  aurora: { anchor: 'rede-aurora', href: '/projetos/2047-rede-aurora', ready: false },
}

const container = 'mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14'

/**
 * Slow push-in on the concept art: slightly enlarged at the edges of the
 * screen, at its approved framing when centred. The drift stays inside the
 * enlargement, so no edge is ever exposed. Artwork and annotations share it,
 * which keeps every marker on its target.
 */
const artMotion: CSSProperties = {
  translate: '0 calc(var(--view, 0) * var(--parallax) * 2%)',
  scale: 'calc(1 + max(var(--view, 0), var(--view, 0) * -1) * var(--parallax) * 0.06)',
}

function ProjectBar({ n, label, category, status, dark = false }: { n: string; label: string; category: string; status: string; dark?: boolean }) {
  return (
    <div
      className={`grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 border-t pt-4 font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase md:flex md:items-center md:justify-between md:text-[10.5px] ${
        dark ? 'border-paper/15 text-paper/70' : 'border-ink/15 text-charcoal'
      }`}
    >
      <div className="contents md:flex md:items-center md:gap-3">
        <span className={`whitespace-nowrap ${dark ? 'text-paper' : 'text-ink'}`}>
          {label} {n}
        </span>
        <span className={`hidden h-px w-8 md:block ${dark ? 'bg-paper/25' : 'bg-ink/25'}`} />
        <span className={`col-span-2 row-start-2 ${dark ? 'text-paper/55' : 'text-taupe-text'}`}>{category}</span>
      </div>
      <span className="col-start-2 row-start-1 flex items-center justify-end gap-2 text-right">
        <span className={`size-1.5 rounded-full ${dark ? 'bg-silver' : 'bg-taupe'}`} />
        {status}
      </span>
    </div>
  )
}

/**
 * Case-study slot. Until a case study exists this is plain status text —
 * no button, pointer or hover. When `ready`, it becomes a real link.
 */
function CaseStudy({ label, status, href, ready, dark = false }: { label: string; status: string; href: string; ready: boolean; dark?: boolean }) {
  if (ready) {
    return (
      <a
        href={href}
        className={`group inline-flex h-14 w-full items-center justify-between gap-6 rounded-full border px-6 text-[14px] font-medium whitespace-nowrap transition-colors sm:w-auto ${
          dark ? 'border-paper/25 text-paper hover:border-paper' : 'border-ink/20 text-ink hover:border-ink'
        }`}
      >
        {label}
        <ArrowRight className="size-4" />
      </a>
    )
  }
  return (
    <p
      className={`flex items-center gap-3 border-t pt-4 font-mono text-[10px] tracking-[0.16em] uppercase md:text-[10.5px] ${
        dark ? 'border-paper/15 text-paper/60' : 'border-ink/10 text-taupe-text'
      }`}
    >
      <span className={`size-[7px] shrink-0 rounded-full border ${dark ? 'border-paper/50' : 'border-taupe'}`} aria-hidden="true" />
      {status}
    </p>
  )
}

/**
 * Crosshair annotation. Place the wrapper at the target point; the
 * transform classes below keep the crosshair centred on that point.
 */
function Marker({ letter, label, side = 'right' }: { letter: string; label: string; side?: 'left' | 'right' | 'up' }) {
  const dir = side === 'left' ? 'flex-row-reverse' : side === 'up' ? 'flex-col-reverse' : ''
  const pos =
    side === 'left'
      ? '-translate-x-[calc(100%-8px)] -translate-y-1/2'
      : side === 'up'
        ? '-translate-x-1/2 -translate-y-[calc(100%-8px)]'
        : '-translate-x-2 -translate-y-1/2'
  return (
    <span className={`absolute flex items-center gap-2 ${dir} ${pos}`}>
      <span className="relative flex size-4 shrink-0 items-center justify-center rounded-full border border-paper/90">
        <span className="size-1 rounded-full bg-paper" />
      </span>
      <span className={side === 'up' ? 'h-8 w-px bg-paper/60' : 'h-px w-6 bg-paper/60'} />
      <span className="rounded-[3px] bg-ink/55 px-2 py-1 font-mono text-[9.5px] tracking-[0.12em] whitespace-nowrap text-paper uppercase backdrop-blur-sm">
        <span className="text-stone">{letter} — </span>
        {label}
      </span>
    </span>
  )
}

export default function SelectedWork() {
  const { lang } = useLang()
  const c = work[lang]
  const v = c.verso
  const a = c.aurora
  const plateRef = useRef<HTMLDivElement>(null)
  useScrollVar(plateRef, '--view', view)

  return (
    <section id="projetos" className="relative scroll-mt-6 pt-28 md:pt-36 lg:pt-44">
      {/* ── Intro ───────────────────────────────── */}
      <div className={container}>
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-charcoal uppercase md:text-[11px]">
            <span className="text-taupe-text">(02)</span>
            <span className="h-px w-8 bg-ink/30 md:w-12" data-draw />
            <span>{c.meta}</span>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-9">
          <div className="col-span-12 lg:col-span-8">
            <StaggerReveal
              as="h2"
              variant="line"
              delay={80}
              className="font-display text-[clamp(2.1rem,9vw,4.25rem)] leading-[0.95] font-medium tracking-[-0.04em] text-ink lg:text-[clamp(3.25rem,5.2vw,5rem)]"
            >
              {c.headline.map((l) =>
                l.serif ? (
                  <Line
                    key={l.text}
                    className="pr-1 text-right font-serif text-[1.12em] leading-[0.9] font-light tracking-[-0.015em] text-charcoal italic md:pl-[1.6em] md:text-left"
                  >
                    {l.text}
                  </Line>
                ) : (
                  <Line key={l.text}>
                    {l.text}
                  </Line>
                ),
              )}
            </StaggerReveal>
          </div>

          <Reveal className="col-span-12 flex flex-col justify-end md:col-span-8 lg:col-span-4" delay={160}>
            <p className="max-w-[26rem] text-[15px] leading-[1.65] text-charcoal md:text-[16px]">{c.support}</p>
            <nav className="mt-9" aria-label={c.indexLabel}>
              <span className="font-mono text-[10px] tracking-[0.16em] text-taupe-text uppercase">— {c.indexLabel}</span>
              <StaggerReveal as="ul" delay={200} className="mt-3 border-b border-ink/10">
                {[
                  { n: '01', name: 'Verso', accent: 'AI', meta: v.categoryShort, href: `#${CASE_STUDIES.verso.anchor}` },
                  { n: '02', name: '2047:', accent: a.nameAccent, meta: a.categoryShort, href: `#${CASE_STUDIES.aurora.anchor}` },
                ].map((p) => (
                  <li key={p.n} className="border-t border-ink/10">
                    <a href={p.href} className="group flex items-baseline gap-4 py-4">
                      <span className="font-mono text-[10px] text-taupe-text">{p.n}</span>
                      <span className="font-display text-[19px] font-medium tracking-[-0.03em] transition-[translate] duration-500 ease-editorial group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5">
                        {p.name} <span className="font-serif text-[1.12em] font-light tracking-normal italic">{p.accent}</span>
                      </span>
                      <span className="ml-auto hidden font-mono text-[9.5px] tracking-[0.12em] text-taupe-text uppercase sm:inline">
                        {p.meta}
                      </span>
                      <ArrowDown className="size-3.5 shrink-0 self-center text-ink/50 transition-transform duration-500 ease-editorial group-hover:translate-y-0.5 group-hover:text-ink max-sm:ml-auto" />
                    </a>
                  </li>
                ))}
              </StaggerReveal>
            </nav>
          </Reveal>
        </div>

        {/* ── Project 01 — Verso AI ─────────────── */}
        <article id={CASE_STUDIES.verso.anchor} className="mt-24 scroll-mt-8 md:mt-32 lg:mt-40" aria-labelledby="verso-title">
          <Reveal>
            <ProjectBar n="01" label={c.number} category={v.category} status={v.status} />
          </Reveal>

          <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-10">
            <div className="col-span-12 lg:col-span-8">
              <figure>
                <Reveal variant="clip" delay={80}>
                  <VersoMockup copy={v} />
                </Reveal>
                <Reveal as="figcaption" variant="fade" delay={300} className="mt-4 space-y-3 font-mono text-[9.5px] leading-relaxed tracking-[0.12em] text-taupe-text uppercase">
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-charcoal">
                    {v.legend.map((l, i) => (
                      <li key={l} className={i === 2 ? 'max-sm:hidden' : undefined}>
                        <span className="text-taupe-text">{String.fromCharCode(65 + i)}</span> {l}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col justify-between gap-1 border-t border-ink/10 pt-3 sm:flex-row sm:gap-6">
                    <span>{v.figure[0]}</span>
                    <span>{v.figure[1]}</span>
                  </div>
                </Reveal>
              </figure>
            </div>

            <StaggerReveal className="col-span-12 flex flex-col md:col-span-9 lg:col-span-4" delay={260}>
              <h3 id="verso-title" className="font-display text-[clamp(3.25rem,14vw,4.75rem)] leading-[0.9] font-medium tracking-[-0.05em]">
                Verso <span className="font-serif text-[1.08em] font-light tracking-[-0.02em] text-charcoal italic">AI</span>
              </h3>
              <p key={lang} className="mt-6 text-[15px] leading-[1.65] text-charcoal md:text-[16px]">
                {v.description}
              </p>

              <div className="mt-8">
                <span className="font-mono text-[10px] tracking-[0.16em] text-taupe-text uppercase">— {c.explores}</span>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {v.explores.map((e) => (
                    <li key={e} className="rounded-full border border-ink/12 px-3 py-1.5 text-[12.5px] text-charcoal">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-8 border-t border-ink/10">
                {v.facts.map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-ink/10 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase">
                    <dt className="text-taupe-text">{k}</dt>
                    <dd className="text-right text-charcoal">{val}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 lg:mt-auto lg:pt-8">
                <CaseStudy label={c.cta} status={c.ctaSoon} href={CASE_STUDIES.verso.href} ready={CASE_STUDIES.verso.ready} />
              </div>
            </StaggerReveal>
          </div>
        </article>
      </div>

      {/* ── Project 02 — 2047: Rede Aurora (dark band) ── */}
      <article
        id={CASE_STUDIES.aurora.anchor}
        className="relative isolate mt-28 scroll-mt-0 text-paper md:mt-36 lg:mt-44"
        aria-labelledby="aurora-title"
      >
        <DarkSurface />
        <div className={`${container} py-16 md:py-24 lg:py-28`}>
          <Reveal>
            <ProjectBar n="02" label={c.number} category={a.category} status={a.status} dark />
          </Reveal>

          <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-14">
            <div className="col-span-12 lg:col-span-8">
              <StaggerReveal as="h3" variant="line" delay={80} id="aurora-title" className="flex flex-wrap items-end gap-x-5 gap-y-1">
                <Line className="font-display text-[clamp(4.5rem,24vw,12rem)] leading-[0.8] font-medium tracking-[-0.06em]">
                  2047<span className="text-taupe">:</span>
                </Line>
                <Line className="mb-[0.08em] font-serif text-[clamp(2.4rem,10vw,5.25rem)] leading-[0.9] font-light tracking-[-0.02em] text-stone italic">
                  {a.nameAccent}
                </Line>
              </StaggerReveal>
            </div>
            <Reveal className="col-span-12 flex items-end md:col-span-9 lg:col-span-4" delay={160}>
              <p key={lang} className="text-[15px] leading-[1.65] text-paper/75 md:text-[16px]">
                {a.description}
              </p>
            </Reveal>
          </div>

          {/* Cinematic plate */}
          <figure className="mt-10 lg:mt-14">
            <Reveal variant="clip" delay={80}>
              <div ref={plateRef} className="relative aspect-[4/5] overflow-hidden bg-charcoal sm:aspect-[16/9] lg:aspect-[1792/768]">
                <img
                  src={auroraImg}
                  alt={a.alt}
                  width={1792}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  data-layer
                  className="absolute inset-0 size-full object-cover object-[85%_center] sm:object-[70%_center] lg:object-center"
                  style={artMotion}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/25" />

                {/* frame */}
                <span className="absolute top-3 left-3 size-4 border-t border-l border-paper/70 md:top-5 md:left-5" />
                <span className="absolute top-3 right-3 size-4 border-t border-r border-paper/70 md:top-5 md:right-5" />
                <span className="absolute bottom-3 left-3 size-4 border-b border-l border-paper/70 md:bottom-5 md:left-5" />
                <span className="absolute right-3 bottom-3 size-4 border-r border-b border-paper/70 md:right-5 md:bottom-5" />

                <div className="absolute top-6 left-6 flex flex-col gap-1 font-mono text-[9.5px] tracking-[0.14em] uppercase md:top-9 md:left-10 md:flex-row md:items-center md:gap-3">
                  <span className="w-fit rounded-[3px] bg-paper px-2 py-1 text-ink">{a.imageLabel}</span>
                  <span className="w-fit rounded-[3px] bg-ink/55 px-2 py-1 text-paper backdrop-blur-sm">{a.imageNote}</span>
                </div>

                {/* environmental annotations, one after another once the image has opened */}
                <StaggerReveal variant="fade" delay={700} className="absolute inset-0" style={artMotion}>
                  <div className="absolute top-[45%] left-[68%] sm:hidden">
                    <Marker letter="A" label={a.markers[0]} side="up" />
                  </div>
                  <div className="absolute top-[44%] left-[79%] hidden sm:block">
                    <Marker letter="A" label={a.markers[0]} side="up" />
                  </div>
                  <div className="absolute top-[38.5%] left-[59.2%] hidden lg:block">
                    <Marker letter="B" label={a.markers[1]} side="left" />
                  </div>
                  <div className="absolute top-[76%] left-[22%] hidden lg:block">
                    <Marker letter="C" label={a.markers[2]} />
                  </div>
                </StaggerReveal>
              </div>
            </Reveal>
            <Reveal
              as="figcaption"
              variant="fade"
              delay={300}
              className="mt-4 flex flex-col justify-between gap-1 font-mono text-[9.5px] tracking-[0.12em] text-paper/50 uppercase sm:flex-row sm:gap-6"
            >
              <span>{a.figure[0]}</span>
              <span>{a.figure[1]}</span>
            </Reveal>
          </figure>

          {/* Details */}
          <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 border-t border-paper/15 pt-10 lg:mt-16">
            <Reveal className="col-span-12 md:col-span-6 lg:col-span-4">
              <span className="font-mono text-[10px] tracking-[0.16em] text-paper/50 uppercase">— {c.details}</span>
              <StaggerReveal as="dl" className="mt-3 border-t border-paper/10">
                {a.facts.map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-paper/10 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase">
                    <dt className="text-paper/55">{k}</dt>
                    <dd className="text-right text-paper/85">{val}</dd>
                  </div>
                ))}
              </StaggerReveal>
            </Reveal>

            <Reveal className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-5" delay={80}>
              <span className="font-mono text-[10px] tracking-[0.16em] text-paper/50 uppercase">— {c.explores}</span>
              <StaggerReveal as="ol" delay={80} className="mt-3 grid grid-cols-1 border-t border-paper/10 sm:grid-cols-2 sm:gap-x-6">
                {a.explores.map((e, i) => (
                  <li key={e} className="flex items-baseline gap-3 border-b border-paper/10 py-2.5 text-[13.5px] text-paper/85">
                    <span className="font-mono text-[9.5px] text-paper/55">{String(i + 1).padStart(2, '0')}</span>
                    {e}
                  </li>
                ))}
              </StaggerReveal>
            </Reveal>

            <Reveal className="col-span-12 flex flex-col gap-6 lg:col-span-3 lg:col-start-10" delay={160}>
              <p className="font-serif text-[18px] leading-snug text-stone italic">{a.devNote}</p>
              <div className="lg:mt-auto">
                <CaseStudy
                  label={c.cta}
                  status={c.ctaSoon}
                  href={CASE_STUDIES.aurora.href}
                  ready={CASE_STUDIES.aurora.ready}
                  dark
                />
              </div>
            </Reveal>
          </div>
        </div>
      </article>
    </section>
  )
}
