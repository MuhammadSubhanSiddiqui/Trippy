# Trippy

🚀 **A React + Vite single‑page app showcasing travel destinations**

[![Vite Build Status](https://img.shields.io/badge/Vite-4.0.0-brightgreen.svg)](https://vitejs.dev/)
[![React Version](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## Overview

**Trippy** is a lightweight, client‑side SPA built with **React 19**, **Vite**, and **TailwindCSS**. It demonstrates a simple travel‑booking‑style UI with:

- A responsive navigation bar with a mobile‑menu toggle.
- Hero sections for each page (Home, About, Service, Contact).
- Static destination cards (`Destination`) and recent‑trip cards (`Trip`).
- Basic contact form UI (no backend integration).
- Fully client‑side routing powered by **React Router v7**.

The project is intentionally static – all data (images, text) is bundled at build time – making it ideal for deployment on any static‑hosting platform (GitHub Pages, Netlify, Vercel, etc.).

---

## Live Demo

> *Add a screenshot or badge linking to your deployed site here.*

```text
https://your-username.github.io/trippy
```

---

## Prerequisites

| Tool | Minimum version |
|------|-----------------|
| Node.js | 18.x (LTS) |
| npm | 9.x |
| git | any |

---

## Quick‑Start

```bash
# Clone the repo
git clone https://github.com/your-username/trippy.git
cd trippy

# Install dependencies
npm install

# Development server (hot‑module replacement)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Open <http://localhost:5173> (or the URL shown in the terminal) to view the app.

---

## Project Structure

```
src/
├─ assets/                # static images
├─ components/            # UI primitives (Navbar, Hero, Destination, Trip, Footer, ...)
├─ routes/                # page components wired to React Router
├─ App.jsx                # top‑level router container
├─ main.jsx               # ReactDOM bootstrap
└─ index.css              # Tailwind base import
```

See **ARCHITECTURE.md** for a deeper dive into design decisions, data flow, and future extensibility.

---

## Environment Variables

The app does not require runtime environment variables. All configuration is compile‑time (via `package.json` and Vite). If you add API integration later, you can expose variables through a `.env` file and Vite’s `import.meta.env`.

---

## Usage Examples

### Navigation
```jsx
import { Link } from 'react-router-dom';

<Link to="/service" className="nav-links">
  <i className="fa-solid fa-briefcase"></i> Service
</Link>
```

### Hero Component
```jsx
<Hero
  cName="hero"
  HeroImg="https://example.com/hero.jpg"
  title="Your Journey, Your Story"
  text="Choose Your Favourite Destination."
  buttonText="Travel Plan"
  url="/"
  btnClass="Show"
/>
```

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-feature`).
3. Install dependencies and run tests (`npm run lint`).
4. Submit a pull request with a clear description of the changes.

All contributions must adhere to the existing code style (ESLint rules) and include relevant documentation updates.

---

## License

This project is licensed under the **MIT License**.

