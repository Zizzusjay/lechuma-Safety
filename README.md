# Lechuma Safety Consulting — TypeScript + React + Vite

Modern rebuild of the Lechuma Safety Consulting website. The original plain HTML/CSS/JS site is preserved intact inside [`static-site/`](./static-site/).

## What Changed

- **Language & Stack**: Migrated from plain static HTML/CSS/JS to **TypeScript + React 19 + Vite 6 + Tailwind CSS v4**.
- **Animations**: Powered by **Framer Motion** — scroll progress indicator, hero parallax depth, staggered spring-physics reveals, shared-element `layoutId` active navigation pill & course filter tabs, smooth page transitions (`AnimatePresence`), scroll-linked approach timeline, interactive modals, and circular scroll-to-top progress button. Honors `prefers-reduced-motion` automatically.
- **Icons**: Crisp, unified **Lucide React** icons (replacing the duplicated SVG sprite across every HTML page).
- **Single Source of Truth**: All Payhip links, EmailJS credentials, courses, services, toolbox talk topics, and legal sections live in typed modules under `src/config/` and `src/data/`.
- **Interactive Upgrades**:
  - Live **search & animated category filter tabs** on `/courses`
  - **Quick-preview modal** for every course (including bundled items for *OHS Academy 101*)
  - **Rich detail modal** for every service on `/services`
  - **Toolbox Talk Starter library** on `/blog` with expandable talking points, one-click copy, and print support
  - Consistent header/footer, cleaned-up UTF-8 punctuation, and responsive spring mobile drawer

## Commands

```bash
npm install      # install dependencies
npm run dev      # start local dev server at http://localhost:5173
npm run build    # type-check with tsc and build production bundle to dist/
npm run preview  # preview the production build locally
```

## Project Structure

```text
├── src/
│   ├── config/site.ts               # Payhip URLs, EmailJS config, contact info, nav links
│   ├── data/
│   │   ├── courses.ts               # Typed course catalog
│   │   ├── services.ts              # Typed services catalog
│   │   └── content.ts               # Pillars, approach steps, values, toolbox talks, legal text
│   ├── components/
│   │   ├── MotionPrimitives.tsx     # Framer Motion wrappers & scroll-linked primitives
│   │   ├── Header.tsx               # Sticky glass header + shared-element active pill
│   │   ├── Footer.tsx               # Brand footer + Payhip student dashboard CTA
│   │   ├── CourseCard.tsx           # Course card with animated badge & preview trigger
│   │   ├── CourseModal.tsx          # Quick-preview modal
│   │   ├── ServiceCard.tsx          # Service card
│   │   ├── ServiceModal.tsx         # Service detail modal
│   │   ├── PageHero.tsx             # Animated dark hero banner
│   │   ├── CtaBanner.tsx            # Closing call-to-action card
│   │   └── ScrollToTopButton.tsx    # Scroll progress ring button
│   ├── pages/                       # Home, About, Services, Courses, Blog, Contact, Privacy, Terms, 404
│   ├── App.tsx                      # Routes + AnimatePresence page transitions
│   ├── index.css                    # Tailwind v4 + custom design tokens
│   └── main.tsx                     # Root entry with MotionConfig & BrowserRouter
├── public/
│   ├── images/                      # Cleanly renamed brand & course artwork
│   ├── _redirects                   # SPA fallback for Netlify / Cloudflare Pages
│   ├── favicon.svg
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── vercel.json                      # SPA rewrite rule for Vercel
└── static-site/                     # Original static HTML backup
```

## Configuration

Edit [`src/config/site.ts`](./src/config/site.ts) to update:
- Payhip storefront, login, signup, and dashboard URLs
- EmailJS `publicKey`, `serviceId`, and `templateId`
- Phone, email, address, and social links

## Note on Course Artwork

In the original `static-site/images/` folder, `awareness training.jpeg` (copied to `public/images/course-crowd-management.jpeg`) displays the title *"OHS Management Systems Awareness Training"*. You may want to swap that image when you have dedicated artwork for **Crowd Management Fundamentals**.
