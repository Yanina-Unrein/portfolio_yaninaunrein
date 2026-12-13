export type Lang = 'es' | 'en';

export const SITE = {
  name: 'Yanina Unrein',
  email: 'unrein.syanina@gmail.com',
  github: 'https://github.com/Yanina-Unrein',
  linkedin: 'https://www.linkedin.com/in/yaninaunrein/',
  formEndpoint: 'https://formspree.io/f/xkgwrdpk',
  cv: { es: '/CV_Frontend_YaninaUnrein.pdf', en: '/Resume_Frontend_YaninaUnrein.pdf' },
  cvFull: { es: '/CV_FullStack_YaninaUnrein.pdf', en: '/Resume_FullStack_YaninaUnrein.pdf' },
};

export interface Job {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary?: string;
  bullets: string[];
  stack: string[];
  /** Para agrupar trabajos freelance cortos en un solo bloque */
  items?: { title: string; period?: string; text: string; url?: string }[];
  itemsLabel?: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

const es = {
  lang: 'es' as Lang,
  meta: {
    title: 'Yanina Unrein | Frontend & Mobile Developer · Angular, React, Next.js',
    description:
      'Frontend & Mobile Developer. Construyo aplicaciones web y mobile con Angular, React, Next.js, Astro y React Native.',
  },
  nav: {
    work: 'Proyectos',
    experience: 'Experiencia',
    stack: 'Stack',
    about: 'Sobre mí',
    contact: 'Contacto',
    cta: 'Hablemos',
    menu: 'Abrir menú',
    skip: 'Saltar al contenido',
    switchTo: 'English',
    switchLabel: 'Cambiar idioma a inglés',
  },
  hero: {
    greeting: 'Hola, soy Yanina Unrein',
    eyebrow: 'Frontend & Mobile Developer',
    title: ['Frontend', 'Developer'],
    lead: 'Construyo aplicaciones web y mobile con Angular, React, Next.js, Astro y React Native, y las integro con APIs y servicios backend.',
    primary: 'Ver proyectos',
    secondary: 'Descargar CV',
    metrics: [
      { value: '3+', label: 'años construyendo para la web' },
      { value: '5', label: 'tecnologías frontend: Angular, React, Next.js, Astro y React Native' },
      { value: 'Fullstack', label: 'base en Node.js, NestJS, Spring Boot y SQL cuando el producto lo pide' },
    ],
  },
  work: {
    kicker: '02 — Proyectos',
    title: 'Trabajo seleccionado',
    lead: 'Tres casos donde me tocó decidir arquitectura, no solo maquetar. Debajo, más proyectos y un archivo de lo que fui practicando.',
    featured: 'Casos destacados',
    clients: 'Más proyectos',
    archive: 'Archivo',
    archiveLead: 'Proyectos de práctica y formación. Los dejo porque muestran el recorrido.',
    case: 'Ver caso',
    code: 'Código',
    demo: 'Demo',
    role: 'Mi rol',
    stack: 'Stack',
    highlights: 'Decisiones y funcionalidades',
    back: 'Volver a proyectos',
    next: 'Siguiente proyecto',
    team: 'Equipo',
    solo: 'Individual',
    status: { 'in-progress': 'En progreso', completed: 'Completado', academic: 'Trabajo integrador' },
    filters: { all: 'Todos' },
  },
  experience: {
    kicker: '01 — Experiencia',
    title: 'Dónde trabajé',
    lead: 'Del armado de sitios y contenido en una agencia, a sistemas fullstack y aplicaciones corporativas web y mobile.',
    present: 'actualidad',
  },
  stack: {
    kicker: '03 — Stack',
    title: 'Con qué trabajo',
    lead: 'Mi foco es el frontend y mobile con Angular, React y Next.js. Me muevo hacia el backend cuando el producto lo exige.',
    primary: 'Uso a diario',
  },
  about: {
    kicker: '04 — Sobre mí',
    title: 'Frontend con criterio de producto',
    paragraphs: [
      'Soy desarrolladora frontend y mobile. En poco más de tres años pasé de armar sitios en CMS a construir y diseñar productos web y mobile para una empresa de infraestructura urbana.',
      'Vengo del diseño de interfaces, y eso se nota en cómo trabajo: pienso en estados vacíos, errores, accesibilidad y rendimiento desde el primer componente, no al final. También puedo construir el backend, el modelo de datos y la documentación de la API cuando hace falta.',
    ],
    education: 'Formación',
    studies: [
      {
        title: 'Técnica en Desarrollo Web y Aplicaciones Digitales',
        place: 'Instituto Superior Politécnico Córdoba',
        period: 'Egresada · julio 2024',
      },
      {
        title: 'Tecnicatura en Desarrollo Web',
        place: 'Universidad Nacional de Entre Ríos',
        period: 'Egresada · noviembre 2026',
      },
    ],
    principles: 'Cómo trabajo',
    principlesList: [
      'Componentes reutilizables y arquitectura modular.',
      'Accesibilidad y rendimiento como requisito, no como extra.',
      'Contratos claros con el backend: tipos, validación y documentación.',
    ],
    cvFront: 'CV Frontend',
    cvFull: 'CV Fullstack',
  },
  contact: {
    kicker: '05 — Contacto',
    title: '¿Armamos algo juntos?',
    lead: 'Estoy abierta a conversar sobre proyectos y oportunidades. Escribime y te respondo apenas pueda.',
    name: 'Nombre',
    namePh: 'Tu nombre',
    email: 'Email',
    emailPh: 'vos@empresa.com',
    message: 'Mensaje',
    messagePh: 'Contame qué estás construyendo…',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    ok: 'Mensaje enviado. Te respondo apenas lo lea, ¡gracias!',
    fail: 'No pude enviar el mensaje. Probá de nuevo o escribime por email.',
    errors: {
      name: 'Ingresá tu nombre.',
      email: 'Ingresá un email válido.',
      message: 'Escribí un mensaje.',
    },
    direct: 'O directamente en',
  },
  footer: {
    line: 'Diseñado y desarrollado por Yanina Unrein',
    top: 'Volver arriba',
  },
  notFound: {
    title: 'Estás flotando en el espacio',
    text: 'Esta página se perdió en órbita y Houston no logra encontrarla. Mientras la buscan, volvé a la Tierra.',
    back: 'Volver a la Tierra',
    hint: 'Houston, tenemos un problema',
  },
};

const en: typeof es = {
  lang: 'en',
  meta: {
    title: 'Yanina Unrein | Frontend & Mobile Developer · Angular, React, Next.js',
    description:
      'Frontend & Mobile Developer. I build web and mobile apps with Angular, React, Next.js, Astro and React Native.',
  },
  nav: {
    work: 'Work',
    experience: 'Experience',
    stack: 'Stack',
    about: 'About',
    contact: 'Contact',
    cta: "Let's talk",
    menu: 'Open menu',
    skip: 'Skip to content',
    switchTo: 'Español',
    switchLabel: 'Switch language to Spanish',
  },
  hero: {
    greeting: "Hi, I'm Yanina Unrein",
    eyebrow: 'Frontend & Mobile Developer',
    title: ['Frontend', 'Developer'],
    lead: 'I build web and mobile apps with Angular, React, Next.js, Astro and React Native, and integrate them with APIs and backend services.',
    primary: 'See projects',
    secondary: 'Download résumé',
    metrics: [
      { value: '3+', label: 'years building for the web' },
      { value: '5', label: 'frontend technologies: Angular, React, Next.js, Astro and React Native' },
      { value: 'Fullstack', label: 'foundation in Node.js, NestJS, Spring Boot and SQL when the product needs it' },
    ],
  },
  work: {
    kicker: '02 — Work',
    title: 'Selected work',
    lead: 'Three cases where I had to make architecture decisions, not just lay out screens. Below, more projects and an archive of what I practiced along the way.',
    featured: 'Featured cases',
    clients: 'More projects',
    archive: 'Archive',
    archiveLead: 'Practice and learning projects. They stay because they show the path.',
    case: 'View case',
    code: 'Code',
    demo: 'Demo',
    role: 'My role',
    stack: 'Stack',
    highlights: 'Decisions & features',
    back: 'Back to work',
    next: 'Next project',
    team: 'Team',
    solo: 'Solo',
    status: { 'in-progress': 'In progress', completed: 'Completed', academic: 'Capstone project' },
    filters: { all: 'All' },
  },
  experience: {
    kicker: '01 — Experience',
    title: "Where I've worked",
    lead: 'From building sites and content at an agency to fullstack systems and corporate web and mobile applications.',
    present: 'present',
  },
  stack: {
    kicker: '03 — Stack',
    title: 'What I work with',
    lead: "My focus is frontend and mobile with Angular, React and Next.js. I move into the backend when the product needs it.",
    primary: 'Daily drivers',
  },
  about: {
    kicker: '04 — About',
    title: 'Frontend with product judgment',
    paragraphs: [
      "I'm a frontend and mobile developer. In just over three years I went from building CMS sites to building and designing web and mobile products for an urban infrastructure company.",
      'I come from interface design, and it shows in how I work: I think about empty states, errors, accessibility and performance from the first component, not at the end. I can also build the backend, the data model and the API documentation when needed.',
    ],
    education: 'Education',
    studies: [
      {
        title: 'Web Development and Digital Applications Technician',
        place: 'Instituto Superior Politécnico Córdoba',
        period: 'Graduated · July 2024',
      },
      {
        title: 'Web Development Associate Degree',
        place: 'Universidad Nacional de Entre Ríos',
        period: 'Graduated · November 2026',
      },
    ],
    principles: 'How I work',
    principlesList: [
      'Reusable components and modular architecture.',
      'Accessibility and performance as requirements, not extras.',
      'Clear contracts with the backend: types, validation and documentation.',
    ],
    cvFront: 'Frontend résumé',
    cvFull: 'Fullstack résumé',
  },
  contact: {
    kicker: '05 — Contact',
    title: 'Shall we build something together?',
    lead: "I'm open to talking about projects and opportunities. Write to me and I'll reply as soon as I can.",
    name: 'Name',
    namePh: 'Your name',
    email: 'Email',
    emailPh: 'you@company.com',
    message: 'Message',
    messagePh: 'Tell me what you are building…',
    send: 'Send message',
    sending: 'Sending…',
    ok: "Message sent. I'll get back to you as soon as I read it, thank you!",
    fail: "I couldn't send the message. Please try again or email me directly.",
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email.',
      message: 'Please write a message.',
    },
    direct: 'Or directly at',
  },
  footer: {
    line: 'Designed and built by Yanina Unrein',
    top: 'Back to top',
  },
 notFound: {
    title: "You're floating in space",
    text: "This page drifted out of orbit and Houston can't find it. While they search, head back to Earth.",
    back: 'Back to Earth',
    hint: 'Houston, we have a problem',
  },
};

export const content = { es, en };

const experienceEs: Job[] = [
  {
    id: 'ausa',
    role: 'Frontend & Mobile Developer',
    company: 'Autopistas Urbanas S.A. (AUSA)',
    period: 'Oct 2025',
    current: true,
    summary: 'Desarrollo aplicaciones web y móviles corporativas, integradas con servicios backend internos.',
    bullets: [
      'Soy la referente del equipo de frontend: arquitectura, tecnologías, code review y diseño de interfaces.',
      'Construyo apps móviles multiplataforma con React Native y aplicaciones web con Angular, React, Next.js y Astro.',
      'Integro APIs REST y servicios backend corporativos, y optimizo rendimiento y experiencia de usuario.',
    ],
    itemsLabel: 'Proyectos de la empresa en los que trabajo',
    items: [
      {
        title: 'Web institucional de AUSA',
        text: 'Frontend con Next.js, Tailwind CSS y Docker. Bilingüe, con Microsoft Clarity, analítica y un chatbot construido con Copilot.',
        url: 'https://www.ausa.com.ar/',
      },
      {
        title: 'Turnero de AUSA',
        text: 'Migración del frontend de un sistema legacy en PHP a React: tótem de autoservicio, pantalla llamadora y sistema para operadores.',
      },
    ],
    stack: ['Next.js', 'React', 'Angular', 'React Native', 'Tailwind CSS', 'Docker'],
  },
  {
    id: 'epidata',
    role: 'FullStack Developer',
    company: 'Epidata',
    period: 'Dic 2024 — Oct 2025',
    summary: 'Frontend y backend de aplicaciones de negocio, en equipo con funcionales, QA y UX/UI.',
    bullets: [
      'Desarrollé y mantuve aplicaciones frontend con React, Vue.js, TypeScript y Vite.',
      'Implementé APIs y lógica de negocio con Spring Boot (Java 8/11).',
      'Optimicé consultas y rendimiento sobre bases de datos Informix.',
      'Aseguré la consistencia entre frontend y backend en cada integración.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'Vite', 'Spring Boot', 'Java', 'Informix'],
  },
  {
    id: 'publissoft',
    role: 'Desarrolladora Web',
    company: 'Publissoft',
    period: 'Ene 2024 — Dic 2024',
    summary: 'Sitios y contenido para clientes, con foco en SEO y trabajo multidisciplinario.',
    bullets: [
      'Desarrollé sitios con HTML, CSS, JavaScript, TypeScript, React y Vue.js e integré contenido en WordPress, Shopify, Wix y Prestashop.',
      'Aumenté el tráfico orgánico un 30 % mediante prácticas de SEO.',
      'Alineé más del 90 % de los contenidos con los objetivos estratégicos del negocio.',
      'Capacité a 3 nuevos integrantes y reduje su tiempo de onboarding un 40 %.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'WordPress', 'Shopify', 'SEO'],
  },
  {
    id: 'freelance',
    role: 'Frontend Developer & UI',
    company: 'Freelance',
    period: '2023 — 2024',
    summary: 'Colaboraciones puntuales de diseño e implementación frontend.',
    bullets: [],
    stack: ['WordPress', 'Elementor', 'Divi', 'HubSpot', 'CSS'],
    items: [
      {
        title: 'Juana Manso',
        period: 'Ago 2024',
        text: 'Rediseño del Home en WordPress/Elementor con slider interactivo, nuevas secciones y páginas, y ajustes responsive.',
        url: 'https://www.juanamanso.org/',
      },
      {
        title: 'ILK Abogados',
        period: 'Mar 2024',
        text: 'Hero con video de fondo en WordPress/Divi, totalmente responsive.',
        url: 'https://ilk.com.ar/',
      },
      {
        title: 'Goigro',
        period: 'Oct 2023',
        text: 'Banner interactivo editable en HubSpot con HTML y CSS: texto e imagen cambian al hacer hover.',
        url: 'https://www.goigro.com/es/',
      },
    ],
  },
];

const experienceEn: Job[] = [
  {
    id: 'ausa',
    role: 'Frontend & Mobile Developer',
    company: 'Autopistas Urbanas S.A. (AUSA)',
    period: 'Oct 2025',
    current: true,
    summary: 'I build corporate web and mobile applications integrated with internal backend services.',
    bullets: [
      'I am the reference person of the frontend team: architecture, technologies, code review and interface design.',
      'I build cross-platform mobile apps with React Native and web applications with Angular, React, Next.js and Astro.',
      'I integrate REST APIs and corporate backend services, and optimize performance and user experience.',
    ],
    itemsLabel: 'Company projects I work on',
    items: [
      {
        title: 'AUSA institutional website',
        text: 'Frontend with Next.js, Tailwind CSS and Docker. Bilingual, with Microsoft Clarity, analytics and a chatbot built with Copilot.',
        url: 'https://www.ausa.com.ar/',
      },
      {
        title: 'AUSA queue management system (turnero)',
        text: 'Frontend migration of a legacy PHP system to React: self-service kiosk, waiting-room display and operator system.',
      },
    ],
    stack: ['Next.js', 'React', 'Angular', 'React Native', 'Tailwind CSS', 'Docker'],
  },
  {
    id: 'epidata',
    role: 'FullStack Developer',
    company: 'Epidata',
    period: 'Dec 2024 — Oct 2025',
    summary: 'Frontend and backend for business applications, working with functional analysts, QA and UX/UI.',
    bullets: [
      'Built and maintained frontend applications with React, Vue.js, TypeScript and Vite.',
      'Implemented APIs and business logic with Spring Boot (Java 8/11).',
      'Optimized queries and performance on Informix databases.',
      'Kept frontend and backend consistent across every integration.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'Vite', 'Spring Boot', 'Java', 'Informix'],
  },
  {
    id: 'publissoft',
    role: 'Web Developer',
    company: 'Publissoft',
    period: 'Jan 2024 — Dec 2024',
    summary: 'Sites and content for clients, with a focus on SEO and cross-functional work.',
    bullets: [
      'Built sites with HTML, CSS, JavaScript, TypeScript, React and Vue.js, and integrated content in WordPress, Shopify, Wix and Prestashop.',
      'Grew organic traffic by 30% through SEO practices.',
      "Aligned over 90% of content with the business's strategic goals.",
      'Trained 3 new team members and cut their onboarding time by 40%.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'WordPress', 'Shopify', 'SEO'],
  },
  {
    id: 'freelance',
    role: 'Frontend Developer & UI',
    company: 'Freelance',
    period: '2023 — 2024',
    summary: 'One-off design and frontend implementation collaborations.',
    bullets: [],
    stack: ['WordPress', 'Elementor', 'Divi', 'HubSpot', 'CSS'],
    items: [
      {
        title: 'Juana Manso',
        period: 'Aug 2024',
        text: 'Home redesign in WordPress/Elementor with an interactive slider, new sections and pages, and responsive fixes.',
        url: 'https://www.juanamanso.org/',
      },
      {
        title: 'ILK Abogados',
        period: 'Mar 2024',
        text: 'Hero with background video in WordPress/Divi, fully responsive.',
        url: 'https://ilk.com.ar/',
      },
      {
        title: 'Goigro',
        period: 'Oct 2023',
        text: 'Client-editable interactive banner in HubSpot with HTML and CSS: text and image change on hover.',
        url: 'https://www.goigro.com/es/',
      },
    ],
  },
];

export const experience: Record<Lang, Job[]> = { es: experienceEs, en: experienceEn };

export const stackGroups: Record<Lang, StackGroup[]> = {
  es: [
    { title: 'Frontend', items: ['Angular', 'React', 'Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Vue 3', 'Angular Material'] },
    { title: 'Mobile', items: ['React Native', 'Expo', 'Expo Router'] },
    { title: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'JWT', 'Swagger'] },
    { title: 'Datos', items: ['MySQL', 'PostgreSQL', 'SQL', 'TypeORM', 'Informix'] },
    { title: 'Producto y flujo', items: ['Git', 'Docker', 'Scrum', 'Figma', 'Vercel', 'SEO'] },
  ],
  en: [
    { title: 'Frontend', items: ['Angular', 'React', 'Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Vue 3', 'Angular Material'] },
    { title: 'Mobile', items: ['React Native', 'Expo', 'Expo Router'] },
    { title: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'JWT', 'Swagger'] },
    { title: 'Data', items: ['MySQL', 'PostgreSQL', 'SQL', 'TypeORM', 'Informix'] },
    { title: 'Product & workflow', items: ['Git', 'Docker', 'Scrum', 'Figma', 'Vercel', 'SEO'] },
  ],
};

export const dailyDrivers = ['Angular', 'React', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'];
