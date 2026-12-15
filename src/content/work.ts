import type { Lang } from '../i18n'

type Line = { text: string; serif?: boolean }

export type WorkCopy = {
  meta: string
  headline: Line[]
  support: string
  indexLabel: string
  explores: string
  details: string
  cta: string
  ctaSoon: string
  number: string
  verso: {
    category: string
    categoryShort: string
    status: string
    description: string
    facts: [string, string][]
    explores: string[]
    figure: [string, string]
    legend: string[]
    mock: {
      crumb: string
      specialists: string
      specialistCount: string
      flows: string
      /** Exactly two — the documented version has two specialists; real names not yet verified. */
      specialists2: [string, string]
      flowItems: string[]
      flowLabel: string
      title: string
      tabs: string[]
      columns: string[]
      cards: { title: string; role: 0 | 1 }[][]
      task: string
      taskTitle: string
      taskMeta: [string, string][]
      steps: string
      stepItems: string[]
      note: string
      noteText: string
      workflow: string
      workflowRoute: string
      nodes: string[]
      studyLabel: string
      mockLabel: string
    }
  }
  aurora: {
    nameAccent: string
    category: string
    categoryShort: string
    status: string
    description: string
    devNote: string
    facts: [string, string][]
    explores: string[]
    imageLabel: string
    imageNote: string
    markers: string[]
    figure: [string, string]
    alt: string
  }
}

export const work: Record<Lang, WorkCopy> = {
  pt: {
    meta: 'Projetos selecionados',
    headline: [{ text: 'Projetos, ideias' }, { text: 'e experiências', serif: true }, { text: 'em desenvolvimento.' }],
    support:
      'Uma seleção de projetos autorais e experiências digitais que exploram diferentes possibilidades entre tecnologia, design e criatividade.',
    indexLabel: 'Índice',
    explores: 'O projeto explora',
    details: 'Ficha',
    cta: 'Explorar projeto',
    ctaSoon: 'Estudo de caso em preparação',
    number: 'Nº',
    verso: {
      category: 'Desenvolvimento de software / Inteligência artificial',
      categoryShort: 'Software · IA',
      status: 'Em desenvolvimento',
      description:
        'Uma aplicação de inteligência artificial desenvolvida para organizar especialistas, tarefas e fluxos de trabalho em uma experiência integrada.',
      facts: [
        ['Tipo', 'Aplicação de IA'],
        ['Foco', 'Agentes, tarefas e fluxos'],
        ['Fase', 'Em desenvolvimento'],
      ],
      explores: [
        'Organização de agentes de IA',
        'Gestão de tarefas',
        'Fluxos de especialistas',
        'Arquitetura da aplicação',
        'Design de interface',
        'Experiência de produto digital',
      ],
      figure: ['Fig. 02 — Verso AI, estudo de interface', 'Mockup ilustrativo — não é captura da aplicação'],
      legend: ['Especialistas', 'Quadro de tarefas', 'Detalhe da tarefa', 'Fluxo de trabalho'],
      mock: {
        crumb: 'Workspace / Novo produto digital',
        specialists: 'Especialistas',
        specialistCount: '02',
        flows: 'Fluxos',
        specialists2: ['Especialista 01', 'Especialista 02'],
        flowItems: ['Briefing → Entrega', 'Revisão de interface'],
        flowLabel: 'Fluxo',
        title: 'Novo produto digital',
        tabs: ['Quadro', 'Fluxo', 'Arquivos'],
        columns: ['A fazer', 'Em curso', 'Revisão'],
        cards: [
          [
            { title: 'Mapear requisitos', role: 0 },
            { title: 'Definir público e objetivos', role: 1 },
          ],
          [
            { title: 'Definir arquitetura', role: 0 },
            { title: 'Wireframes da página inicial', role: 1 },
          ],
          [
            { title: 'Sistema de componentes', role: 1 },
            { title: 'Revisar acessibilidade', role: 0 },
          ],
        ],
        task: 'Tarefa',
        taskTitle: 'Definir arquitetura',
        taskMeta: [
          ['Responsável', 'Especialista 01'],
          ['Fluxo', 'Novo produto'],
          ['Estado', 'Em curso'],
        ],
        steps: 'Etapas',
        stepItems: ['Levantar requisitos', 'Mapear módulos', 'Documentar decisões'],
        note: 'Nota',
        noteText: 'Separar o núcleo de agentes da camada de interface.',
        workflow: 'Fluxo de trabalho',
        workflowRoute: 'Briefing → Entrega',
        nodes: ['Briefing', 'Especialista 01', 'Especialista 02', 'Entrega'],
        studyLabel: 'Verso AI — Estudo de interface',
        mockLabel: 'Mockup ilustrativo',
      },
    },
    aurora: {
      nameAccent: 'Rede Aurora',
      category: 'Desenvolvimento de jogos / Game design',
      categoryShort: 'Jogo · Game design',
      status: 'Projeto pessoal — Em desenvolvimento',
      description:
        'Um projeto autoral de sobrevivência pós-apocalíptica ambientado em um mundo transformado por eventos extremos, onde exploração, narrativa e progressão se conectam.',
      devNote:
        'A imagem acima é arte conceitual de direção visual. Mecânicas e recursos implementados serão documentados separadamente no estudo de caso.',
      facts: [
        ['Tipo', 'Projeto autoral'],
        ['Gênero', 'Sobrevivência / Exploração'],
        ['Ambientação', 'Pós-apocalíptica, 2047'],
        ['Fase', 'Em desenvolvimento'],
      ],
      explores: [
        'Worldbuilding',
        'Design narrativo',
        'Mecânicas de sobrevivência',
        'Sistemas de exploração',
        'Gameplay centrado no caminhão',
        'Progressão de jogo',
        'Direção visual',
      ],
      imageLabel: 'Arte conceitual',
      imageNote: 'Não é captura de gameplay',
      markers: ['Caminhão de expedição', 'Rede elétrica em colapso', 'Bacia árida'],
      figure: ['Fig. 03 — 2047: Rede Aurora', 'Direção visual — arte conceitual ilustrativa'],
      alt: 'Arte conceitual: caminhão de expedição parado em uma estrada rachada, em uma bacia árida, com torres de energia em colapso e uma aurora pálida no céu.',
    },
  },
  en: {
    meta: 'Selected Work',
    headline: [{ text: 'Projects, ideas' }, { text: 'and experiences', serif: true }, { text: 'in development.' }],
    support:
      'A selection of independent projects and digital experiences exploring different possibilities between technology, design and creativity.',
    indexLabel: 'Index',
    explores: 'The project explores',
    details: 'Details',
    cta: 'Explore project',
    ctaSoon: 'Case study in preparation',
    number: 'No.',
    verso: {
      category: 'Software Development / Artificial Intelligence',
      categoryShort: 'Software · AI',
      status: 'In development',
      description:
        'An artificial intelligence application designed to organize specialists, tasks and workflows into one integrated experience.',
      facts: [
        ['Type', 'AI application'],
        ['Focus', 'Agents, tasks and workflows'],
        ['Stage', 'In development'],
      ],
      explores: [
        'AI agent organization',
        'Task management',
        'Specialist workflows',
        'Application architecture',
        'User interface design',
        'Digital product experience',
      ],
      figure: ['Fig. 02 — Verso AI, interface study', 'Illustrative mockup — not an application screenshot'],
      legend: ['Specialists', 'Task board', 'Task detail', 'Workflow'],
      mock: {
        crumb: 'Workspace / New digital product',
        specialists: 'Specialists',
        specialistCount: '02',
        flows: 'Workflows',
        specialists2: ['Specialist 01', 'Specialist 02'],
        flowItems: ['Brief → Delivery', 'Interface review'],
        flowLabel: 'Workflow',
        title: 'New digital product',
        tabs: ['Board', 'Flow', 'Files'],
        columns: ['To do', 'In progress', 'Review'],
        cards: [
          [
            { title: 'Map requirements', role: 0 },
            { title: 'Define audience and goals', role: 1 },
          ],
          [
            { title: 'Define architecture', role: 0 },
            { title: 'Homepage wireframes', role: 1 },
          ],
          [
            { title: 'Component system', role: 1 },
            { title: 'Accessibility review', role: 0 },
          ],
        ],
        task: 'Task',
        taskTitle: 'Define architecture',
        taskMeta: [
          ['Assignee', 'Specialist 01'],
          ['Workflow', 'New product'],
          ['Status', 'In progress'],
        ],
        steps: 'Steps',
        stepItems: ['Gather requirements', 'Map modules', 'Document decisions'],
        note: 'Note',
        noteText: 'Keep the agent core separate from the interface layer.',
        workflow: 'Workflow',
        workflowRoute: 'Brief → Delivery',
        nodes: ['Brief', 'Specialist 01', 'Specialist 02', 'Delivery'],
        studyLabel: 'Verso AI — Interface study',
        mockLabel: 'Illustrative mockup',
      },
    },
    aurora: {
      nameAccent: 'Rede Aurora',
      category: 'Game Development / Game Design',
      categoryShort: 'Game · Game design',
      status: 'Personal project — In development',
      description:
        'An independent post-apocalyptic survival project set in a world transformed by extreme events, where exploration, narrative and progression connect.',
      devNote:
        'The image above is visual-direction concept art. Implemented mechanics and features will be documented separately in the case study.',
      facts: [
        ['Type', 'Personal project'],
        ['Genre', 'Survival / Exploration'],
        ['Setting', 'Post-apocalyptic, 2047'],
        ['Stage', 'In development'],
      ],
      explores: [
        'Worldbuilding',
        'Narrative design',
        'Survival mechanics',
        'Exploration systems',
        'Truck-centered gameplay',
        'Game progression',
        'Visual direction',
      ],
      imageLabel: 'Concept art',
      imageNote: 'Not a gameplay screenshot',
      markers: ['Expedition truck', 'Collapsing power grid', 'Arid basin'],
      figure: ['Fig. 03 — 2047: Rede Aurora', 'Visual direction — illustrative concept art'],
      alt: 'Concept art: an expedition truck parked on a cracked road in an arid basin, with collapsing power towers and a pale aurora in the sky.',
    },
  },
}
