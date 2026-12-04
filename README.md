# Sarah Nkansah — Digital Marketing Portfolio (Static / Hardcoded)

A fully static, hardcoded Next.js 14 (App Router, TypeScript) digital marketing portfolio for Sarah Nkansah. All content is stored directly in code with **no backend, no database, no admin server, and no API keys required**.

## Running Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs a 100% static site to /out
```

## Where to Edit Hardcoded Content

All portfolio data lives in two clean TypeScript files:

- **`data/portfolio.ts`** — Edit, add, or remove items across all three tabs:
  - `CASE_STUDIES` (includes Situation, Task, Action, Results, Client, Year, Services, Tools, Google Drive / presentation link)
  - `PROJECTS` (includes Role, Date, Tools, Live Link, Google Drive link)
  - `DESIGN_PROJECTS` (supports multi-image `galleryImages` previews in the modal)
- **`data/site.ts`** — Edit profile details, CV URL, LinkedIn URL, hero stats, skills, resume experience & education, testimonials, and contact details (email, WhatsApp, Calendly).

Place any new project images inside `public/assets/img/portfolio/` and reference them as `/assets/img/portfolio/your-file.webp`.

## Contact Form

`components/ContactForm.tsx` works purely client-side without any server route or email API key—submitting the form validates the inputs and opens the visitor's email client pre-addressed to `nanaowusua1996@gmail.com`.

## Static Deployment

Because `next.config.mjs` enables `output: "export"`, running `npm run build` generates a static site in `out/` that can be deployed anywhere (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host) with zero environment variables.
