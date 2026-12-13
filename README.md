# Portfolio — Yanina Unrein

Astro 5 (sitio estático) · TypeScript · CSS propio · ES/EN · deploy en Vercel.

## Comandos
- `npm install`
- `npm run dev` — desarrollo
- `npm run build` — type check + build a `dist/`

## Dónde editar contenido
- `src/data/content.ts` — textos, experiencia, stack (ES y EN)
- `src/data/projects.ts` — proyectos (destacados, más proyectos, archivo)
- `public/cardsImg/` — capturas. Reporte Ciudadano usa una ilustración propia
  (`src/components/ReportPreview.astro`); reemplazala por capturas reales.
- `public/CV_FullStack_YaninaUnrein.pdf` y `Resume_...pdf` — actualizar con el CV nuevo.

## Estructura y convenciones

```
src/
├─ components/
│  ├─ ui/        Primitivas reutilizables, sin contenido propio:
│  │             Button, Card, Chip, ChipList, Container, Section, SectionHeader,
│  │             Label, DashList, Reveal, Icon, FormField, FlipPhoto
│  ├─ sections/  Secciones de la home (Hero, Experience, Projects, Stack, About, Contact)
│  ├─ project/   Piezas de proyectos: FeaturedProject, ProjectTile, ProjectRow,
│  │             ProjectMeta, ProjectMedia, ReportPreview
│  ├─ layout/    Header, Footer
│  ├─ chatbot/   Chatbot
│  └─ pages/     Composición de página completa (Home, ProjectDetail)
├─ data/         Contenido (content.ts) y proyectos (projects.ts), ES/EN
├─ lib/          Helpers puros (i18n.ts: rutas por idioma)
├─ layouts/      Base.astro (head, scripts globales)
└─ styles/       tokens.css (variables), base.css (reset), typography.css
```

- **Cada primitiva de `ui/` es dueña de su CSS** (`<style is:global>` con clase propia: `.btn`, `.chip`, `.card`…), así se puede extender con `class` sin pelear con el scoping de Astro.
- **Las secciones solo componen**: no redefinen botones, chips ni tarjetas. Si una pieza se repite dos veces, se vuelve componente.
- Los ganchos de JS son `.card` (spotlight) y `.reveal` (aparición al hacer scroll); viven en `Card` y `Reveal`.
- Rutas por idioma con `lib/i18n.ts` (`projectHref`, `homeHref`) en vez de armar strings a mano.
- Agregar un botón nuevo: `<Button variant="primary" href="…" icon="download">Texto</Button>`. Un ícono nuevo: una línea en `Icon.astro`.
