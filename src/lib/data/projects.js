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
    thumb: 'projects/clear-icon.png',
    caseLabel: { en: 'View on Play Store', es: 'Ver en Play Store' },
    link: 'https://play.google.com/store/apps/details?id=com.clear.clearsmb',
    linkLabel: { en: 'View on Play Store', es: 'Ver en Play Store' }
  },
  {
    id: 'auraloop',
    title: 'AuraLoop',
    accent: 'var(--green)',
    tag: { en: 'Own Product · Android App', es: 'Producto Propio · App Android' },
    description: {
      en: 'Android app I designed and built end to end, live on Google Play. It turns any video or GIF into an animated wallpaper, or into a 4D wallpaper with real depth that moves with the gyroscope. Product, UX, code, backend and growth are all mine.',
      es: 'App Android que diseñé y programé de punta a punta, ya publicada en Google Play. Convierte cualquier video o GIF en fondo de pantalla animado, o en fondo 4D con profundidad real que se mueve con el giroscopio. Producto, UX, código, backend y crecimiento: todo es mío.'
    },
    highlights: {
      en: [
        '4D pipeline: depth estimation and subject cutout rendered on my own GPU worker with an automatic cloud queue; the phone plays it back with gyroscope parallax.',
        'Custom OpenGL ES playback engine with native C++ (NDK), tuned for battery and stability: 0% ANR in Play vitals.',
        'Community: publishing, likes, profiles and server-side automatic moderation.',
        'Backend: Firebase (Firestore, Auth, Cloud Functions), catalog served from Cloudflare R2, subscriptions and ads.',
        'Admin dashboard in SvelteKit on Cloud Run, plus Spanish, English and Russian localization.'
      ],
      es: [
        'Pipeline 4D: estimación de profundidad y recorte del sujeto renderizados en mi propio worker con GPU y una cola automática en la nube; el teléfono lo reproduce con parallax del giroscopio.',
        'Motor de reproducción propio en OpenGL ES con C++ nativo (NDK), afinado para batería y estabilidad: 0 % ANR en Play vitals.',
        'Comunidad: publicación, likes, perfiles y moderación automática en servidor.',
        'Backend: Firebase (Firestore, Auth, Cloud Functions), catálogo servido desde Cloudflare R2, suscripciones y anuncios.',
        'Panel de administración en SvelteKit sobre Cloud Run y app en español, inglés y ruso.'
      ]
    },
    metrics: {
      en: ['Live on Google Play', '1K+ downloads', '0% ANR'],
      es: ['Publicada en Google Play', '1K+ descargas', '0 % ANR']
    },
    stack: ['Kotlin', 'Jetpack Compose', 'OpenGL ES', 'C++ (NDK)', 'Firebase', 'Cloudflare R2', 'SvelteKit', 'Python'],
    thumb: 'projects/auraloop.jpg',
    caseLabel: { en: 'View on Google Play', es: 'Ver en Google Play' },
    link: 'https://play.google.com/store/apps/details?id=com.neostudio.auraloop',
    linkLabel: { en: 'View on Google Play', es: 'Ver en Google Play' }
  },
  {
    id: 'auraloop-web',
    title: 'auraloopapp.com',
    accent: 'var(--accent)',
    tag: { en: 'Own Product · Website · Front-End', es: 'Producto Propio · Sitio Web · Front-End' },
    description: {
      en: "AuraLoop's official website, 100% my own: design, copy and code. Built to bring installs from search and from social campaigns, with an interactive lenticular demo instead of static mockups.",
      es: 'Sitio oficial de AuraLoop, 100 % propio: diseño, textos y código. Hecho para traer instalaciones desde buscadores y campañas en redes, con una demo lenticular interactiva en lugar de mockups estáticos.'
    },
    highlights: {
      en: [
        'SvelteKit prerendered as static and deployed on Cloudflare Pages with edge functions for campaign links.',
        'SEO: 7 long-form guides, sitemap and structured data, in Spanish, English and Russian.',
        'Privacy-first analytics: GA4 with consent mode, nothing is tracked until the visitor accepts.'
      ],
      es: [
        'SvelteKit prerenderizado como estático y desplegado en Cloudflare Pages, con funciones en el edge para los enlaces de campaña.',
        'SEO: 7 guías largas, sitemap y datos estructurados, en español, inglés y ruso.',
        'Analítica respetuosa: GA4 con modo de consentimiento, no se mide nada hasta que el visitante acepta.'
      ]
    },
    metrics: {
      en: ['Live site', '3 languages', '7 SEO guides'],
      es: ['Sitio en vivo', '3 idiomas', '7 guías SEO']
    },
    stack: ['SvelteKit', 'Svelte 5', 'Cloudflare Pages', 'SEO', 'GA4', 'UI Design'],
    thumb: 'projects/auraloop-sitio.jpg',
    caseLabel: { en: 'View live site', es: 'Ver sitio en vivo' },
    link: 'https://auraloopapp.com/',
    linkLabel: { en: 'View live site', es: 'Ver sitio en vivo' }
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
    note: { en: 'Private company repository', es: 'Repositorio privado de la empresa' },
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
    note: { en: 'Private company repository · client under NDA', es: 'Repositorio privado de la empresa · cliente bajo NDA' },
    link: null,
    linkLabel: null
  }
];
