import { contact } from '../content/contact'
import { NAV_LINKS } from '../content/navigation'
import { useLang } from '../i18n'
import { ArrowDown } from './Icons'
import Reveal from './Reveal'

/** Closes the dark Contact band; same background so the two read as one. */
export default function Footer() {
  const { lang, t } = useLang()
  const c = contact[lang].footer

  return (
    <footer className="relative bg-ink text-paper shadow-[0_-1px_0_var(--color-ink)]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <Reveal
          variant="fade"
          eager
          className="flex flex-col gap-x-10 gap-y-6 border-t border-paper/15 py-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <nav aria-label={c.navLabel}>
            <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8">
              {NAV_LINKS.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={n.href}
                    className="group flex min-h-11 items-center gap-2 text-[13.5px] text-paper/75 transition-colors hover:text-paper"
                  >
                    <span className="font-mono text-[9.5px] text-paper/60" aria-hidden="true">
                      {n.id}
                    </span>
                    <span className="relative">
                      {t.nav[i]}
                      <span className="wipe -bottom-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-x-8 text-[13.5px] text-paper/75">
            <span className="whitespace-nowrap">© {new Date().getFullYear()} Renata P.</span>
            <a
              href="#inicio"
              className="group flex min-h-11 items-center gap-2.5 whitespace-nowrap transition-colors hover:text-paper"
            >
              {c.top}
              <span className="transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5">
                <ArrowDown className="size-3.5 rotate-180" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
