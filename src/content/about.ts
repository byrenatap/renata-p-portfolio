import type { Lang } from '../i18n'

type Line = { text: string; serif?: boolean }

export type AboutCopy = {
  meta: string
  headline: Line[]
  /** First paragraph, split around the name so it can be set in serif. */
  lead: { before: string; name: string; after: string }
  body: string[]
  factsLabel: string
  facts: [string, string][]
  diagram: { technology: string; design: string; curiosity: string }
  figure: [string, string]
  process: {
    title: string
    steps: { title: string; text: string }[]
  }
}

export const about: Record<Lang, AboutCopy> = {
  pt: {
    meta: 'Sobre mim',
    headline: [{ text: 'Entre tecnologia,' }, { text: 'design e' }, { text: 'curiosidade.', serif: true }],
    lead: {
      before: 'Sou ',
      name: 'Renata P.',
      after:
        ', estudante de Desenvolvimento de Sistemas no SENAI e apaixonada por tecnologia, desenvolvimento web e design de interfaces.',
    },
    body: [
      'Gosto de explorar ideias, entender problemas e transformá-los em soluções digitais funcionais. Meu interesse está na interseção entre programação, experiência do usuário e criatividade.',
      'Acredito que bons produtos digitais precisam combinar clareza, funcionalidade e atenção aos detalhes.',
    ],
    factsLabel: 'Perfil',
    facts: [
      ['Formação', 'Desenvolvimento de Sistemas — SENAI'],
      ['Interesse principal', 'Desenvolvimento Web'],
      ['Design', 'UI/UX Design'],
      ['Exploração', 'Software, produtos digitais e experiências interativas'],
      ['Idiomas', 'Português / Inglês'],
    ],
    diagram: { technology: 'Tecnologia', design: 'Design', curiosity: 'Curiosidade' },
    figure: ['Fig. 04 — Interseção', 'Composição ilustrativa'],
    process: {
      title: 'Como trabalho',
      steps: [
        { title: 'Entender', text: 'Entender o problema, o contexto e os objetivos.' },
        { title: 'Estruturar', text: 'Organizar informações, requisitos e fluxos de usuário.' },
        { title: 'Projetar', text: 'Explorar possibilidades de interface e criar protótipos.' },
        { title: 'Construir', text: 'Desenvolver, testar e aprimorar a solução.' },
      ],
    },
  },
  en: {
    meta: 'About Me',
    headline: [{ text: 'At the intersection' }, { text: 'of technology, design' }, { text: 'and curiosity.', serif: true }],
    lead: {
      before: "I'm ",
      name: 'Renata P.',
      after:
        ', a Systems Development student at SENAI with a strong interest in technology, web development and interface design.',
    },
    body: [
      'I enjoy exploring ideas, understanding problems and turning them into functional digital solutions. My interests lie at the intersection of programming, user experience and creativity.',
      'I believe good digital products should combine clarity, functionality and attention to detail.',
    ],
    factsLabel: 'Profile',
    facts: [
      ['Education', 'Systems Development — SENAI'],
      ['Main interest', 'Web Development'],
      ['Design', 'UI/UX Design'],
      ['Exploration', 'Software, digital products and interactive experiences'],
      ['Languages', 'Portuguese / English'],
    ],
    diagram: { technology: 'Technology', design: 'Design', curiosity: 'Curiosity' },
    figure: ['Fig. 04 — Intersection', 'Illustrative composition'],
    process: {
      title: 'How I work',
      steps: [
        { title: 'Understand', text: 'Understand the problem, context and objectives.' },
        { title: 'Structure', text: 'Organize information, requirements and user flows.' },
        { title: 'Design', text: 'Explore interface possibilities and create prototypes.' },
        { title: 'Build', text: 'Develop, test and improve the solution.' },
      ],
    },
  },
}
