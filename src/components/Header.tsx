import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { NAV_LINKS } from '../content/navigation'
import { useLang, type Lang } from '../i18n'

/** Enlarges the touch target past the visible text without moving anything. */
const HIT_AREA = "relative before:absolute before:content-['']"

function LangSwitch({ dark = false, focusable = true }: { dark?: boolean; focusable?: boolean }) {
  const { lang, setLang: onChange, t } = useLang()
  const base = dark ? 'text-paper/55 hover:text-paper' : 'text-silver-text hover:text-ink'
  const active = dark ? 'text-paper' : 'text-ink'
  return (
    <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em]" role="group" aria-label={t.langLabel}>
      {(['pt', 'en'] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className={dark ? 'text-paper/30' : 'text-stone'} aria-hidden="true">/</span>}
          <button
            type="button"
            onClick={() => onChange(l as Lang)}
            aria-pressed={lang === l}
            lang={l}
            tabIndex={focusable ? undefined : -1}
            className={`${HIT_AREA} group py-2 uppercase transition-colors before:-inset-x-2 before:-inset-y-1.5 ${lang === l ? active : base}`}
          >
            {l}
            {lang !== l && <span className="wipe bottom-1.5" />}
          </button>
        </span>
      ))}
    </div>
  )
}

function Logo() {
  const { t } = useLang()
  return (
    <a
      href="#inicio"
      className={`${HIT_AREA} group inline-flex items-baseline gap-1.5 before:-inset-x-2 before:-inset-y-3`}
      aria-label={t.homeLabel}
    >
      <span className="font-display text-[15px] font-semibold tracking-[0.16em]">RENATA P.</span>
      <span className="font-mono text-[9px] tracking-[0.1em] text-taupe-text">©</span>
    </a>
  )
}

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const NAV = NAV_LINKS.map((n, i) => ({ ...n, label: t.nav[i] }))
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const firstDesktopLinkRef = useRef<HTMLAnchorElement>(null)
  const openRef = useRef(open)
  openRef.current = open

  /** Close and hand focus back to the trigger (not used for nav links, so the page stays at the anchor). */
  const closeMenu = () => {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  /**
   * Nav link: close, let the browser scroll to the anchor, then hand focus to
   * the destination so the next Tab continues from there. Falls back to the
   * trigger when the target doesn't exist.
   */
  const goTo = (href: string) => {
    setOpen(false)
    const target = document.querySelector<HTMLElement>(href)
    if (!target) {
      triggerRef.current?.focus({ preventScroll: true })
      return
    }
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    requestAnimationFrame(() => target.focus({ preventScroll: true }))
  }

  // Lock background scroll while open; move focus into the dialog.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    // Wait a frame so the overlay is no longer visibility:hidden before focusing.
    const raf = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }))
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = overflow
    }
  }, [open])

  // The menu only exists below lg. If it is open when the viewport grows past
  // that, close it and move focus to the first desktop link — the mobile
  // trigger is hidden at this width, so it can't receive focus.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (!mq.matches || !openRef.current) return
      setOpen(false)
      firstDesktopLinkRef.current?.focus({ preventScroll: true })
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Escape closes; Tab cycles within the open dialog.
  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      closeMenu()
      return
    }
    if (e.key !== 'Tab' || !menuRef.current) return
    const items = menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <header className="relative z-30">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-12 items-center gap-x-6 px-5 md:px-10 lg:h-20 lg:px-14">
        <div className="col-span-6 lg:col-span-3">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <nav className="col-span-6 hidden justify-center lg:flex" aria-label={t.navLabel}>
          <ul className="flex items-center gap-5 xl:gap-10">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  ref={i === 0 ? firstDesktopLinkRef : undefined}
                  href={item.href}
                  className="group relative flex items-start gap-1.5 py-2 text-[13.5px] text-ink"
                >
                  <span className="font-mono text-[9px] leading-none text-taupe-text">{item.id}</span>
                  <span className="relative">
                    {item.label}
                    <span className={i === 0 ? 'absolute -bottom-1 left-0 h-px w-full bg-ink' : 'wipe -bottom-1'} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-6 flex items-center justify-end gap-5 lg:col-span-3">
          <span className="hidden items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] text-charcoal uppercase xl:flex">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full [animation-iteration-count:4] bg-taupe/60" />
              <span className="relative size-1.5 rounded-full bg-taupe" />
            </span>
            {t.available}
          </span>
          <span className="hidden h-3.5 w-px bg-ink/15 xl:block" />
          <LangSwitch />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            className={`${HIT_AREA} flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase before:-inset-x-2 before:-inset-y-3.5 lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {t.menu}
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-3 self-end bg-ink" />
            </span>
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="h-px bg-ink/10" />
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.menu}
        inert={!open}
        onKeyDown={onMenuKeyDown}
        className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink px-5 text-paper duration-500 ease-editorial md:px-10 lg:hidden ${
          // Visible immediately on open (so focus can move in); hidden only after the fade-out.
          open ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-16 shrink-0 items-center justify-between">
          <span className="font-display text-[15px] font-semibold tracking-[0.16em]">RENATA P.</span>
          <button
            ref={closeRef}
            type="button"
            onClick={closeMenu}
            className="-mr-2 px-2 py-3 font-mono text-[11px] tracking-[0.14em] uppercase"
            tabIndex={open ? 0 : -1}
          >
            {t.close}
          </button>
        </div>
        <div className="h-px shrink-0 bg-paper/15" />
        <nav className="mt-[clamp(1rem,5.5svh,3rem)] flex-1" aria-label={t.navLabel}>
          <ul className="flex flex-col">
            {NAV.map((item, i) => (
              <li
                key={item.id}
                className={`border-b border-paper/10 ${open ? 'animate-rise' : ''}`}
                style={{ animationDelay: `${80 + i * 60}ms`, animationDuration: 'var(--motion-medium)' }}
              >
                <a
                  href={item.href}
                  onClick={() => goTo(item.href)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-baseline justify-between py-[clamp(0.75rem,2.4svh,1.25rem)]"
                >
                  <span className="font-display text-[clamp(2.25rem,11vw,2.75rem)] leading-none font-medium tracking-[-0.04em]">
                    {i === 1 ? <span className="font-serif font-light italic tracking-[-0.01em]">{item.label}</span> : item.label}
                  </span>
                  <span className="font-mono text-[11px] text-paper/55">{item.id}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between pt-6 pb-8 font-mono text-[10.5px] tracking-[0.12em] text-paper/60 uppercase">
          <span>{t.available}</span>
          <LangSwitch dark focusable={open} />
        </div>
      </div>
    </header>
  )
}
