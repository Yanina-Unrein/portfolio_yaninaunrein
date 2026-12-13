import type { Lang } from '@/data/content';

/** Prefijo de ruta por idioma: español en la raíz, inglés bajo /en. */
export const basePath = (lang: Lang): string => (lang === 'es' ? '' : '/en');

export const homeHref = (lang: Lang): string => `${basePath(lang)}/`;

export const projectHref = (lang: Lang, slug: string): string => `${basePath(lang)}/projects/${slug}`;
