import type { Lang } from '../i18n'

type Part = { text: string; serif?: boolean }
type Item = { label: string; note?: string }

export type Capability = {
  id: string
  titleA: string
  titleB: string
  description: string
  listLabel: string
  items: Item[]
}

export type ExpertiseCopy = {
  meta: string
  headline: { parts: Part[]; indent?: boolean }[]
  support: string
  indexLabel: string
  capabilities: Capability[]
  tools: {
    title: string
    note: string
    current: { label: string; items: string[] }
    learning: { label: string; items: string[] }
  }
  closing: {
    label: string
    /** Words with `ref` link back to the matching capability. */
    line: { text: string; ref?: string; n?: string }[]
    accent: string
  }
}

export const expertise: Record<Lang, ExpertiseCopy> = {
  pt: {
    meta: 'Competências',
    headline: [
      { parts: [{ text: 'Design ' }, { text: 'com intenção.', serif: true }] },
      { parts: [{ text: 'Desenvolvimento' }] },
      { parts: [{ text: 'com propósito.' }], indent: true },
    ],
    support:
      'Minha abordagem combina design, tecnologia e pensamento estruturado para transformar ideias em experiências digitais funcionais e intuitivas.',
    indexLabel: 'Áreas',
    capabilities: [
      {
        id: 'exp-01',
        titleA: 'UI/UX &',
        titleB: 'design de interface',
        description: 'Desenvolvimento de interfaces com foco em clareza, hierarquia visual e facilidade de uso.',
        listLabel: 'Competências',
        items: [
          { label: 'Wireframing' },
          { label: 'Prototipagem' },
          { label: 'Hierarquia visual' },
          { label: 'Design responsivo' },
          { label: 'Usabilidade' },
          { label: 'Design de interface' },
        ],
      },
      {
        id: 'exp-02',
        titleA: 'Desenvolvimento',
        titleB: 'frontend',
        description: 'Construção de interfaces web responsivas, combinando estrutura, estilização e interatividade.',
        listLabel: 'Tecnologias',
        items: [{ label: 'HTML5' }, { label: 'CSS3' }, { label: 'JavaScript' }, { label: 'Vue.js', note: 'Em estudo' }],
      },
      {
        id: 'exp-03',
        titleA: 'Pensamento de',
        titleB: 'produto digital',
        description:
          'Organização de ideias e necessidades em estruturas digitais claras, considerando objetivos e experiência do usuário.',
        listLabel: 'Competências',
        items: [
          { label: 'Arquitetura da informação' },
          { label: 'Fluxos de usuário' },
          { label: 'Organização de requisitos' },
          { label: 'Resolução de problemas' },
          { label: 'Prototipagem digital' },
        ],
      },
    ],
    tools: {
      title: 'Ferramentas & Tecnologias',
      note: 'Organizado por estágio de aprendizado.',
      current: {
        label: 'Toolkit atual',
        items: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Git', 'GitHub', 'Visual Studio Code'],
      },
      learning: {
        label: 'Em desenvolvimento',
        items: ['Vue.js', 'Fundamentos de backend', 'Integração de APIs', 'Node.js', 'SQL / MySQL'],
      },
    },
    closing: {
      label: 'Em síntese',
      line: [
        { text: 'Design', ref: 'exp-01', n: '01' },
        { text: ', ' },
        { text: 'estrutura', ref: 'exp-03', n: '03' },
        { text: ' e ' },
        { text: 'tecnologia', ref: 'exp-02', n: '02' },
      ],
      accent: 'trabalhando em conjunto.',
    },
  },
  en: {
    meta: 'Expertise',
    headline: [
      { parts: [{ text: 'Design ' }, { text: 'with intention.', serif: true }] },
      { parts: [{ text: 'Development' }] },
      { parts: [{ text: 'with purpose.' }], indent: true },
    ],
    support:
      'My approach combines design, technology and structured thinking to turn ideas into functional, intuitive digital experiences.',
    indexLabel: 'Areas',
    capabilities: [
      {
        id: 'exp-01',
        titleA: 'UI/UX &',
        titleB: 'interface design',
        description: 'Designing interfaces focused on clarity, visual hierarchy and ease of use.',
        listLabel: 'Capabilities',
        items: [
          { label: 'Wireframing' },
          { label: 'Prototyping' },
          { label: 'Visual hierarchy' },
          { label: 'Responsive design' },
          { label: 'Usability' },
          { label: 'Interface design' },
        ],
      },
      {
        id: 'exp-02',
        titleA: 'Frontend',
        titleB: 'development',
        description: 'Building responsive web interfaces that combine structure, styling and interactivity.',
        listLabel: 'Technologies',
        items: [{ label: 'HTML5' }, { label: 'CSS3' }, { label: 'JavaScript' }, { label: 'Vue.js', note: 'Currently studying' }],
      },
      {
        id: 'exp-03',
        titleA: 'Digital',
        titleB: 'product thinking',
        description:
          'Organizing ideas and needs into clear digital structures, considering goals and the user experience.',
        listLabel: 'Capabilities',
        items: [
          { label: 'Information architecture' },
          { label: 'User flows' },
          { label: 'Requirement organization' },
          { label: 'Problem solving' },
          { label: 'Digital prototyping' },
        ],
      },
    ],
    tools: {
      title: 'Tools & Technologies',
      note: 'Organized by learning stage.',
      current: {
        label: 'Current toolkit',
        items: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Git', 'GitHub', 'Visual Studio Code'],
      },
      learning: {
        label: 'Currently developing',
        items: ['Vue.js', 'Backend fundamentals', 'API integration', 'Node.js', 'SQL / MySQL'],
      },
    },
    closing: {
      label: 'In short',
      line: [
        { text: 'Design', ref: 'exp-01', n: '01' },
        { text: ', ' },
        { text: 'structure', ref: 'exp-03', n: '03' },
        { text: ' and ' },
        { text: 'technology', ref: 'exp-02', n: '02' },
      ],
      accent: 'working together.',
    },
  },
}
