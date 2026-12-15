import { useLang } from '../i18n'
import HeroVisual from './HeroVisual'
import { ArrowDown, ArrowSwap, ArrowUpRight } from './Icons'
import { Line } from './Reveal'

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  const { lang, t } = useLang()

  return (
    <section id="inicio" className="relative">
      {/* Vertical edition mark in the outer margin */}
      <div className="pointer-events-none absolute top-1/2 left-4 hidden -translate-y-1/2 xl:block 2xl:left-8">
        <span className="block -rotate-180 font-mono text-[9.5px] tracking-[0.3em] text-taupe-text uppercase [writing-mode:vertical-rl]">
          {t.edition}
        </span>
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col px-5 md:px-10 lg:min-h-[min(calc(100svh-5rem),52rem)] lg:px-14">
        <div className="grid flex-1 grid-cols-12 gap-x-6 pt-10 md:pt-14 lg:pt-[clamp(2rem,5.5vh,4rem)]">
          {/* ── Content ───────────────────────────── */}
          <div className="col-span-12 flex min-w-0 flex-col lg:col-span-7">
            {/* Identification */}
            <div className="flex animate-rise items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-charcoal uppercase md:text-[11px]">
              <span className="text-taupe-text">(01)</span>
              <span className="h-px w-8 shrink-0 bg-ink/30 md:w-12" />
              <span>{t.role}</span>
            </div>

            {/* Headline */}
            <h1
              key={lang}
              className="mt-6 font-display text-[clamp(2.5rem,13vw,5.25rem)] leading-[0.92] font-medium tracking-[-0.045em] text-ink md:mt-8 lg:text-[clamp(3.75rem,6.4vw,6rem)]"
            >
              {t.headline.map((line, i) =>
                line.serif ? (
                  <Line
                    key={i}
                    className="animate-line pr-1 text-right font-serif text-[1.12em] leading-[0.86] font-light tracking-[-0.02em] text-charcoal italic md:pl-[1.15em] md:text-left"
                    style={delay(80 + i * 90)}
                  >
                    {line.text}
                  </Line>
                ) : line.end ? (
                  <Line key={i} className="animate-line" style={delay(80 + i * 90)}>
                    <span className="flex items-end gap-x-5 max-lg:flex-wrap md:gap-x-6">
                      <span className="max-lg:min-w-0">
                        {line.text}
                        <span className="text-taupe">.</span>
                      </span>
                      <span className="mb-[0.4em] hidden items-center gap-2 font-mono text-[10.5px] font-normal tracking-[0.14em] whitespace-nowrap text-taupe-text uppercase sm:flex">
                        <span className="h-px w-8 bg-taupe/60" />
                        {t.headlineNote}
                      </span>
                    </span>
                  </Line>
                ) : (
                  // the longest word fills the column on 320px screens; the margin absorbs rounding so it never breaks
                  <Line key={i} className="-mr-1 animate-line" style={delay(80 + i * 90)}>
                    {line.text}
                  </Line>
                ),
              )}
            </h1>

            {/* Supporting copy */}
            <div className="mt-10 animate-rise md:mt-12 lg:mt-[clamp(2.25rem,5vh,3rem)]" style={delay(460)}>
              <span className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-taupe-text uppercase">
                <span className="h-px w-4 bg-taupe/60" />
                {t.introLabel}
              </span>
              <p key={lang} className="max-w-[29rem] text-[15px] leading-[1.65] text-charcoal md:text-[16px]">
                {t.introBefore}
                <span className="font-serif text-[1.18em] text-ink italic">{t.introName}</span>
                {t.introAfter}
              </p>
            </div>

            {/* Actions — always below the copy, flush left */}
            <div
              className="mt-8 flex animate-rise flex-col gap-3 sm:flex-row sm:items-center md:mt-9"
              style={delay(560)}
            >
              <a
                href="#projetos"
                className="group inline-flex h-14 w-full items-center justify-between gap-6 rounded-full bg-ink pr-2 pl-6 text-[14px] font-medium whitespace-nowrap text-paper transition-colors hover:bg-charcoal sm:w-auto"
              >
                {t.ctaPrimary}
                <span className="flex size-10 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 ease-editorial group-hover:-rotate-45">
                  <ArrowSwap />
                </span>
              </a>
              <a
                href="#contato"
                className="group inline-flex h-14 w-full items-center justify-between gap-6 rounded-full border border-ink/15 px-6 text-[14px] font-medium whitespace-nowrap text-ink transition-colors hover:border-ink/60 sm:w-auto"
              >
                {t.ctaSecondary}
                <ArrowUpRight className="size-4 text-taupe transition-all duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
            </div>
          </div>

          {/* ── Visual ────────────────────────────── */}
          <div className="col-span-12 mt-16 min-w-0 md:col-span-10 md:col-start-2 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
            <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
              <HeroVisual />
            </div>
          </div>
        </div>

        {/* ── Editorial footer strip ──────────────── */}
        {/* Stacked on mobile, a ruled 2×2 grid on tablet, one row from lg up. */}
        <div className="mt-14 flex flex-col gap-2 border-t border-ink/10 py-5 font-mono text-[10px] tracking-[0.14em] text-charcoal uppercase md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-0 md:max-lg:py-0 lg:mt-[clamp(1.75rem,4vh,3rem)] lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          {t.strip.map(([k, v], i) => (
            <div
              key={k}
              className={`whitespace-nowrap md:max-lg:py-5 ${i < 2 ? 'md:max-lg:border-b md:max-lg:border-ink/10' : ''} ${
                i === 1 ? 'md:max-lg:border-l md:max-lg:pl-6' : ''
              }`}
            >
              <span className="text-taupe-text">{k} — </span>
              {v}
            </div>
          ))}
          <a href="#projetos" className="group hidden items-center gap-3 whitespace-nowrap md:flex md:max-lg:border-l md:max-lg:border-ink/10 md:max-lg:pl-6">
            <span className="text-taupe-text">01 / 05</span>
            <span className="h-px w-8 bg-ink/25" />
            {t.scroll}
            <ArrowDown className="size-3.5 transition-transform duration-500 ease-editorial group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
