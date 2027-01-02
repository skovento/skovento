# Skovento

Skovento’s Ahmedabad agency homepage runs on Next.js App Router, TypeScript and Node SQLite. The supplied Word document and the original HTML, CSS and JavaScript remain in the repository for reference. Next.js serves the new homepage at `/` and redirects the original HTML URLs.

## Local setup

Use Node.js 22.13 or newer with npm. Node 24 is recommended.

```sh
npm ci
npm run setup
npm run dev
```

Open [the homepage](http://localhost:3000) and [the lead dashboard](http://localhost:3000/admin). The setup script generates a random `ADMIN_PASSWORD` in the ignored `.env.local` file and leaves existing files intact. If you manage your own environment, set a strong random password of at least 16 characters. Restart after changing it. Changing the password invalidates existing sessions.

## Production

```sh
npm run build
npm start
```

- On Vercel or another serverless host, connect a Turso (libSQL) database, which sets `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`, then redeploy. Tables are created on first use. Their disk is read-only, so the SQLite file cannot be used there. Without a database, sign-in works and `/admin` explains what is missing.
- On a Node server with a persistent disk, leave those empty. Enquiries are kept in `data/skovento.sqlite`, or the private path in `SKOVENTO_DB_PATH`. Back it up with a SQLite-aware tool and restrict access to the application account.
- Set a separate production `ADMIN_PASSWORD` in the host’s secret manager. Keep the service behind HTTPS and forward the original host header.
- A reverse proxy can set and overwrite `X-Real-IP` for each request. Set `TRUST_PROXY=1` only if that proxy is the sole entry point and replaces any client-supplied value. Otherwise login and enquiry limits are shared across clients. Vercel needs no setting.
- Set `SITE_URL` before building if the public origin differs from `https://www.skovento.com`. The sitemap, canonical links, social preview, JSON-LD and machine-readable summary use this origin.
- Check the displayed phone number, proposal terms and privacy practices before launch. Review leads at `/admin`. Calls and WhatsApp links open the relevant app and do not create leads. Only successful form submissions are saved. Each one is also emailed when `SMTP_PASS` is set.

### Enquiry emails

Set `SMTP_USER`, `SMTP_PASS` and `ENQUIRY_TO` (comma separated) in `.env.local`, and in the host’s environment settings for the live site, then restart. For Gmail, `SMTP_PASS` is an App Password, which needs 2-Step Verification on the sending account. Use `SMTP_HOST` and `SMTP_PORT` for another provider. Sign in at `/admin` and press “Send test email” to check. An enquiry that is saved but not emailed stays in the dashboard and the reason is in the server log. If the database is unavailable, the enquiry is accepted only once the email has been sent.

Sign-in is a signed cookie that lasts eight hours. Changing `ADMIN_PASSWORD` ends every session. To run the tests against a libSQL server instead of a file, set `QA_TURSO_URL` and `QA_TURSO_TOKEN`; use a throwaway database, because the tests write to it.

## Content and discovery

Edit the shared services, FAQ answers, lead categories and contact details in `lib/content.ts`. The page layout lives in `app/page.tsx` and styling in `app/globals.css`. Glass surfaces, tabs and the floating menu are in `app/glass.css`. The animated service illustrations are in `app/Scene.tsx` and `app/scenes.css`. The questions typed in the homepage search, with their answers and links, are in `lib/questions.ts` and animated by `app/Ask.tsx`. The four service pages are written in `lib/services.ts` and rendered by `app/[service]/page.tsx`. Each section has a `kind` that sets its layout, and an action that selects the matching option in the enquiry form. Case studies live in `lib/case-studies.ts`. Add one entry per real project, with the client’s approval and a source for each result. About and contact copy is in `app/about/page.tsx` and `app/contact/page.tsx`. Also update `public/offline.html` when the phone number changes. The public site includes an Open Graph preview, page metadata, a local business and services graph, FAQ markup, `/sitemap.xml`, `/robots.txt` and `/llms.txt`. The summary is a supplemental discovery aid. Search inclusion, rich results and AI citations depend on external platforms.

## Identity and motion

The selected SV Fold mark lives at `public/sv-fold.svg`. The six logo studies and the wordmark are in `design/`. Manrope is served locally. The header uses the same paths inline in `app/Brand.tsx`.

The 3D story uses Three.js for geometry and reflective materials in `app/art/scene.ts` and GSAP ScrollTrigger in `app/art/motion-engine.ts`. One renderer follows the active illustration. Smooth scrolling (Lenis), heading type and the other scroll effects are in `app/art/page-engine.ts`. The control in the bottom right of the hero pauses the animations and remembers the preference in that browser. Reduced motion and data saver settings start with the WebP posters. The page content, service links and answers render on the server.

After editing geometry, run `node scripts/art.mjs` with WebGL2-capable Chrome installed to render new transparent posters. Pass stage names, such as `node scripts/art.mjs web chat`, to render only those. Then run `node scripts/identity.mjs` to refresh the social preview and app icons. Rebuild after changing the public assets.

## Phone installation

Open the deployed HTTPS site and use **Install app** in the footer. On iPhone use Safari’s Share menu and **Add to Home Screen**. On Android use Chrome’s install option. The service worker provides an offline contact screen. It does not cache leads or admin pages. An internet connection is required to submit a form or use the dashboard. Bump the cache version in `public/sw.js` when changing the offline assets.

## QA

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright uses installed Chrome by default. Set `CHROME_CHANNEL` to another installed Chromium channel if necessary. The test process starts its own local production server on port 3190, or the value of `QA_PORT`, and generates separate credentials and a SQLite file under the ignored `qa-output/` directory. Screenshots are written there as well.
