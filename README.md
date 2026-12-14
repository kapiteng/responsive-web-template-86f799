# Fieldwork

Fieldwork is an editable, responsive project archive. The Welcome page features three suburban homes. Its Project menu leads to four-photo galleries of roses, cats, and cupcakes. The About page explains the site's purpose and lists the administrator's contact details.

The template uses React, TypeScript, and TanStack Start, with a shared CSS theme and Netlify Image CDN for responsive image sizes. The starter photographs are generated sample assets stored in the repository.

## Run locally

Use Node.js 22.13+ or Node.js 24, pnpm, and the Netlify CLI. From the project root:

```sh
pnpm install
netlify dev --port 8889
```

Open `http://localhost:8889`. Use Netlify Dev rather than Vite directly so the image transformation endpoint is available locally.

## Make it yours

- Edit `src/content.ts` to change the site name, project descriptions, captions, image filenames, and alt text. Replace `admin@example.com` with the email you want visitors to use and update `objective` with your site's purpose.
- Add or replace photos in `public/img/` and point the matching entries in `src/content.ts` at the new filenames. The gallery count updates automatically.
- Adjust the navy, ivory, and brass palette in `src/fieldwork.css`. Change the Welcome text in `src/routes/index.tsx` and the share description in `src/routes/__root.tsx`.
