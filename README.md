# Key Code Agency — website

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion redesign of the
Key Code Agency site. Content and brand colors were pulled from the live
`keycodeagency.com` (WordPress/Elementor) site; this project is a fresh,
standalone build — it does not depend on that WordPress install and can be
deployed anywhere Next.js runs (Vercel, Node host, etc.).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding or updating portfolio projects

All portfolio data lives in one place: [`data/projects.ts`](data/projects.ts).
To add a project, append an object to the `projects` array — the homepage
featured grid, the `/projects` filterable grid, and the `/projects/[slug]`
case-study page all render automatically from this file, no component changes
needed.

```ts
{
  title: "New Project",
  slug: "new-project",
  category: "websites", // "websites" | "web-apps" | "mobile-apps" | "ecommerce" | "branding"
  shortDescription: "One-line factual description.",
  coverImage: "/images/projects/new-project.webp",
  liveUrl: "https://example.com",
  featured: true, // shows on the homepage (first 6 featured projects)
  // optional: year, client, technologies, gallery, caseStudy: { overview, problem, solution, results }
}
```

Only fields you fill in are rendered — leave unknown fields out rather than
inventing data.

Drop new screenshots in `public/images/projects/` as `.png`, then run:

```bash
node scripts/optimize-images.mjs
```

This resizes and converts any `*-raw.png` file in that folder to an optimized
`.webp` of the same name.

## Site copy & config

All other site copy (nav, hero, services, stats, contact info, etc.) lives in
[`data/site.ts`](data/site.ts) — a single source of truth, not hardcoded across
components.

## Contact form email delivery

The "Pošalji upit" form posts to `app/api/contact/route.ts`, which sends an
email via SMTP (nodemailer). Copy `.env.example` to `.env.local` and fill in
real SMTP credentials to enable delivery:

```
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
CONTACT_TO_EMAIL=info@keycodeagency.com
```

Any SMTP provider works (Resend, Gmail app password, Zoho, your hosting's mail
server, etc.). Until these are set, the form still validates and submits, but
the API responds with a clear "not configured yet" message instead of
pretending to succeed.

## Brand assets

Logo variants live in `public/images/logo/` (full logo + icon-only mark, each
in a light and dark version). The favicon/app icon is generated from the dark
icon mark via `scripts/make-icons.mjs`.
