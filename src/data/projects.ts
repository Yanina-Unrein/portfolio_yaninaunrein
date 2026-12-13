import type { Lang } from './content';

export type Kind = 'featured' | 'client' | 'archive';
export type Status = 'in-progress' | 'completed' | 'academic';

interface L {
  es: string;
  en: string;
}

export interface Project {
  slug: string;
  kind: Kind;
  year?: string;
  status: Status;
  collaborative: boolean;
  title: string;
  tagline: L;
  summary: L;
  role: L;
  highlights: { es: string[]; en: string[] };
  stack: string[];
  github?: string;
  url?: string;
  image?: string;
  logo?: string;
  /** Si no hay captura real, se usa una ilustración propia */
  preview?: 'report-app';
}

export const projects: Project[] = [
  {
    slug: 'reporte-ciudadano',
    kind: 'featured',
    year: '2026',
    status: 'academic',
    collaborative: true,
    title: 'Reporte Ciudadano',
    tagline: {
      es: 'App móvil para que los vecinos de Gualeguaychú reporten problemas urbanos y les den seguimiento hasta su resolución.',
      en: 'Mobile app for Gualeguaychú residents to report urban issues and track them until they are resolved.',
    },
    summary: {
      es: 'Trabajo integrador de Desarrollo para Móviles (UNER). Una sola app con dos experiencias: el vecino que reporta baches, luminarias o basura, y el operador municipal que gestiona esos reportes.',
      en: 'Capstone project for Mobile Development (UNER). One app with two experiences: the resident who reports potholes, street lights or garbage, and the municipal operator who manages those reports.',
    },
    role: {
      es: 'Parte de un equipo de 3 desarrolladores, con el trabajo dividido por módulos: autenticación y sesión, mapa y creación de reportes, y seguimiento con bandeja del operador.',
      en: 'Part of a 3-developer team, with work split by module: authentication and session, map and report creation, and tracking with the operator inbox.',
    },
    highlights: {
      es: [
        'Reporte con foto, ubicación y nota de voz, con detección de duplicados en un radio de 50 m.',
        'Cola offline: los reportes se guardan en el dispositivo y se envían cuando vuelve la conexión.',
        'Mapa con marcadores por estado y un ciclo de vida de cinco estados: recibido, en revisión, asignado, resuelto o rechazado.',
        'Bandeja para operadores con filtros, cambio de estado con comentario obligatorio y asignación a cuadrillas.',
        'Sesión persistente con token en almacenamiento seguro y reingreso con huella o rostro.',
        'Notificaciones disparadas por cambios reales de estado.',
        'Capa de servicios como única puerta de entrada a los datos: los mocks se reemplazan por la API real sin tocar las pantallas.',
      ],
      en: [
        'Report with photo, location and voice note, with duplicate detection within a 50 m radius.',
        'Offline queue: reports are stored on the device and sent when the connection returns.',
        'Map with status-colored markers and a five-state lifecycle: received, under review, assigned, resolved or rejected.',
        'Operator inbox with filters, status changes that require a comment, and assignment to crews.',
        'Persistent session with the token in secure storage and fingerprint or face re-entry.',
        'Notifications triggered by real status changes.',
        'A services layer as the single entry point to data: mocks are swapped for the real API without touching the screens.',
      ],
    },
    stack: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'react-native-maps', 'expo-sqlite', 'expo-notifications', 'EAS Build'],
    github: 'https://github.com/Team-W0rk/reporte-ciudadano',
    preview: 'report-app',
  },
  {
    slug: 'gestora',
    kind: 'featured',
    year: '2026',
    status: 'in-progress',
    collaborative: false,
    title: 'Gestora',
    tagline: {
      es: 'Sistema de gestión comercial fullstack con facturación electrónica, presupuestos y reportes.',
      en: 'Fullstack commercial management system with electronic invoicing, quotes and reports.',
    },
    summary: {
      es: 'Sistema integral para gestionar clientes, productos, presupuestos y facturación. Lo estoy construyendo de punta a punta con un enfoque de producción: módulos desacoplados, contratos documentados y procesamiento asíncrono.',
      en: 'End-to-end system to manage customers, products, quotes and invoicing. I am building it with a production mindset: decoupled modules, documented contracts and asynchronous processing.',
    },
    role: {
      es: 'Responsable de todo el sistema: diseño de la arquitectura, frontend en Angular, API en NestJS y modelado de la base de datos.',
      en: 'Owner of the whole system: architecture design, Angular frontend, NestJS API and database modeling.',
    },
    highlights: {
      es: [
        'Autenticación con JWT y arquitectura modular en NestJS.',
        'API documentada con Swagger, para que el contrato con el frontend sea explícito.',
        'Procesamiento asíncrono con colas (Bull) para tareas pesadas.',
        'Gestión de clientes, productos, presupuestos, facturación electrónica y reportes.',
        'Dashboard y CRUD de entidades con Angular y Angular Material.',
      ],
      en: [
        'JWT authentication and modular architecture in NestJS.',
        'API documented with Swagger, so the contract with the frontend is explicit.',
        'Asynchronous processing with queues (Bull) for heavy tasks.',
        'Management of customers, products, quotes, electronic invoicing and reports.',
        'Dashboard and entity CRUD with Angular and Angular Material.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'Angular Material', 'Node.js', 'NestJS', 'SQL', 'TypeORM', 'JWT', 'Swagger'],
    image: '/cardsImg/gestora/logingestora.webp',
    logo: '/cardsImg/gestora/logo-gestora.svg',
  },
  {
    slug: 'startup-crm',
    kind: 'featured',
    year: '2025',
    status: 'in-progress',
    collaborative: true,
    title: 'Startup CRM',
    tagline: {
      es: 'CRM para startups con integración nativa a WhatsApp y correo electrónico.',
      en: 'CRM for startups with native WhatsApp and email integration.',
    },
    summary: {
      es: 'CRM desarrollado en equipo durante la simulación laboral de No Country, para gestionar leads y clientes con múltiples canales de comunicación.',
      en: 'CRM built by a team during the No Country work simulation, to manage leads and customers across multiple communication channels.',
    },
    role: {
      es: 'Frontend developer en un equipo multidisciplinario, trabajando con Angular 20, Tailwind CSS v4 y Angular Material.',
      en: 'Frontend developer in a cross-functional team, working with Angular 20, Tailwind CSS v4 and Angular Material.',
    },
    highlights: {
      es: [
        'Interfaz en Angular 20 con Tailwind CSS v4 y Angular Material.',
        'Integración con un backend en Java y Spring Boot sobre PostgreSQL.',
        'Gestión de leads y clientes con comunicación por WhatsApp y correo.',
      ],
      en: [
        'Interface in Angular 20 with Tailwind CSS v4 and Angular Material.',
        'Integration with a Java and Spring Boot backend on PostgreSQL.',
        'Lead and customer management with WhatsApp and email communication.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Angular Material', 'Node.js', 'Java', 'Spring Boot', 'PostgreSQL'],
    github: 'https://github.com/orgs/S11-25-Equipo-53-WebApp/repositories',
    url: 'https://startupcmr.netlify.app/',
    image: '/cardsImg/crm/startup-crm.webp',
    logo: '/cardsImg/crm/crm-logo.svg',
  },
  {
    slug: 'spotify-clone',
    kind: 'client',
    year: '2024',
    status: 'in-progress',
    collaborative: false,
    title: 'Spotify Clone',
    tagline: {
      es: 'Clon fullstack de Spotify Web con playlists y favoritos.',
      en: 'Fullstack Spotify Web clone with playlists and favorites.',
    },
    summary: {
      es: 'Aplicación fullstack que replica las funciones principales de Spotify Web: reproducción, registro e inicio de sesión, playlists personalizadas y favoritos.',
      en: 'Fullstack app that replicates the main features of Spotify Web: playback, sign-up and login, custom playlists and favorites.',
    },
    role: {
      es: 'Desarrollo completo: diseño de interfaz, backend, base de datos e integración.',
      en: 'End-to-end development: interface design, backend, database and integration.',
    },
    highlights: {
      es: ['Registro, login y sesiones.', 'Playlists personalizadas y favoritos.', 'Reproducción de música.'],
      en: ['Sign-up, login and sessions.', 'Custom playlists and favorites.', 'Music playback.'],
    },
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/Yanina-Unrein/Spotify_clone',
    url: 'https://spoty-music-clon.vercel.app/',
    image: '/cardsImg/spotifyClon/spotifyApp.webp',
    logo: '/cardsImg/spotifyClon/Spotify-Logo.svg',
  },
  {
    slug: 'reservation-api',
    kind: 'client',
    year: '2025',
    status: 'completed',
    collaborative: true,
    title: 'API de Reservas',
    tagline: {
      es: 'API REST para gestionar reservas de salones de cumpleaños.',
      en: 'REST API to manage birthday hall bookings.',
    },
    summary: {
      es: 'API REST para la tecnicatura en Desarrollo Web de la UNER, con autenticación, gestión de reservas, estadísticas y reportes descargables.',
      en: 'REST API for the UNER Web Development program, with authentication, booking management, statistics and downloadable reports.',
    },
    role: {
      es: 'Desarrollé el backend completo con Node.js y Express: autenticación y gestión de reservas.',
      en: 'Built the complete backend with Node.js and Express: authentication and booking management.',
    },
    highlights: {
      es: ['Autenticación con JWT.', 'Validación de entradas con express-validator.', 'Documentación con Swagger.', 'Estadísticas y exportación a Excel y PDF.'],
      en: ['JWT authentication.', 'Input validation with express-validator.', 'Swagger documentation.', 'Statistics and Excel/PDF export.'],
    },
    stack: ['Node.js', 'Express', 'MySQL', 'JWT', 'Swagger', 'express-validator'],
    github: 'https://github.com/Yanina-Unrein/tp-sistema-reserva-salones',
    image: '/cardsImg/reservation-api/reservation-api.webp',
    logo: '/cardsImg/reservation-api/reservation-logo.svg',
  },
  {
    slug: 'joyeria-melo',
    kind: 'client',
    year: '2025',
    status: 'completed',
    collaborative: false,
    title: 'Joyería Melo',
    tagline: {
      es: 'Sitio de una joyería real, diseñado y desarrollado de punta a punta.',
      en: 'A real jewelry brand site, designed and built end to end.',
    },
    summary: {
      es: 'Sitio web para la joyería Melo con una experiencia visual elegante y totalmente responsive.',
      en: 'Website for the Melo jewelry brand with an elegant, fully responsive visual experience.',
    },
    role: {
      es: 'Diseño de la interfaz, arquitectura del sitio e implementación.',
      en: 'Interface design, site architecture and implementation.',
    },
    highlights: {
      es: ['Diseño de interfaz propio llevado a código.', 'Astro con componentes React donde hace falta interactividad.', 'Despliegue en Vercel.'],
      en: ['Custom interface design taken to code.', 'Astro with React components where interactivity is needed.', 'Deployed on Vercel.'],
    },
    stack: ['Astro', 'React', 'TypeScript', 'CSS', 'Vercel'],
    github: 'https://github.com/Yanina-Unrein/jewellery_page',
    url: 'https://www.melo.sv/',
    image: '/cardsImg/meloJewelry/melo-detail.webp',
    logo: '/cardsImg/meloJewelry/melo-logo.svg',
  },
  {
    slug: 'portfolio-samuel',
    kind: 'client',
    year: '2024',
    status: 'completed',
    collaborative: true,
    title: 'Portfolio Samuel Carranza',
    tagline: {
      es: 'Landing para un fotógrafo y editor de video.',
      en: 'Landing page for a photographer and video editor.',
    },
    summary: {
      es: 'Landing en React que muestra el trabajo profesional de un fotógrafo y editor de video.',
      en: "React landing page showcasing a photographer and video editor's professional work.",
    },
    role: {
      es: 'Diseño visual e implementación de componentes clave.',
      en: 'Visual design and implementation of key components.',
    },
    highlights: {
      es: ['Secciones pensadas para exhibir trabajo visual.', 'Diseño responsive.'],
      en: ['Sections designed to showcase visual work.', 'Responsive design.'],
    },
    stack: ['React', 'Vite', 'TypeScript', 'CSS', 'Vercel'],
    github: 'https://github.com/Codelens-work/-Portfolio-Samuel-Carranza',
    url: 'https://samuel-carranza.vercel.app/',
    image: '/cardsImg/portfolio-Samuel/samuel-portfolio.webp',
    logo: '/cardsImg/portfolio-Samuel/logoSamuel.svg',
  },
  {
    slug: 'avocado',
    kind: 'archive',
    year: '2024',
    status: 'completed',
    collaborative: true,
    title: 'Avocado',
    tagline: { es: 'Red social de recetas.', en: 'Recipe social network.' },
    summary: {
      es: 'Aplicación para que usuarios registrados creen y compartan recetas, realizada para la tecnicatura en Desarrollo Web y Aplicaciones Digitales.',
      en: 'App for registered users to create and share recipes, built for the Web Development and Digital Applications program.',
    },
    role: {
      es: 'Interfaz dinámica en Angular con componentes personalizados.',
      en: 'Dynamic Angular interface with custom components.',
    },
    highlights: {
      es: ['Componentes Angular propios.', 'Backend con Node.js, Express y MySQL.'],
      en: ['Custom Angular components.', 'Backend with Node.js, Express and MySQL.'],
    },
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/Nervios-de-Acero/Avocado-Frontend/tree/main',
    image: '/cardsImg/avocado/avocadoFC.webp',
    logo: '/cardsImg/avocado/logo-palta.png',
  },
  {
    slug: 'movie-app',
    kind: 'archive',
    year: '2025',
    status: 'completed',
    collaborative: false,
    title: 'MovieApp',
    tagline: { es: 'Explorador de películas en Angular.', en: 'Movie explorer in Angular.' },
    summary: {
      es: 'Aplicación en Angular para explorar una colección de películas, con vista de detalle y diseño responsive.',
      en: 'Angular app to explore a movie collection, with a detail view and responsive design.',
    },
    role: { es: 'Desarrollo completo con componentes modulares y servicios.', en: 'Full development with modular components and services.' },
    highlights: { es: ['Componentes modulares.', 'Servicios para el acceso a datos.'], en: ['Modular components.', 'Services for data access.'] },
    stack: ['Angular', 'TypeScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/Yanina-Unrein/app-peliculas',
    url: 'https://app-peliculas-tan.vercel.app/',
    image: '/cardsImg/movie-app/movie-app.webp',
    logo: '/cardsImg/movie-app/movie-logo.svg',
  },
  {
    slug: 'clima-dinamico',
    kind: 'archive',
    year: '2025',
    status: 'completed',
    collaborative: false,
    title: 'Clima Dinámico',
    tagline: { es: 'App del clima con fondos que cambian según el tiempo y la hora.', en: 'Weather app with backgrounds that change with conditions and time of day.' },
    summary: {
      es: 'Aplicación meteorológica con fondos dinámicos, mensajes adaptados al horario y detalle de datos del clima.',
      en: 'Weather app with dynamic backgrounds, time-aware messages and detailed weather data.',
    },
    role: { es: 'Desarrollo completo con Vue 3 y Composition API.', en: 'Full development with Vue 3 and the Composition API.' },
    highlights: { es: ['Integración con OpenWeatherMap.', 'Sistema de fondos dinámicos.'], en: ['OpenWeatherMap integration.', 'Dynamic background system.'] },
    stack: ['Vue 3', 'Composition API', 'JavaScript', 'OpenWeatherMap API'],
    github: 'https://github.com/Yanina-Unrein/clima-dinamico',
    url: 'https://clima-dinamico.netlify.app/',
    image: '/cardsImg/clima-dinamico/dynamic-weather.webp',
    logo: '/cardsImg/clima-dinamico/dynamic-weather-logo.svg',
  },
  {
    slug: 'expense-tracker',
    kind: 'archive',
    year: '2025',
    status: 'completed',
    collaborative: false,
    title: 'Expense Tracker',
    tagline: { es: 'Control de gastos con gráfico SVG interactivo.', en: 'Expense tracking with an interactive SVG chart.' },
    summary: {
      es: 'Aplicación en Vue.js para administrar ingresos y egresos, con un gráfico dinámico hecho en SVG. Parte del curso práctico de Vue.js de Platzi.',
      en: 'Vue.js app to manage income and expenses, with a dynamic SVG chart. Built as part of the Platzi practical Vue.js course.',
    },
    role: { es: 'Implementación completa con Vue 3 y Composition API.', en: 'Full implementation with Vue 3 and the Composition API.' },
    highlights: { es: ['Gráfico SVG interactivo.', 'Persistencia en LocalStorage.'], en: ['Interactive SVG chart.', 'LocalStorage persistence.'] },
    stack: ['Vue 3', 'Composition API', 'JavaScript', 'SVG'],
    github: 'https://github.com/Yanina-Unrein/expense-tracker',
    image: '/cardsImg/expense-tracker/expense-tracker.webp',
    logo: '/cardsImg/expense-tracker/expense-logo.svg',
  },
  {
    slug: 'todo-app',
    kind: 'archive',
    year: '2025',
    status: 'completed',
    collaborative: false,
    title: 'ToDo App',
    tagline: { es: 'Gestor de tareas con filtros por estado.', en: 'Task manager with status filters.' },
    summary: {
      es: 'Aplicación para agregar, completar y eliminar tareas, con filtros por estado.',
      en: 'App to add, complete and delete tasks, with status filters.',
    },
    role: { es: 'Interfaz interactiva en Angular con componentes dinámicos.', en: 'Interactive Angular interface with dynamic components.' },
    highlights: { es: ['Componentes dinámicos.', 'Filtrado por estado.'], en: ['Dynamic components.', 'Status filtering.'] },
    stack: ['Angular', 'TypeScript', 'CSS'],
    github: 'https://github.com/Yanina-Unrein/ToDo',
    url: 'https://to-do-liard-pi.vercel.app/',
    image: '/cardsImg/toDo/toDo.webp',
    logo: '/cardsImg/toDo/toDo-icon.svg',
  },
];

export const pick = (l: L, lang: Lang) => l[lang];
export const byKind = (k: Kind) => projects.filter((p) => p.kind === k);
