# Trust Cleaning website

A multi-page marketing site for a Wellington cleaning company, rebuilt from a no-code builder
to a static React app with near-zero running costs.

**Stack:** React 18, React Router 6, Vite, plain CSS. Quote form via Web3Forms (free tier).
**Hosting:** Cloudflare Pages (free). Only ongoing cost is the domain.

## Run locally

```bash
npm install
cp .env.example .env     # then add your Web3Forms key
npm run dev
```

## Build and deploy

```bash
npm run build            # outputs to dist/
```

Cloudflare Pages: connect the GitHub repo, build command `npm run build`, output directory `dist`.
Single-page-app routing is handled by `public/_redirects` (Netlify) and is automatic on Cloudflare Pages.

## Editing content

All copy (services, FAQ, testimonials, contact details) is in `src/data/content.js`.

## Structure

```
src/
  components/   Layout (header/footer), shared UI, QuoteForm
  pages/        Home, Homeowners, PropertyManagers, HowItWorks, FAQ, Contact, NotFound
  data/         content.js
```
