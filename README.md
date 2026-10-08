# Coinly — marketing website

The Coinly website, built from the **[Coinly Design System](https://www.figma.com/design/ef3jLJJPg2jSgQGOadhdb1/Coinly-design-system)** and the Web Design screens in the Coinly Figma file.

- **Live:** https://coinly-vercel.vercel.app
- **Design system (Figma):** https://www.figma.com/design/ef3jLJJPg2jSgQGOadhdb1/Coinly-design-system
- **Source designs (Figma):** https://www.figma.com/design/EKHZssvyQ81HsCdN1elxC8/Coinly-Design

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: hero, coins we trade, services, app, security, values, CTA |
| `/about` | About us: mission, featured articles, team, hiring CTA |
| `/faqs` | FAQs with topic tabs and an accessible accordion (plus FAQPage structured data) |
| `/get-started` | Account sign-up form → `POST /api/signup` |
| `/contact` | Contact form → `POST /api/contact` |
| `/terms`, `/privacy` | Legal pages |

The footer has a **Design system** section that links to the Figma library and to its Getting started, Foundations, Components and Patterns pages.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components) + React 19 + TypeScript
- Plain CSS with design tokens in `src/app/globals.css`, named after the Figma variables (`--bg-brand`, `--text-secondary`, `--radius-lg`…)
- General Sans (brand typeface, via Fontshare) and Geist Mono
- Untitled UI line icons (`src/components/Icons.tsx`)

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Forms

`/api/signup` and `/api/contact` validate on the server (`src/lib/validation.ts`, shared with the client) and currently log submissions to the Vercel function logs. Connect a database, CRM or email provider in those route handlers to store them.
