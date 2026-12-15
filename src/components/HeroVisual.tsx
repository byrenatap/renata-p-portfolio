import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { usePointerVars, useScrollVar } from '../motion/hooks'
import { leave } from '../motion/scroll'

/**
 * Places a layer in depth. Nearer layers answer more to the pointer (--mx, --my)
 * and lift further as the Hero scrolls away (--leave); at rest both are 0 and
 * every layer sits exactly where its classes put it.
 */
const layer = (z: number, depth: number, order: number) =>
  ({
    transform: `translateZ(${z}px) translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0)`,
    translate: `0 calc(var(--leave, 0) * var(--parallax) * ${-depth * 4}px)`,
    '--from': `${28 + order * 14}px`,
    animationDelay: `${260 + order * 90}ms`,
  }) as CSSProperties

const LAYER = 'animate-assemble transition-[transform] duration-700 ease-editorial'

/**
 * Illustrative composition — a layered "workbench" of canvas, browser,
 * code and type specimen. Abstract by design: not a client project.
 *
 * Layout logic: the canvas defines the frame; the browser hangs from its
 * left edge; specimen and code share one top line (58%) and overlap the
 * browser's lower edge; the sphere marks the canvas's top-right corner.
 */
export default function HeroVisual() {
  const { t } = useLang()
  const figureRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useScrollVar(figureRef, '--leave', leave)
  usePointerVars(stageRef)

  return (
    <figure ref={figureRef} className="relative w-full">
      <div
        ref={stageRef}
        data-layer
        aria-hidden="true"
        className="relative aspect-square w-full [--tilt-x:4deg] [--tilt-y:-5deg] [perspective:2200px] lg:aspect-[1/0.98] lg:[--tilt-x:6deg] lg:[--tilt-y:-11deg]"
        style={{
          translate: '0 calc(var(--leave, 0) * var(--parallax) * -40px)',
          scale: 'calc(1 - var(--leave, 0) * var(--parallax) * 0.06)',
          opacity: 'calc(1 - var(--leave, 0) * var(--parallax) * 0.65)',
        }}
      >
        <div
          data-layer
          className="absolute inset-0 transition-transform duration-700 ease-editorial [transform-style:preserve-3d]"
          style={{
            transform:
              'rotateX(calc(var(--tilt-x) - var(--my, 0) * 2.5deg)) rotateY(calc(var(--tilt-y) + var(--mx, 0) * 3.5deg))',
          }}
        >
          {/* 1 — Canvas / artboard */}
          <div
            data-layer
            className={`${LAYER} absolute top-0 right-0 bottom-[12%] left-[8%] border border-ink/10 bg-stone/40 lg:bottom-[14%] lg:left-[10%]`}
            style={{
              ...layer(-40, -3, 0),
              backgroundImage:
                'linear-gradient(to right, rgb(23 23 23 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.05) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            <span className="absolute top-3 left-4 font-mono text-[9px] tracking-[0.14em] text-taupe uppercase">
              Canvas — 12 col
            </span>
            <span className="absolute -top-px -left-px size-3 border-t border-l border-ink/40" />
            <span className="absolute -right-px -bottom-px size-3 border-r border-b border-ink/40" />
          </div>

          {/* 2 — Browser window */}
          <div
            data-layer
            className={`${LAYER} absolute top-[9%] left-0 h-[50%] w-[88%] overflow-hidden rounded-[6px] border border-ink/12 bg-paper-light shadow-[0_30px_60px_-30px_rgb(23_23_23/0.35),0_2px_6px_rgb(23_23_23/0.05)] sm:w-[80%] lg:top-[12%] lg:h-[52%] lg:w-[78%]`}
            style={layer(20, 1, 1)}
          >
            <div className="flex h-7 items-center gap-3 border-b border-ink/8 px-3">
              <div className="flex gap-1.5">
                <span className="size-[7px] rounded-full border border-ink/20" />
                <span className="size-[7px] rounded-full border border-ink/20" />
                <span className="size-[7px] rounded-full bg-ink/20" />
              </div>
              <div className="mx-auto flex h-4 w-1/2 items-center justify-center truncate rounded-full bg-ink/[0.045] font-mono text-[8px] tracking-[0.06em] text-taupe">
                estudo / 01
              </div>
              <span className="w-[27px]" />
            </div>

            <div className="grid h-[calc(100%-1.75rem)] grid-cols-12 gap-[5%] p-[6%]">
              <div className="col-span-7 flex min-w-0 flex-col">
                <span className="font-mono text-[7.5px] tracking-[0.16em] text-taupe uppercase">( 01 )</span>
                <div className="mt-[9%] font-display text-[clamp(20px,3.1vw,38px)] leading-[0.9] font-medium tracking-[-0.05em] text-ink">
                  Forma
                  <br />
                  <span className="font-serif font-light italic tracking-[-0.02em] text-charcoal">&amp; função</span>
                </div>
                <div className="mt-[10%] space-y-[5px]">
                  <div className="h-[3px] w-[92%] rounded-full bg-stone" />
                  <div className="h-[3px] w-[74%] rounded-full bg-stone" />
                </div>
                <span className="mt-[10%] h-3.5 w-14 rounded-full bg-ink" />
              </div>
              <div className="relative col-span-5 overflow-hidden rounded-[3px] bg-gradient-to-b from-[#e7e6e3] via-silver/70 to-charcoal/70">
                <div className="absolute inset-x-[16%] top-[18%] bottom-0 rounded-t-full border border-paper-light/80 bg-gradient-to-b from-paper-light/90 to-stone/40" />
              </div>
            </div>
          </div>

          {/* 3 — Type & palette specimen (shares top line with code panel) */}
          <div
            data-layer
            className={`${LAYER} absolute top-[56%] left-[3%] w-[33%] rounded-[5px] border border-ink/10 bg-paper-light p-2.5 shadow-[0_24px_40px_-24px_rgb(23_23_23/0.35)] sm:w-[30%] sm:p-3 lg:top-[58%]`}
            style={layer(45, 4, 2)}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[20px] leading-none font-medium tracking-[-0.04em] sm:text-[26px]">Aa</span>
              <span className="font-serif text-[23px] leading-none font-light italic sm:text-[30px]">Aa</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1">
              {['#171717', '#343434', '#8B8175', '#AAAEB3', '#D4D0C8', '#F4F2ED'].map((c) => (
                <span key={c} className="aspect-square rounded-[2px] border border-ink/10" style={{ background: c }} />
              ))}
            </div>
          </div>

          {/* 4 — Code panel */}
          <div
            data-layer
            className={`${LAYER} absolute top-[56%] right-0 w-[60%] overflow-hidden rounded-[6px] bg-ink text-paper shadow-[0_40px_70px_-30px_rgb(23_23_23/0.6)] sm:w-[56%] lg:top-[58%] lg:w-[54%]`}
            style={layer(70, 6, 3)}
          >
            <div className="border-b border-paper/10 px-3 py-2 font-mono text-[8.5px] tracking-[0.08em] text-paper/80 sm:text-[9.5px]">
              hero.tsx
            </div>
            <pre className="overflow-hidden px-3 py-3 font-mono text-[9.5px] leading-[1.75] sm:text-[11px]">
              <code>
                <Line n="01">
                  <span className="text-silver">&lt;</span>Hero
                </Line>
                <Line n="02">
                  {'  '}
                  <span className="text-[#c9bfb1]">tone</span>
                  <span className="text-silver">=</span>
                  <span className="font-serif text-[1.15em] text-stone italic">"editorial"</span>
                </Line>
                <Line n="03">
                  {'  '}
                  <span className="text-[#c9bfb1]">grid</span>
                  <span className="text-silver">={'{'}</span>12<span className="text-silver">{'}'}</span>
                </Line>
                <Line n="04">
                  <span className="text-silver">/&gt;</span>
                  <span className="ml-0.5 inline-block h-[1.1em] w-[6px] translate-y-[2px] animate-pulse bg-paper/80 [animation-iteration-count:2]" />
                </Line>
              </code>
            </pre>
          </div>

          {/* 5 — Silver sphere: the single 3D accent, on the canvas corner */}
          <div
            data-layer
            className={`${LAYER} absolute top-[3%] right-[5%] aspect-square w-[18%] lg:w-[16%]`}
            style={layer(110, 10, 4)}
          >
            <div
              className="absolute inset-0 rounded-full shadow-[0_24px_40px_-14px_rgb(23_23_23/0.45)]"
              style={{
                background:
                  'radial-gradient(circle at 32% 26%, #ffffff 0%, #eceded 14%, #c3c6ca 38%, #8f9398 62%, #4a4c50 86%, #343434 100%)',
              }}
            />
          </div>

          {/* 6 — Collaborative cursor, resting on the image plate */}
          <div
            data-layer
            className={`${LAYER} absolute top-[34%] left-[55%] hidden items-start sm:flex lg:top-[36%]`}
            style={layer(120, 13, 5)}
          >
            <svg viewBox="0 0 14 16" className="h-4 w-3.5" aria-hidden="true">
              <path d="M1 1 13 7.2 7.4 8.6 4.6 14.6Z" fill="#171717" stroke="#F4F2ED" strokeWidth="1" />
            </svg>
            <span className="mt-3 -ml-0.5 rounded-full bg-ink px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-paper">
              Renata
            </span>
          </div>
        </div>
      </div>

      <figcaption className="mt-6 flex animate-rise items-start justify-between gap-6 border-t border-ink/10 pt-3 font-mono text-[9.5px] leading-relaxed tracking-[0.12em] text-taupe-text uppercase max-[359px]:text-charcoal lg:max-xl:text-charcoal lg:mt-4"
        style={{ animationDelay: '700ms' }}
      >
        <span>{t.figure[0]}</span>
        <span className="text-right">{t.figure[1]}</span>
      </figcaption>
    </figure>
  )
}

function Line({ n, children }: { n: string; children: ReactNode }) {
  return (
    <span className="block">
      <span className="mr-3 text-paper/25 select-none">{n}</span>
      {children}
    </span>
  )
}
