// Bilingual project content. Fields that read the same in both languages
// (title, stack, links) stay as plain strings; the rest are { en, es }.
export const projects = [
  {
    id: 'neostudio',
    title: 'Neo Studio',
    accent: 'var(--accent)',
    tag: { en: 'Studio Site · 3D/VR · Front-End', es: 'Sitio Studio · 3D/VR · Front-End' },
    description: {
      en: 'End-to-end design and front-end build of the brand site for a creative studio that blends the physical and digital — premium web design, branding, and immersive 3D/VR. Scroll-driven narrative, an interactive 360° product viewer, and an embedded virtual tour.',
      es: 'Diseño y desarrollo front-end de punta a punta del sitio de marca de un estudio creativo que une lo físico y lo digital — diseño web premium, branding y experiencias inmersivas 3D/VR. Narrativa guiada por scroll, visor de producto 360° interactivo y tour virtual embebido.'
    },
    metrics: {
      en: ['Live site', 'Interactive 3D/VR', 'End-to-end'],
      es: ['Sitio en vivo', '3D/VR interactivo', 'Punta a punta']
    },
    stack: ['UI Design', 'Branding', 'Front-End', '3D / WebGL', 'VR', 'SEO'],
    thumb: 'projects/neostudio.jpg',
    caseLabel: { en: 'View case', es: 'Ver caso' },
    link: 'https://neostudio-vasw.vercel.app/',
    linkLabel: { en: 'View live site', es: 'Ver sitio en vivo' }
  },
  {
    id: 'clear',
    title: 'Clear App',
    accent: 'var(--accent2)',
    tag: { en: 'Mobile App · UX/UI', es: 'App Móvil · UX/UI' },
    description: {
      en: 'End-to-end UX/UI design for a SMB appointment management app. Owned the full design process: user research, flows, component system, wireframes, prototypes, and usability testing.',
      es: 'Diseño UX/UI de punta a punta para una app de gestión de citas para PyMEs. Lideré todo el proceso de diseño: investigación de usuarios, flujos, sistema de componentes, wireframes, prototipos y pruebas de usabilidad.'
    },
    metrics: {
      en: ['4.7★ Play Store', '500+ downloads'],
      es: ['4.7★ Play Store', '500+ descargas']
    },
    stack: ['Figma', 'Material Design 3', 'MaterializeCSS', 'UX Research'],
    link: 'https://play.google.com/store/apps/details?id=com.clear.clearsmb',
    linkLabel: { en: 'View on Play Store', es: 'Ver en Play Store' }
  },
  {
    id: 'xpertme',
    title: 'Xpertme Design Guidelines',
    accent: 'var(--accent3)',
    tag: { en: 'Design System · Platform', es: 'Design System · Plataforma' },
    description: {
      en: 'Created the foundational design system for an e-learning platform used by thousands of students. Defined tokens, components, patterns, and documentation.',
      es: 'Creé el design system base para una plataforma de e-learning usada por miles de estudiantes. Definí tokens, componentes, patrones y documentación.'
    },
    metrics: {
      en: ['Thousands of users', 'Full documentation'],
      es: ['Miles de usuarios', 'Documentación completa']
    },
    stack: ['Figma', 'Design Tokens', 'MaterializeCSS', 'React'],
    link: null,
    linkLabel: null
  },
  {
    id: 't2o',
    title: 'Financial Platform (t2ó)',
    accent: 'var(--green)',
    tag: { en: 'Agency · Finance · Front-End', es: 'Agencia · Finanzas · Front-End' },
    description: {
      en: 'Simultaneous design and front-end development of 4 products for a major financial institution: loan calculator, estimator, landing page, and rewards portal — including white-label variants for 2 entities.',
      es: 'Diseño y desarrollo front-end simultáneo de 4 productos para una institución financiera importante: calculadora de crédito, estimador, landing y portal de recompensas — incluyendo variantes white-label para 2 entidades.'
    },
    metrics: {
      en: ['4 products', '2 white-label brands'],
      es: ['4 productos', '2 marcas white-label']
    },
    stack: ['Svelte 5', 'Tailwind 4', 'Claude Code', 'AI Orchestration', 'Figma'],
    note: { en: 'Client name under NDA', es: 'Nombre del cliente bajo NDA' },
    link: null,
    linkLabel: null
  },
  {
    id: 'netflix',
    title: 'Netflix Redesign Concept',
    accent: 'var(--yellow)',
    tag: { en: 'Concept · UI Design', es: 'Concepto · Diseño UI' },
    description: {
      en: 'Personal UI redesign concept exploring new content discovery patterns and visual hierarchy improvements.',
      es: 'Concepto personal de rediseño de UI explorando nuevos patrones de descubrimiento de contenido y mejoras en la jerarquía visual.'
    },
    metrics: {
      en: ['Personal concept', 'Interaction studies'],
      es: ['Concepto personal', 'Estudios de interacción']
    },
    stack: ['Figma', 'UI Design', 'Interaction Design'],
    link: null,
    linkLabel: null
  }
];
