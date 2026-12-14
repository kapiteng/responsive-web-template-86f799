# Fieldwork

Fieldwork is a responsive archive template on Netlify. TanStack Start serves the React pages; the site does not require a database or application backend. Images are static WebP files served in responsive sizes through Netlify Image CDN.

- `src/content.ts` holds the site name, admin email, objective, project IDs, captions, and alt text. The Project menu, photo counts, and gallery routes use these records directly.
- `src/routes/` owns file-based routing. `index.tsx` is the Welcome page, `about.tsx` is the About page, and `$projectId.tsx` renders each project collection. `__root.tsx` owns shared metadata and the document shell. Do not edit the generated route tree.
- `src/components/fieldwork.tsx` owns the shared archive layout, navigation, and photo cards. Reuse the existing Radix wrappers in `src/components/ui/` for dropdown and dialog interactions.
- `src/fieldwork.css` holds the archive palette, typography, and breakpoints. Keep colors in the `--archive-*` variables and preserve visible focus states, keyboard navigation, and reduced-motion behavior.
- `public/img/` holds the source photos. Keep alt text in sync when replacing images. `netlify.toml` contains the framework's deploy configuration.
