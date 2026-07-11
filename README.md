# Frontend Engineer | Johan Bautista

Personal portfolio and resume website built with Vue 3 and TypeScript.

**Live preview:** [johandev.com](https://johandev.com)

## About

A single-page portfolio showcasing professional experience, technical skills, and featured projects. Designed to be fast, accessible, responsive, and fully bilingual.

## Tech Stack

| Layer      | Technologies                                      |
| ---------- | ------------------------------------------------- |
| Framework  | Vue 3 (Composition API)                           |
| Language   | TypeScript                                        |
| Styling    | Tailwind CSS v4                                   |
| Icons      | Lucide Vue Next                                   |
| i18n       | vue-i18n (EN / ES)                                |
| Build      | Vite 6                                            |
| Utilities  | clsx, tailwind-merge, class-variance-authority    |

## Features

- **Internationalization** -- Full EN/ES support with language persistence via localStorage
- **Dark/Light theme** -- System-aware toggle with user preference persistence
- **Responsive design** -- Mobile-first layout with sm/md/lg breakpoints
- **Accessible** -- Semantic HTML, ARIA attributes, focus-visible states, `prefers-color-scheme` support
- **Zero FOUC** -- Inline script in `index.html` prevents flash of unstyled content on page load
- **Type-safe** -- Strict TypeScript with `vue-tsc` type-checking on build

## Sections

| Section        | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| Hero           | Name, role, CTA buttons (CV, LinkedIn, GitHub, Email)             |
| About          | Summary and key highlights                                        |
| Experience     | Tabbed timeline: work experience and education                    |
| Highlights     | Performance and impact metrics                                    |
| Tech Stack     | Categorized technical skills                                      |
| Projects       | Featured work with descriptions and tech tags                     |
| Contact        | LinkedIn and email links                                          |

## Project Structure

```
src/
├── assets/            # Global styles and theme tokens
├── components/        # Vue components (sections + UI primitives)
│   └── ui/            # Reusable UI components (Button)
├── composables/       # Shared logic (useTheme)
├── i18n/              # Internationalization setup
├── lib/               # Utilities (cn helper)
├── locales/           # Translation files (en.ts, es.ts)
├── App.vue            # Root component
└── main.ts            # App entry point
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start Vite dev server                |
| `npm run build`   | Type-check + production build        |
| `npm run preview` | Preview production build locally     |
| `npm run lint`    | Run ESLint                           |

## Contact

- **LinkedIn:** [linkedin.com/in/johanbautista](https://linkedin.com/in/johanbautista)
- **GitHub:** [github.com/johanbautista](https://github.com/johanbautista)
- **Email:** jsbparra@gmail.com
