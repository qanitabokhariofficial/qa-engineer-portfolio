# Qanita Bokhari — QA Portfolio

A frontend-only portfolio site for a Senior Software Quality Engineer. React + Vite,
no backend, no database, no third-party form service.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

```
src/
  data/
    profile.js      Bio, services, experience, skills, toolkit, education, awards
    projects.js     Case studies + the shared case-study section order
    nav.js          Primary navigation items
  components/       Nav, Footer, PageHead, SectionHead, ProjectCard, CTA, Reveal, Icons
  pages/            Home, About, Services, Projects, CaseStudy, Skills, Contact, NotFound
  styles/
    layout.css      Nav, page header, footer, app shell
    sections.css    Hero, cards, timeline, case study, skills, contact, CTA
  index.css         Design tokens, base typography, shared utilities
  router.jsx        Hash router (RouterProvider + Link)
  routerContext.js  Router context + useRouter hook
  App.jsx           Route table and document titles
```

## Editing content

All copy lives in `src/data/`. Nothing is hard-coded in the components, so adding a
project means appending an object to `projects` in `src/data/projects.js`:

- `slug` becomes the URL (`#/projects/<slug>`)
- `featured: true` surfaces it on the homepage
- `sections` holds the case-study body — any section key you omit is simply not rendered,
  and the section numbering adjusts automatically. Section order comes from `sectionMeta`.

## Notes

- **Routing** is hash-based (`#/about`), so the built `dist/` folder can be dropped on any
  static host — GitHub Pages, Netlify, S3 — with no rewrite rules.
- **Contact form** validates in the browser and then composes a `mailto:` message. No data
  is transmitted or stored anywhere.
- **Motion** is driven by an IntersectionObserver fade-in and CSS transitions. All of it is
  disabled under `prefers-reduced-motion: reduce`.
