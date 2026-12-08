# site

Marketing site for Maestro (name may change): https://github.com/avqo/Releases

Next.js (App Router) + TypeScript + Tailwind CSS. No analytics, cookies, forms or tracking.

## Local development

Needs Node 20.9 or later (tests need Node 22.18+ for built-in TypeScript support).

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, must pass before deploying
npm start        # serve the production build
npm test         # unit test for picking the DMGs from a GitHub release
```

## Where things live

- `src/content/site.ts`: product name, tagline, public URL, description, links and header nav. Renaming the app is a one-line change to `name` here.
- `src/app/layout.tsx`: shared header, footer and metadata for every route.
- `src/app/page.tsx`: the home page and its copy.
- `src/app/opengraph-image.tsx`: the Open Graph image, generated at build time from `site.ts`.
- `src/components/DownloadButtons.tsx` and `src/lib/release.ts`: download buttons. At build time, and then at most once an hour, the site fetches the newest release (pre-releases included) from the GitHub API and links the `*-arm64.dmg` and the other `.dmg`. If the API call fails, or a DMG is missing, the button links to the releases page instead.
- `public/screenshots`, `public/brand`: copied from avqo/maestro (`docs/screenshots`, `assets`). `public/brand/icon.svg` is the favicon.

To add a route, create `src/app/pricing/page.tsx` (or `src/app/account/page.tsx`). It gets the header and footer from the layout. Then point its nav item in `site.ts` at the new path (for example `/#pricing` → `/pricing`) and remove the matching section from the home page.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New… › Project** and import the repository. Vercel detects Next.js; keep the default build settings. No environment variables are needed.
3. Deploy. Pushes to the default branch deploy to production; other branches get preview URLs.
4. Add your domain under **Project › Settings › Domains**.

Or from the CLI: `npx vercel` for a preview, `npx vercel --prod` for production.

## Deploy to Netlify

Netlify runs Next.js natively, including the hourly refresh of the download buttons. No config file is needed.

1. Push this repository to GitHub.
2. In Netlify, open the site and go to **Site configuration › Build & deploy › Continuous deployment › Link repository**, or choose **Add new project › Import an existing project**.
3. Keep the detected settings (build command `npm run build`). Set the production branch to the branch you deploy from.

Or from the CLI, after `npx netlify-cli login` and `npx netlify-cli link`: `npx netlify-cli deploy --build --prod`.

## Domain

`url` in `src/content/site.ts` is the site's public address, used for absolute links in social previews. Change it when the domain changes.
