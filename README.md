# Namad Mohammed Portfolio V2

A responsive, print-ready portfolio for Namad Mohammed, ERP Integration and Business Analyst.

## Included

- Three-page A4 resume layout adapted for desktop and mobile
- Professional experience, education, skills, selected projects, and contact details
- Contact information at the end of page two; selected projects on page three
- Downloadable PDF plus profile photo and contact QR assets
- Standalone HTML, PDF, and QR exports in `portfolio-exports/`

## Run locally

```bash
pnpm install
pnpm dev
```

## Build and deployment

```bash
pnpm build
```

Vite writes the static website to `dist/public/`. GitHub Pages publishes that directory using `.github/workflows/deploy.yml`.

## Portfolio files

- `client/src/pages/Home.tsx` — main portfolio page
- `client/src/styles/resume.css` — responsive resume and print layout
- `client/public/` — downloadable PDF and image assets

## Live site

https://namadmohammed0-rgb.github.io/Namad-Mohammed-Portfolio-V2/

## Contact

- Email: namadmohammed0@gmail.com
- Phone: +91 62384 14128
- Location: Vembayam, Trivandrum, Kerala

## Simple version and PDF export

- A second, simpler layout lives in `client/src/simple/` and is published at `/simple/`. Its content is a copy, so update both versions together.
- "Save page as PDF" (`client/src/pdf/`) exports the page as currently displayed, on A4.
- Run `pnpm test` for the pagination tests.
