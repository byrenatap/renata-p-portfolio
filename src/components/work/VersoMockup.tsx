import { useEffect, useRef, useState } from 'react'
import type { WorkCopy } from '../../content/work'
import { useScrollVar } from '../../motion/hooks'
import { drift } from '../../motion/layers'
import { view } from '../../motion/scroll'

const DESIGN_W = 1000
const DESIGN_H = 660

/** Scroll depth of the two floating panels; their callouts move with them. */
const DETAIL_DEPTH = 30
const WORKFLOW_DEPTH = 18

/** Avatar mark per specialist — same tone in sidebar and task cards. */
function SpecialistMark({ index, size }: { index: 0 | 1; size: number }) {
  return (
    <span
      className={`shrink-0 rounded-full bg-gradient-to-br ${index === 0 ? 'from-paper to-silver' : 'from-stone to-taupe'}`}
      style={{ width: size, height: size }}
    />
  )
}

/** Small lettered callout, keyed to the legend under the stage. */
function Callout({ letter, x, y, depth }: { letter: string; x: number; y: number; depth?: number }) {
  return (
    <span
      className="absolute z-20 flex size-[22px] items-center justify-center rounded-full bg-paper font-mono text-[10px] text-ink shadow-[0_0_0_1px_rgb(23_23_23/0.85)]"
      data-layer={depth ? true : undefined}
      style={{ left: x, top: y, ...(depth ? drift(depth) : null) }}
    >
      {letter}
    </span>
  )
}

/**
 * Illustrative interface study for Verso AI, drawn at a fixed design size
 * and scaled to the stage. On narrow stages it crops to the left 600px
 * (specialists, board, workflow) instead of shrinking everything.
 */
export default function VersoMockup({ copy }: { copy: WorkCopy['verso'] }) {
  const m = copy.mock
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useScrollVar(ref, '--view', view)

  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const narrow = w > 0 && w < 560
  const visibleW = narrow ? 600 : DESIGN_W
  const scale = w ? w / visibleW : 0

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden border border-ink/10 bg-stone/40"
      style={{
        height: w ? DESIGN_H * scale : undefined,
        aspectRatio: w ? undefined : `${DESIGN_W} / ${DESIGN_H}`,
        backgroundImage:
          'linear-gradient(to right, rgb(23 23 23 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.05) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
      aria-hidden="true"
    >
      <span className="absolute -top-px -left-px z-30 size-3 border-t border-l border-ink/40" />
      <span className="absolute -right-px -bottom-px z-30 size-3 border-r border-b border-ink/40" />

      {scale > 0 && (
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})` }}
        >
          {/* Stage labels */}
          <span className="absolute top-[22px] left-[40px] font-mono text-[10px] tracking-[0.14em] text-taupe uppercase">
            {m.studyLabel}
          </span>
          <span className="absolute top-[22px] right-[40px] font-mono text-[10px] tracking-[0.14em] text-taupe uppercase">
            {m.mockLabel}
          </span>

          {/* ── App window (dark) ───────────────── */}
          <div className="absolute top-[56px] left-[40px] flex h-[500px] w-[780px] flex-col overflow-hidden rounded-[10px] border border-paper/10 bg-[#161616] text-paper shadow-[0_50px_80px_-40px_rgb(23_23_23/0.7)]">
            <div className="flex h-[38px] shrink-0 items-center gap-4 border-b border-paper/[0.07] px-4">
              <div className="flex gap-[6px]">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-[9px] rounded-full bg-paper/15" />
                ))}
              </div>
              <span className="font-display text-[13px] font-medium tracking-[-0.02em]">
                Verso <span className="font-serif text-[15px] font-light italic">ai</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.04em] text-paper/40">{m.crumb}</span>
              <div className="ml-auto flex gap-2">
                <span className="h-[18px] w-[18px] rounded-[4px] border border-paper/12" />
                <span className="h-[18px] w-[18px] rounded-[4px] border border-paper/12" />
              </div>
            </div>

            <div className="flex min-h-0 flex-1">
              {/* Sidebar */}
              <aside className="flex w-[184px] shrink-0 flex-col border-r border-paper/[0.07] bg-[#1b1b1b] px-3 py-4">
                <div className="flex items-center justify-between px-2 font-mono text-[9px] tracking-[0.16em] text-paper/40 uppercase">
                  <span>{m.specialists}</span>
                  <span>{m.specialistCount}</span>
                </div>
                <ul className="mt-2.5 space-y-1">
                  {m.specialists2.map((name, i) => (
                    <li
                      key={name}
                      className={`flex h-[40px] items-center gap-2.5 rounded-[6px] px-2 text-[12px] ${i === 0 ? 'bg-paper/[0.07] text-paper' : 'text-paper/70'}`}
                    >
                      <SpecialistMark index={i as 0 | 1} size={20} />
                      {name}
                    </li>
                  ))}
                </ul>
                <span className="mt-7 px-2 font-mono text-[9px] tracking-[0.16em] text-paper/40 uppercase">{m.flows}</span>
                <ul className="mt-2 space-y-[2px]">
                  {m.flowItems.map((f) => (
                    <li key={f} className="flex h-[30px] items-center px-2 text-[11.5px] text-paper/60">
                      {f}
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Board */}
              <div className="flex min-w-0 flex-1 flex-col px-5 py-4">
                <div className="flex items-end justify-between border-b border-paper/[0.07] pb-3">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-paper/40 uppercase">{m.flowLabel}</span>
                    <div className="mt-1 font-display text-[21px] leading-none font-medium tracking-[-0.03em]">{m.title}</div>
                  </div>
                  <div className="flex gap-5 text-[11px]">
                    {m.tabs.map((t, i) => (
                      <span key={t} className={`relative ${i === 0 ? 'text-paper' : 'text-paper/45'}`}>
                        {t}
                        {i === 0 && <span className="absolute -bottom-[13px] left-0 h-px w-full bg-paper" />}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid flex-1 grid-cols-3 gap-3">
                  {m.columns.map((col, ci) => (
                    <div key={col} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-paper/45 uppercase">
                        <span className={`size-[5px] rounded-full ${ci === 1 ? 'bg-paper' : 'bg-paper/30'}`} />
                        {col}
                      </div>
                      {m.cards[ci].map((card, k) => {
                        const active = ci === 1 && k === 0
                        return (
                          <div
                            key={card.title}
                            className={`rounded-[7px] border p-3 ${active ? 'border-paper/60 bg-[#232323]' : 'border-paper/[0.08] bg-[#1f1f1f]'}`}
                          >
                            <div className="text-[11.5px] leading-snug text-paper/90">{card.title}</div>
                            <div className="mt-2.5 space-y-[4px]">
                              <div className="h-[3px] w-[85%] rounded-full bg-paper/[0.08]" />
                              <div className="h-[3px] w-[60%] rounded-full bg-paper/[0.08]" />
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                              <span className="rounded-full border border-paper/15 px-2 py-[2px] font-mono text-[8.5px] text-paper/60">
                                {m.specialists2[card.role]}
                              </span>
                              <SpecialistMark index={card.role} size={14} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Task detail (light) ─────────────── */}
          <div
            data-layer
            style={drift(DETAIL_DEPTH)}
            className="absolute top-[108px] left-[700px] w-[272px] rounded-[9px] border border-ink/10 bg-paper-light p-[18px] text-ink shadow-[0_40px_60px_-30px_rgb(23_23_23/0.45)]"
          >
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-taupe uppercase">
              {m.task}
              <span className="text-[12px] leading-none text-ink/40">×</span>
            </div>
            <div className="mt-2 font-display text-[18px] leading-tight font-medium tracking-[-0.03em]">{m.taskTitle}</div>
            <dl className="mt-4 space-y-[6px] border-t border-ink/10 pt-3">
              {m.taskMeta.map(([k, v]) => (
                <div key={k} className="flex justify-between font-mono text-[9.5px] tracking-[0.04em]">
                  <dt className="text-taupe">{k}</dt>
                  <dd className="text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t border-ink/10 pt-3">
              <span className="font-mono text-[9px] tracking-[0.16em] text-taupe uppercase">{m.steps}</span>
              <ul className="mt-2 space-y-[7px]">
                {m.stepItems.map((s, i) => (
                  <li key={s} className="flex items-center gap-2.5 text-[11.5px] text-charcoal">
                    <span
                      className={`flex size-[13px] items-center justify-center rounded-[3px] border ${i === 0 ? 'border-ink bg-ink text-paper' : 'border-ink/25'}`}
                    >
                      {i === 0 && (
                        <svg viewBox="0 0 10 10" className="size-[8px]" fill="none">
                          <path d="M2 5.2 4 7.2 8 2.8" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      )}
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 border-t border-ink/10 pt-3">
              <span className="font-mono text-[9px] tracking-[0.16em] text-taupe uppercase">{m.note}</span>
              <p className="mt-1.5 font-serif text-[15px] leading-snug text-charcoal italic">{m.noteText}</p>
            </div>
          </div>

          {/* ── Workflow (light) ─────────────────── */}
          <div
            data-layer
            style={drift(WORKFLOW_DEPTH)}
            className="absolute top-[478px] left-[110px] w-[530px] rounded-[9px] border border-ink/10 bg-paper-light px-5 pt-4 pb-5 text-ink shadow-[0_40px_60px_-30px_rgb(23_23_23/0.45)]"
          >
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-taupe uppercase">
              <span>{m.workflow}</span>
              <span className="tracking-[0.06em] normal-case">{m.workflowRoute}</span>
            </div>
            <div className="mt-5 flex items-center">
              {m.nodes.map((n, i) => (
                <div key={n} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-start gap-1.5">
                    <span
                      className={`flex h-[28px] items-center rounded-full border px-3 text-[11px] whitespace-nowrap ${
                        i < 1 ? 'border-ink/70 text-ink' : i === 1 ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-taupe'
                      }`}
                    >
                      {n}
                    </span>
                    <span className="pl-3 font-mono text-[8.5px] text-taupe">0{i + 1}</span>
                  </div>
                  {i < m.nodes.length - 1 && (
                    <span className={`mx-1.5 mb-[18px] h-px flex-1 ${i < 1 ? 'bg-ink/60' : 'bg-ink/15'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Callout letter="A" x={30} y={122} />
          <Callout letter="B" x={232} y={190} />
          <Callout letter="C" x={960} y={96} depth={DETAIL_DEPTH} />
          <Callout letter="D" x={98} y={466} depth={WORKFLOW_DEPTH} />
        </div>
      )}
    </div>
  )
}
