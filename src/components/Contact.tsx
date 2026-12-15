import { useRef } from 'react'
import { channels, primaryChannel, type Channel } from '../config/contact'
import { contact, type ContactCopy } from '../content/contact'
import { useLang } from '../i18n'
import { useMagnetic, useScrollVar } from '../motion/hooks'
import { DarkSurface, drift } from '../motion/layers'
import { view } from '../motion/scroll'
import { ArrowSwap, ArrowUpRight } from './Icons'
import Reveal, { Line, StaggerReveal } from './Reveal'

const container = 'mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14'

/** Profiles open in a new tab; mailto: stays in place. */
const linkProps = (c: Channel) => (c.id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })

function NewTabHint({ channel, label }: { channel: Channel; label: string }) {
  return channel.id === 'email' ? null : <span className="sr-only"> ({label})</span>
}

/** Opens the first configured channel; with none, points back to the work instead of faking a link. */
function MainAction({ copy }: { copy: ContactCopy }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useMagnetic(ref)
  const className =
    'group inline-flex h-16 w-full items-center justify-between gap-8 rounded-full bg-paper pr-2.5 pl-7 text-[15px] font-medium text-ink transition-[background-color,translate] duration-(--motion-fast) ease-editorial hover:bg-stone focus-visible:outline-paper focus-visible:outline-offset-4 sm:w-auto'
  const arrow = (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 ease-editorial group-hover:-rotate-45">
      <ArrowSwap />
    </span>
  )

  if (!primaryChannel?.href) {
    return (
      <>
        <a ref={ref} href="#projetos" className={className}>
          {copy.noneCta}
          {arrow}
        </a>
        <p className="mt-5 flex items-start gap-3 text-[13.5px] text-paper/70">
          <span className="mt-[0.5em] size-[7px] shrink-0 rounded-full border border-paper/50" aria-hidden="true" />
          {copy.noneNote}
        </p>
      </>
    )
  }
  return (
    <a ref={ref} href={primaryChannel.href} className={className} {...linkProps(primaryChannel)}>
      <span>
        {copy.cta[primaryChannel.id]}
        <NewTabHint channel={primaryChannel} label={copy.newTab} />
      </span>
      {arrow}
    </a>
  )
}

/** A real link when configured; otherwise plain status text with no pointer or hover. */
function ChannelRow({ channel, copy }: { channel: Channel; copy: ContactCopy }) {
  const name = copy.channels[channel.id]
  const row = 'flex min-h-[4.25rem] items-center gap-5 py-4'
  const title = 'shrink-0 font-display text-[clamp(1.25rem,5.6vw,1.625rem)] leading-none font-medium tracking-[-0.03em]'

  if (!channel.href) {
    return (
      <div className={`${row} justify-between`}>
        <span className={`${title} text-paper/60`}>{name}</span>
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-paper/60 uppercase">
          <span className="size-[7px] rounded-full border border-paper/50" aria-hidden="true" />
          {copy.pending}
        </span>
      </div>
    )
  }
  return (
    <a href={channel.href} className={`group relative ${row}`} {...linkProps(channel)}>
      <span className={`${title} transition-[translate] duration-500 ease-editorial group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5`}>
        {name}
      </span>
      <span className="ml-auto min-w-0 truncate text-[13.5px] text-paper/70 transition-colors group-hover:text-paper">
        {channel.display}
      </span>
      <NewTabHint channel={channel} label={copy.newTab} />
      <ArrowUpRight className="size-4 shrink-0 text-paper/60 transition-[transform,color] duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper" />
      <span className="wipe -bottom-px" aria-hidden="true" />
    </a>
  )
}

export default function Contact() {
  const { lang } = useLang()
  const c = contact[lang]
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref, '--view', view)

  return (
    <section ref={ref} id="contato" aria-labelledby="contact-title" className="relative isolate overflow-hidden text-paper">
      <DarkSurface>
        {/* The Hero's silver sphere, returned at full scale and almost in shadow. */}
        <div
          className="pointer-events-none absolute -top-[16vw] -right-[34vw] aspect-square w-[92vw] rounded-full md:-right-[18vw] md:w-[64vw] lg:-top-[6rem] lg:right-[max(-10rem,calc(50%-50rem))] lg:w-[min(52vw,48rem)]"
          data-layer
          style={{
            ...drift(-90),
            background:
              'radial-gradient(circle at 70% 18%, #6b6d71 0%, #4a4c50 12%, #343434 30%, #232323 54%, #1a1a1a 74%, #171717 92%)',
          }}
        />
      </DarkSurface>

      <div className={`${container} relative pt-24 pb-20 md:pt-32 md:pb-28 lg:pt-40 lg:pb-32`}>
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.16em] text-paper/80 uppercase md:text-[11px]">
            <span className="text-silver">(05)</span>
            <span className="h-px w-8 bg-paper/35 md:w-12" data-draw />
            <span>{c.meta}</span>
          </div>
        </Reveal>

        <StaggerReveal
          as="h2"
          variant="line"
          delay={80}
          id="contact-title"
          className="mt-9 font-display text-[clamp(1.75rem,11vw,8.25rem)] leading-[0.92] font-medium tracking-[-0.05em] md:mt-12 lg:text-[clamp(5.5rem,9.2vw,8.25rem)]"
        >
          {c.headline.map((l) =>
            l.serif ? (
              <Line
                key={l.text}
                className="font-serif text-[1.1em] leading-[0.92] font-light tracking-[-0.03em] text-stone italic lg:pl-[0.9em]"
              >
                {/* padding inside the line, so mask and text slide by the same height */}
                <span className="block pb-[0.1em]">{l.text} </span>
              </Line>
            ) : (
              <Line key={l.text}>
                {l.text}{' '}
              </Line>
            ),
          )}
        </StaggerReveal>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-20 lg:mt-28">
          <Reveal className="col-span-12 md:col-span-9 lg:col-span-5" delay={120}>
            <p className="max-w-[29rem] text-[16px] leading-[1.65] text-paper/80 md:text-[17px]">{c.support}</p>
            <div className="mt-10">
              <MainAction copy={c} />
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7" delay={180}>
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-paper/70 uppercase">— {c.channelsLabel}</h3>
            <StaggerReveal as="ul" delay={160} className="mt-3 border-t border-paper/20">
              {channels.map((channel) => (
                <li key={channel.id} className="border-b border-paper/15">
                  <ChannelRow channel={channel} copy={c} />
                </li>
              ))}
            </StaggerReveal>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
