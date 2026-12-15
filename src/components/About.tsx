import { useRef, type CSSProperties } from 'react'
import { about, type AboutCopy } from '../content/about'
import { useLang } from '../i18n'
import { useScrollVar } from '../motion/hooks'
import { draw, view } from '../motion/scroll'
import Reveal, { Line, StaggerReveal } from './Reveal'

const container = 'mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14'

/** Desktop: each step sits one tread lower; the connector height matches the drop. */
const DROP = ['lg:mt-0', 'lg:mt-12', 'lg:mt-24', 'lg:mt-36']

/** Diagram units a field sits away from its place while the figure is off-centre. */
const apart = (x: number, y: number): CSSProperties => ({
  translate: `calc(var(--view, 0) * var(--parallax) * ${x}px) calc(var(--view, 0) * var(--parallax) * ${y}px)`,
})

/** Portion of a line drawn, for a segment covering `from`…`to` of the whole sequence. */
const drawn = (axis: 'X' | 'Y', from: number, to: number): CSSProperties => ({
  transform: `scale${axis}(clamp(0, (var(--draw, 1) - ${from}) / ${(to - from).toFixed(4)}, 1))`,
})

/**
 * The headline drawn as a figure: three fields overlapping, with the Hero's
 * silver sphere resting where they meet. Stands in for a portrait.
 */
function Intersection({ copy }: { copy: AboutCopy }) {
  const d = copy.diagram
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref, '--view', view)
  return (
    // The three fields drift together as the figure reaches the centre of the screen.
    <figure ref={ref}>
      <div
        className="relative border border-ink/10 bg-stone/40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(23 23 23 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      >
        <span className="absolute -top-px -left-px size-3 border-t border-l border-ink/40" aria-hidden="true" />
        <span className="absolute -right-px -bottom-px size-3 border-r border-b border-ink/40" aria-hidden="true" />

        <svg
          viewBox="0 0 480 480"
          className="block w-full"
          role="img"
          aria-label={`${d.technology}, ${d.design}, ${d.curiosity}`}
        >
          <defs>
            <radialGradient id="about-sphere" cx="0.32" cy="0.26" r="0.78">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.14" stopColor="#eceded" />
              <stop offset="0.38" stopColor="#c3c6ca" />
              <stop offset="0.62" stopColor="#8f9398" />
              <stop offset="0.86" stopColor="#4a4c50" />
              <stop offset="1" stopColor="#343434" />
            </radialGradient>
            <filter id="about-shadow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
          <g className="fill-paper-light/45 stroke-ink/35" strokeWidth="1">
            <circle cx="172" cy="184" r="132" data-layer="paint" style={apart(-14, -8)} />
            <circle cx="308" cy="184" r="132" data-layer="paint" style={apart(14, -8)} />
            <circle cx="240" cy="302" r="132" data-layer="paint" style={apart(0, 16)} />
          </g>
          <ellipse
            cx="246"
            cy="252"
            rx="30"
            ry="24"
            className="fill-ink/45"
            filter="url(#about-shadow)"
            data-layer="paint"
            style={apart(0, 10)}
          />
          <circle cx="240" cy="223" r="34" fill="url(#about-sphere)" data-layer="paint" style={apart(0, -12)} />
          <g className="fill-ink" textAnchor="middle">
            <text
              x="112"
              y="160"
              className="font-display text-[20px] font-medium tracking-[-0.03em]"
              data-layer="paint"
              style={apart(-14, -8)}
            >
              {d.technology}
            </text>
            <text
              x="368"
              y="160"
              className="font-display text-[20px] font-medium tracking-[-0.03em]"
              data-layer="paint"
              style={apart(14, -8)}
            >
              {d.design}
            </text>
            <text
              x="240"
              y="376"
              className="font-serif text-[27px] font-light italic"
              data-layer="paint"
              style={apart(0, 16)}
            >
              {d.curiosity}
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-6 border-t border-ink/10 pt-3 font-mono text-[9.5px] leading-relaxed tracking-[0.12em] text-taupe-text uppercase">
        <span>{copy.figure[0]}</span>
        <span className="text-right">{copy.figure[1]}</span>
      </figcaption>
    </figure>
  )
}

/** Timeline node: fills up as the work moves from understanding to building. */
function StepNode({ progress, className }: { progress: number; className: string }) {
  return (
    <span
      className={`absolute size-[11px] rounded-full border border-ink ${className}`}
      style={{
        background:
          progress < 1 ? `conic-gradient(var(--color-ink) ${progress * 100}%, var(--color-paper) 0)` : 'var(--color-ink)',
      }}
      aria-hidden="true"
    />
  )
}

/**
 * Vertical line below lg; a continuous descending stair from lg up. The line
 * draws with the scroll. Text only fades in, so reading is never tied to it.
 */
function Process({ copy }: { copy: AboutCopy['process'] }) {
  const ref = useRef<HTMLOListElement>(null)
  useScrollVar(ref, '--draw', draw)
  return (
    <ol ref={ref} className="lg:grid lg:grid-cols-4">
      {copy.steps.map((step, i) => {
        const last = i === copy.steps.length - 1
        // each step owns a quarter of the stair: first the riser, then the tread
        const from = i / copy.steps.length
        const to = (i + 1) / copy.steps.length
        const tread = i === 0 ? from : from + (to - from) * 0.15
        return (
          <li key={i} className={DROP[i]}>
            <div className={`relative pl-9 md:pl-12 lg:pt-[33px] lg:pb-0 lg:pl-0 ${last ? '' : 'pb-11 md:pb-12 lg:pr-8'}`}>
              <span
                className="absolute inset-x-0 top-0 hidden h-px origin-left bg-ink/25 lg:block"
                data-layer="paint"
                style={drawn('X', tread, to)}
                aria-hidden="true"
              />
              {!last && (
                <span
                  className="absolute top-[7px] bottom-[-7px] left-[5px] w-px origin-top bg-ink/25 lg:hidden"
                  data-layer="paint"
                  style={drawn('Y', i / (copy.steps.length - 1), (i + 1) / (copy.steps.length - 1))}
                  aria-hidden="true"
                />
              )}
              {i > 0 && (
                <span
                  className="absolute -top-[47px] left-0 hidden h-12 w-px origin-top bg-ink/25 lg:block"
                  data-layer="paint"
                  style={drawn('Y', from, tread)}
                  aria-hidden="true"
                />
              )}
              <StepNode
                progress={(i + 1) / copy.steps.length}
                className="top-[7px] left-0 lg:-top-[5px] lg:-left-[5px]"
              />

              <Reveal
                delay={i * 120}
                className="md:max-lg:grid md:max-lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:max-lg:gap-x-6"
              >
                <h4 className="flex items-baseline gap-4 font-display text-[clamp(1.5rem,7vw,1.75rem)] leading-none font-medium tracking-[-0.03em] uppercase lg:block lg:text-[clamp(1.5rem,2.1vw,1.875rem)]">
                  <span className="font-mono text-[11px] font-normal tracking-[0.12em] text-charcoal lg:mb-5 lg:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>{' '}
                  {step.title}
                </h4>
                <p className="mt-4 max-w-[22rem] text-[15px] leading-[1.65] text-charcoal md:max-lg:mt-0 lg:max-w-[17rem]">
                  {step.text}
                </p>
              </Reveal>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default function About() {
  const { lang } = useLang()
  const c = about[lang]

  return (
    // Expertise's bottom padding already provides the gap above, so no top padding here.
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="relative scroll-mt-16 pb-28 md:scroll-mt-24 md:pb-36 lg:pb-44"
    >
      <div className={container}>
        {/* ── A. Introduction ─────────────────── */}
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-charcoal uppercase md:text-[11px]">
            <span className="text-taupe-text">(04)</span>
            <span className="h-px w-8 bg-ink/30 md:w-12" data-draw />
            <span>{c.meta}</span>
          </div>
        </Reveal>

        <StaggerReveal
          as="h2"
          variant="line"
          delay={80}
          id="about-title"
          className="mt-7 font-display text-[clamp(1.75rem,8.9vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink md:mt-9 lg:text-[clamp(3.5rem,6vw,5.75rem)]"
        >
          {c.headline.map((l) =>
            l.serif ? (
              <Line
                key={l.text}
                className="mt-[0.14em] pr-1 text-right font-serif text-[1.45em] leading-[0.86] font-light tracking-[-0.025em] text-charcoal italic md:pl-[1.6em] md:text-left lg:pl-[2.6em]"
              >
                {l.text}
              </Line>
            ) : (
              <Line key={l.text}>
                {l.text}{' '}
              </Line>
            ),
          )}
        </StaggerReveal>

        {/* ── B. Figure, biography, profile ───── */}
        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-20 lg:mt-28">
          <Reveal className="col-span-12 md:col-span-8 lg:sticky lg:top-12 lg:col-span-5 lg:self-start" delay={80}>
            <Intersection copy={c} />
          </Reveal>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal delay={140}>
              <p className="font-display text-[clamp(1.375rem,5.8vw,1.75rem)] leading-[1.3] tracking-[-0.025em] text-ink lg:text-[clamp(1.625rem,2.2vw,2rem)]">
                {c.lead.before}
                <span className="font-serif text-[1.14em] leading-none tracking-[-0.01em] whitespace-nowrap italic">{c.lead.name}</span>
                {c.lead.after}
              </p>
              <div className="mt-8 max-w-[34rem] space-y-5 text-[15px] leading-[1.7] text-charcoal md:text-[16px]">
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-14 lg:mt-20" delay={80}>
              <h3 className="font-mono text-[10px] tracking-[0.16em] text-charcoal uppercase">— {c.factsLabel}</h3>
              <StaggerReveal as="dl" delay={80} className="mt-3 border-t border-ink/15">
                {c.facts.map(([k, v]) => (
                  <div key={k} className="grid gap-x-6 gap-y-1.5 border-b border-ink/10 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-charcoal uppercase">{k}</dt>
                    <dd className="font-display text-[17px] leading-snug tracking-[-0.015em] text-ink md:text-[18px]">{v}</dd>
                  </div>
                ))}
              </StaggerReveal>
            </Reveal>
          </div>
        </div>

        {/* ── C. Working approach ─────────────── */}
        <div className="mt-24 md:mt-32 lg:mt-40">
          <Reveal>
            <h3 className="font-serif text-[clamp(2.25rem,10vw,3.5rem)] leading-none font-light tracking-[-0.02em] text-charcoal italic">
              {c.process.title}
            </h3>
          </Reveal>
          <div className="mt-12 md:mt-14 lg:mt-16">
            <Process copy={c.process} />
          </div>
        </div>
      </div>
    </section>
  )
}
