# Architecture Overview

## System Overview
The **Trippy** project is a client‑side single‑page application (SPA) built with **React 19** and bundled by **Vite**. It serves static assets (images, CSS) and renders all pages in the browser using **React Router v7** for client‑side navigation. There is no backend; all data (destinations, trip descriptions, images) is compiled into the bundle at build time.

## Tech Stack
| Layer | Technology |
|------|------------|
| UI Library | React 19 (ESM) |
| Build Tool | Vite 7 |
| Styling | TailwindCSS 4 + custom CSS modules |
| Routing | React Router 7 |
| Language | JavaScript (ES2023) |
| Package Manager | npm |
| Linting | ESLint 9 |

## High‑Level Data Flow
```mermaid
flowchart LR
    Browser -->|request| ViteDevServer["Vite dev server / static host"]
    ViteDevServer -->|serve| Bundle[("bundle.js" + assets)]
    Bundle -->|React render| App["<App/>"]
    App -->|Routes| Router["<Routes/>"]
    Router -->|Render| Page["Home / About / Service / Contact"]
    Page -->|Compose| Components["Navbar, Hero, Destination, Trip, Footer, ..."]
    Components -->|props / local state| UI["DOM"]
```

## Directory Structure
```
src/
├─ assets/                # static images (photos, icons)
├─ components/            # UI primitives
│   ├─ Navbar.jsx
│   ├─ MenuItem.jsx
│   ├─ Hero.jsx + HeroStyles.css
│   ├─ Destination.jsx + DestinationData.jsx + DestinationStyles.css
│   ├─ Trip.jsx + TripData.jsx + TripStyles.css
│   ├─ Footer.jsx + FooterStyles.css
│   ├─ AboutUs.jsx + AboutUsStyles.css
│   └─ ContactForm.jsx + ContactFormStyles.css
├─ routes/                # page‑level components wired to React Router
│   ├─ Home.jsx
│   ├─ About.jsx
│   ├─ Service.jsx
│   └─ Contact.jsx
├─ App.jsx                # top‑level route container
├─ main.jsx               # ReactDOM bootstrap
└─ index.css              # Tailwind base import
```

## Key Design Decisions & Trade‑offs
- **SPA with client‑side routing** – fast navigation, no server‑side rendering. Trade‑off: SEO limited to static pre‑rendering (outside scope).
- **TailwindCSS + custom CSS** – rapid styling, low bundle size. Trade‑off: mixing utility classes with hand‑crafted CSS can increase maintenance.
- **Component‑driven UI** – each visual block is a reusable component. Most are functional; `Navbar` remains a legacy class component for state handling (`clicked` toggle). Refactoring to hooks would simplify the codebase.
- **Static data model** – destinations and trip cards are hard‑coded and imported as assets. This keeps the app simple to deploy, but limits dynamic content without a backend.
- **No global state management** – local component state only (`Navbar`). Avoids extra dependencies (Redux, Context) but means cross‑component data sharing would require lifting state.
- **ESM module format** – enables tree‑shaking for smaller bundles; requires modern browsers.

## State & Data Management
- **Props** – primary data flow from page routes to child components.
- **Local component state** – `Navbar` uses a `clicked` boolean to toggle the mobile menu.
- **Static imports** – images are imported at build time, yielding URLs bundled by Vite.
- **No external APIs** – all content is part of the source tree; no runtime data fetching.

## Build & Deployment Pipeline
1. `npm install` – install dependencies.
2. `npm run dev` – start Vite dev server (hot‑module reloading).
3. `npm run build` – generate production‑ready assets in `dist/`.
4. `npm run preview` – serve the `dist/` folder locally for verification.
5. Deploy the `dist/` folder to any static host (GitHub Pages, Netlify, Vercel, etc.).

## Future Extensibility
- **Dynamic content** – Introduce a backend (REST/GraphQL) and replace static imports with fetch calls.
- **State management** – Add React Context or Redux if shared state becomes needed.
- **SSR / SSG** – Use Vite’s SSR capabilities or frameworks like Remix / Next.js for SEO.
- **Component library** – Migrate custom CSS to a design‑system (e.g., Shadcn UI) for consistency.

