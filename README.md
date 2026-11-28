# MIPT Meet 2027 — Conference Website

Source for the official conference website of **MIPT Meet 2027**: a single-page
conference site with an anchored navigation menu, downloadable brochure and
concept note, searchable paper tracks, convener information, registration
dates, contacts, and a separate Executive Programme page with FAQs.

## Conference at a glance

|                |                                                                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Event**      | International Conference on Management, Innovation, Intellectual Property, and Technology Transfer for Viksit Bharat (MIPT Meet 2027)                                                         |
| **Themes**     | Management, Innovation, Intellectual Property, Technology Transfer, IKS, Traditional Knowledge, Law, Policy and Science & Technology for Viksit Bharat                                        |
| **Dates**      | 18th–20th March, 2027                                                                                                                                                                         |
| **Venue**      | IIT Bombay, Mumbai, Maharashtra, India                                                                                                                                                        |
| **Organisers** | Indian Institute of Technology Bombay (IIT Bombay) & Indian Institute of Technology Kharagpur (IIT Kharagpur), celebrating IIT Kharagpur Platinum Jubilee (August 18, 2025 – August 18, 2027) |
| **Contact**    | varadraj@som.iitb.ac.in                                                                                                                                                                       |

## Tech stack

- **React 19** with **TypeScript**
- **TanStack Start** — file-based routing with server-side rendering
- **Vite 8** and **Nitro** (Cloudflare Workers build target)
- **Tailwind CSS v4** for the visual system (`src/styles.css`)
- **Radix UI** primitives and shadcn-style components in `src/components/ui`
- **lucide-react** icons, **react-hook-form** + **zod**, **recharts**
- **Vitest** + **Testing Library** for tests
- **Bun** as the package manager (`bun.lock`); npm also works

## Getting started

Requirements: Node.js 20.19+ (or Bun 1.x).

```bash
git clone https://github.com/Ruchitbhalerao/IPT.git
cd IPT
bun install          # or: npm install
bun run dev          # or: npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:3000`).

## Scripts

| Command              | What it does                                                    |
| -------------------- | --------------------------------------------------------------- |
| `bun run dev`        | Start the Vite dev server                                       |
| `bun run build`      | Production build (TanStack Start + Nitro, output in `.output/`) |
| `bun run build:dev`  | Production build in development mode                            |
| `bun run preview`    | Preview the production build locally                            |
| `bun run lint`       | Run ESLint                                                      |
| `bun run format`     | Format the project with Prettier                                |
| `bun run test`       | Run the Vitest suite once                                       |
| `bun run test:watch` | Run Vitest in watch mode                                        |

## Routes

| File                                 | URL                    | Purpose                                           |
| ------------------------------------ | ---------------------- | ------------------------------------------------- |
| `src/routes/index.tsx`               | `/`                    | Main conference page, metadata, and Event JSON-LD |
| `src/routes/executive-programme.tsx` | `/executive-programme` | Executive Programme details and FAQs              |
| `src/routes/__root.tsx`              | —                      | Root document shell shared by both routes         |

TanStack Start generates `src/routeTree.gen.ts` automatically — don't edit it by hand.

## What's on the site

- Sticky navigation with Home, About, Conference Brochure, Call for Papers, Dates & Registration, Conveners, Contact Us, Executive Programme, and FAQs
- Brochure PDF in a dialog, plus a direct concept-note download
- Scopus indexed proceeding and special issue publication highlights, eight conference highlights
- Searchable conference themes and five submission categories
- Important dates and registration fees (INR, excluding 18% GST)
- Convener / Co-Convener cards with email links, plus secretariat contacts, official email copy-to-clipboard, and social links
- Mobile navigation drawer and responsive layouts
- Executive Programme page with schedule, fees, application steps, and FAQ accordion
- SEO metadata and `schema.org/Event` structured data

## Project structure

```
public/
  downloads/ipt-meet-2027-concept-note.pdf   # concept note download
  DeepTech-Strategy-Commercialisation-Brochure.pdf
  favicon.ico, favicon.png, poster.jpg, robots.txt
src/
  assets/                 # logos, badge, and brand artwork
  components/
    conference-site.tsx   # homepage sections and content
    executive-programme.tsx
    site-chrome.tsx       # shared header, footer, section headings
    ui/                   # reusable Radix/shadcn-style components
  lib/
    site-config.ts        # conference identity, nav items, dates, contacts
    social-links.ts       # official social profiles
    utils.ts              # cn() and shared helpers
  routes/                 # file-based routes (see table above)
  styles.css              # global styles and design tokens
  test/                   # Vitest tests
  router.tsx, server.ts, start.ts
```

## Updating content

Most public-facing text and links live in two files:

- `src/lib/site-config.ts` — conference name, dates, tagline, navigation items, emails, brochure/concept-note URLs, and contact people.
- `src/lib/social-links.ts` — official social profile URLs and labels.

Section copy for the homepage is in `src/components/conference-site.tsx`; the
Executive Programme content is in `src/components/executive-programme.tsx`.
Replace the PDFs in `public/` to update downloads. Global colours and typography
are defined in `src/styles.css`.

## Tests

```bash
bun run test
```

Routing is covered in `src/test/app-routing.test.tsx`; test setup lives in
`src/test/setup.ts`.

## Deployment

```bash
bun run build
bun run preview
```

The build emits a Nitro server bundle in `.output/` targeting Cloudflare Workers.
Configure any required environment variables in your hosting provider before
deploying.
