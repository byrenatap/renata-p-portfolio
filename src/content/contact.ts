import type { ChannelId } from '../config/contact'
import type { Lang } from '../i18n'

type Line = { text: string; serif?: boolean }

export type ContactCopy = {
  meta: string
  headline: Line[]
  support: string
  channelsLabel: string
  channels: Record<ChannelId, string>
  /** Main button label, depending on which channel it opens. */
  cta: Record<ChannelId, string>
  /** Shown next to a channel that has no confirmed destination yet. */
  pending: string
  /** Replace the main button's label and note while no channel is configured. */
  noneNote: string
  noneCta: string
  newTab: string
  footer: { navLabel: string; top: string }
}

export const contact: Record<Lang, ContactCopy> = {
  pt: {
    meta: 'Contato',
    headline: [{ text: 'Vamos construir' }, { text: 'algo interessante', serif: true }, { text: 'juntos?' }],
    support:
      'Estou aberta a projetos freelance, colaborações e novas oportunidades envolvendo desenvolvimento web e design de interfaces.',
    channelsLabel: 'Canais',
    channels: { email: 'E-mail', linkedin: 'LinkedIn', fiverr: 'Fiverr', upwork: 'Upwork' },
    cta: {
      email: 'Enviar e-mail',
      linkedin: 'Conversar no LinkedIn',
      fiverr: 'Contratar no Fiverr',
      upwork: 'Contratar no Upwork',
    },
    pending: 'Em breve',
    noneNote: 'Os canais de contato serão publicados em breve.',
    noneCta: 'Explorar projetos',
    newTab: 'abre em nova aba',
    footer: { navLabel: 'Rodapé', top: 'Voltar ao topo' },
  },
  en: {
    meta: 'Contact',
    headline: [{ text: "Let's build" }, { text: 'something meaningful', serif: true }, { text: 'together.' }],
    support:
      "I'm open to freelance projects, collaborations and new opportunities involving web development and interface design.",
    channelsLabel: 'Channels',
    channels: { email: 'Email', linkedin: 'LinkedIn', fiverr: 'Fiverr', upwork: 'Upwork' },
    cta: {
      email: 'Send an email',
      linkedin: 'Message me on LinkedIn',
      fiverr: 'Hire me on Fiverr',
      upwork: 'Hire me on Upwork',
    },
    pending: 'Coming soon',
    noneNote: 'Contact channels will be published soon.',
    noneCta: 'Explore projects',
    newTab: 'opens in a new tab',
    footer: { navLabel: 'Footer', top: 'Back to top' },
  },
}
