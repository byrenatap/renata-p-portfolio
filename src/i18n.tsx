import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'pt' | 'en'

type HeadlineLine = { text: string; serif?: boolean; end?: boolean }

const dict = {
  pt: {
    meta: {
      title: 'Renata P. — Web Developer & UI/UX Designer',
      description:
        'Portfólio de Renata P. — Web Developer & UI/UX Designer. Desenvolvimento web, design de interfaces e experiências digitais.',
      ogDescription: 'Desenvolvimento web, design de interfaces e experiências digitais.',
      ogLocale: 'pt_BR',
    },
    nav: ['Início', 'Projetos', 'Competências', 'Sobre', 'Contato'],
    navLabel: 'Principal',
    homeLabel: 'Renata P. — início',
    available: 'Disponível para projetos',
    menu: 'Menu',
    close: 'Fechar',
    langLabel: 'Idioma',
    role: 'Web Developer & UI/UX Designer',
    headline: [
      { text: 'Transformando' },
      { text: 'ideias em', serif: true },
      { text: 'experiências' },
      { text: 'digitais', end: true },
    ] as HeadlineLine[],
    headlineNote: 'Design + Código',
    introLabel: 'Apresentação',
    introName: 'Renata',
    introBefore: 'Sou ',
    introAfter:
      ', desenvolvedora web e designer UI/UX em formação. Crio interfaces intuitivas e soluções digitais funcionais, combinando design, tecnologia e atenção à experiência do usuário.',
    ctaPrimary: 'Explorar projetos',
    ctaSecondary: 'Vamos conversar',
    strip: [
      ['Base', 'Trabalho remoto'],
      ['Foco', 'Clientes internacionais'],
      ['Idiomas', 'PT · EN'],
    ],
    scroll: 'Role',
    figure: ['Fig. 01 — Design & código', 'Composição ilustrativa'],
    edition: 'Portfólio — Vol. 01',
  },
  en: {
    meta: {
      title: 'Renata P. — Web Developer & UI/UX Designer',
      description:
        'Portfolio of Renata P. — Web Developer & UI/UX Designer. Web development, interface design and digital experiences.',
      ogDescription: 'Web development, interface design and digital experiences.',
      ogLocale: 'en_US',
    },
    nav: ['Home', 'Projects', 'Expertise', 'About', 'Contact'],
    navLabel: 'Main',
    homeLabel: 'Renata P. — home',
    available: 'Available for projects',
    menu: 'Menu',
    close: 'Close',
    langLabel: 'Language',
    role: 'Web Developer & UI/UX Designer',
    headline: [
      { text: 'Turning' },
      { text: 'ideas into', serif: true },
      { text: 'digital' },
      { text: 'experiences', end: true },
    ] as HeadlineLine[],
    headlineNote: 'Design + Code',
    introLabel: 'Introduction',
    introName: 'Renata',
    introBefore: "I'm ",
    introAfter:
      ', a web developer and UI/UX designer in training. I create intuitive interfaces and functional digital solutions, combining design, technology and attention to user experience.',
    ctaPrimary: 'Explore projects',
    ctaSecondary: "Let's talk",
    strip: [
      ['Base', 'Remote work'],
      ['Focus', 'International clients'],
      ['Languages', 'PT · EN'],
    ],
    scroll: 'Scroll',
    figure: ['Fig. 01 — Design & code', 'Illustrative composition'],
    edition: 'Portfolio — Vol. 01',
  },
}

export type Copy = (typeof dict)['pt']

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Copy }>({
  lang: 'pt',
  setLang: () => {},
  t: dict.pt,
})

/** Keeps the document's language and metadata in step with the active language. */
function syncDocument(lang: Lang) {
  const { meta } = dict[lang]
  const set = (selector: string, content: string) =>
    document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  document.title = meta.title
  set('meta[name="description"]', meta.description)
  set('meta[property="og:title"]', meta.title)
  set('meta[property="og:description"]', meta.ogDescription)
  set('meta[property="og:locale"]', meta.ogLocale)
  set('meta[property="og:locale:alternate"]', dict[lang === 'pt' ? 'en' : 'pt'].meta.ogLocale)
}

const STORAGE_KEY = 'renata-p:lang'

const asLang = (value: string | null | undefined): Lang | null => {
  const v = value?.toLowerCase()
  return v === 'pt' || v === 'en' ? v : null
}

const langFromUrl = () => asLang(new URLSearchParams(window.location.search).get('lang'))

/** Storage can be blocked (private mode, embedded views); the site then simply doesn't remember. */
function langFromStorage() {
  try {
    return asLang(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

function storeLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // not remembered, see above
  }
}

/** Puts the language in the address bar, keeping other parameters and the anchor. No navigation. */
function writeLangToUrl(lang: Lang) {
  const url = new URL(window.location.href)
  url.searchParams.set('lang', lang)
  window.history.replaceState(window.history.state, '', url)
}

/** Priority: ?lang=pt|en, then the visitor's last manual choice, then Portuguese. */
const initialLang = (): Lang => langFromUrl() ?? langFromStorage() ?? 'pt'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  /** Manual choice: remembered, and reflected in the URL so it can be copied and shared. */
  const setLang = (next: Lang) => {
    setLangState(next)
    storeLang(next)
    writeLangToUrl(next)
  }

  useEffect(() => syncDocument(lang), [lang])

  // Back/forward can land on an entry whose ?lang= predates the last switch;
  // correct it so a reload there keeps the language on screen.
  useEffect(() => {
    const onPopState = () => {
      const inUrl = langFromUrl()
      if (inUrl && inUrl !== lang) writeLangToUrl(lang)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
