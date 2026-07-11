// AI workflow tools — name stays, description is bilingual.
export const aiTools = [
  {
    name: 'Claude Code',
    certification: {
      url: 'https://verify.skilljar.com/c/wonqxqouoy5b',
      label: {
        en: 'Certified Practitioner',
        es: 'Certificación Oficial'
      }
    },
    description: {
      en: 'Component generation, library scaffolding, full feature flows.',
      es: 'Generación de componentes, scaffolding de librerías y flujos de features completos.'
    }
  },
  {
    name: 'Claude Design',
    description: {
      en: 'Prompt-to-view from existing design repositories.',
      es: 'De prompt a vista desde repositorios de diseño existentes.'
    }
  },
  {
    name: 'Stable Diffusion (local)',
    description: {
      en: 'Custom model image generation, no API limits.',
      es: 'Generación de imágenes con modelos propios, sin límites de API.'
    }
  },
  {
    name: 'ComfyUI',
    description: {
      en: 'Advanced generative image pipelines.',
      es: 'Pipelines avanzados de imagen generativa.'
    }
  },
  {
    name: 'Figma Make',
    description: {
      en: 'Prompt-based redesign on existing views.',
      es: 'Rediseño por prompt sobre vistas existentes.'
    }
  },
  {
    name: 'Antigravity IDE / Cursor',
    description: {
      en: 'AI-assisted code editing.',
      es: 'Edición de código asistida por IA.'
    }
  },
  {
    name: 'Local LLMs',
    description: {
      en: 'Own hardware, unlimited tokens, private workflows.',
      es: 'Hardware propio, tokens ilimitados, flujos privados.'
    }
  }
];

// Proper nouns — identical in both languages.
export const techStack = [
  'Svelte 5',
  'Tailwind 4',
  'React',
  'HTML / CSS / JS',
  'Figma',
  'SASS',
  'MaterializeCSS',
  'Material UI',
  'Bootstrap',
  'After Effects',
  'Miro',
  'Jira'
];

// Each design system gets a `kind` driving a live CSS mini-preview on hover,
// plus a short bilingual blurb. Component libraries share the 'swatch' kind
// (their signature brand color + a button in their flavor).
export const designSystems = [
  {
    name: 'Material 3', kind: 'material',
    blurb: {
      en: "Google's adaptive system — dynamic color, tonal elevation, expressive motion.",
      es: 'Sistema adaptativo de Google — color dinámico, elevación tonal y motion expresivo.'
    }
  },
  {
    name: 'HIG Apple', kind: 'apple',
    blurb: {
      en: "Apple's Human Interface Guidelines — clarity, deference, depth.",
      es: 'Human Interface Guidelines de Apple — claridad, deferencia y profundidad.'
    }
  },
  {
    name: 'Fluent 2', kind: 'fluent',
    blurb: {
      en: "Microsoft's language — acrylic, mica, depth and light.",
      es: 'Lenguaje de Microsoft — acrylic, mica, profundidad y luz.'
    }
  },
  {
    name: 'WCAG / A11y', kind: 'a11y',
    blurb: {
      en: 'Accessible by default — contrast, focus, target size, semantics.',
      es: 'Accesible por defecto — contraste, foco, tamaño de target y semántica.'
    }
  },
  {
    name: 'Glassmorphism', kind: 'glass',
    blurb: {
      en: 'Frosted translucent surfaces with blur and light borders.',
      es: 'Superficies traslúcidas esmeriladas con blur y bordes de luz.'
    }
  },
  {
    name: 'Liquid Glass', kind: 'liquid',
    blurb: {
      en: 'Fluid, reflective glass with moving highlights.',
      es: 'Cristal fluido y reflectante con destellos en movimiento.'
    }
  },
  {
    name: 'Neumorphism', kind: 'neuro',
    blurb: {
      en: 'Soft UI — shapes extruded from light and shadow.',
      es: 'Soft UI — formas extruidas con luz y sombra.'
    }
  },
  {
    name: 'Skeuomorphism', kind: 'skeuo',
    blurb: {
      en: 'Real-world textures and depth — tactile, familiar.',
      es: 'Texturas y profundidad del mundo real — táctil y familiar.'
    }
  },
  {
    name: 'Ant Design', kind: 'swatch', color: '#1677ff',
    blurb: { en: 'Enterprise-grade React UI system.', es: 'Sistema UI React de nivel enterprise.' }
  },
  {
    name: 'Shadcn/UI', kind: 'swatch', color: '#e4e4e7',
    blurb: { en: 'Copy-paste components on Radix + Tailwind.', es: 'Componentes copy-paste sobre Radix + Tailwind.' }
  },
  {
    name: 'Radix UI', kind: 'swatch', color: '#6e56cf',
    blurb: { en: 'Unstyled, accessible primitives.', es: 'Primitivos accesibles sin estilo.' }
  },
  {
    name: 'Chakra UI', kind: 'swatch', color: '#319795',
    blurb: { en: 'Composable, themeable React components.', es: 'Componentes React componibles y tematizables.' }
  },
  {
    name: 'Tailwind UI', kind: 'swatch', color: '#38bdf8',
    blurb: { en: 'Production-ready utility-first components.', es: 'Componentes utility-first listos para producción.' }
  },
  {
    name: 'DaisyUI', kind: 'swatch', color: '#570df8',
    blurb: { en: 'Themeable component layer for Tailwind.', es: 'Capa de componentes tematizable para Tailwind.' }
  },
  {
    name: 'Atlassian DS', kind: 'swatch', color: '#0052cc',
    blurb: { en: 'The system behind Jira & Confluence.', es: 'El sistema detrás de Jira y Confluence.' }
  },
  {
    name: 'Carbon IBM', kind: 'swatch', color: '#0f62fe',
    blurb: { en: "IBM's open design system — grid & rigor.", es: 'Sistema abierto de IBM — grid y rigor.' }
  }
];
