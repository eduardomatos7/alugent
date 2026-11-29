# Alugent

Pitch demo (MVP) of **Alugent**, assisted rental management for landlords who self-manage
3 to 10 properties. It is a navigable, interactive front-end prototype built from the Figma
design. There is no backend: all data lives in the browser and starts from a fictional
portfolio, so the demo always tells the same story.

> UI text and URLs are in Portuguese (the product's language). Code, folders and identifiers are in English.

## Stack

- **React 19 + TypeScript**, bundled with **Vite**
- **Tailwind CSS v4**: brand tokens live in `src/index.css` (`@theme`)
- **React Router**: Portuguese URLs (`/imoveis`, `/cobrancas`…) defined in `src/app/routes.ts`
- **Zustand** with `persist`: demo data kept in `localStorage`
- **Recharts** for charts, **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/
npm run lint
npm run format   # Prettier
```

## Project structure

```
src/
  app/
    routes.ts          # URL paths (Portuguese)
    layout/            # AppLayout, Sidebar, Topbar, MobileTabBar
  components/ui/       # Reusable UI: Button, Card, StatCard, StatusBadge…
  data/
    types.ts           # Domain model (Property, Lease, Charge, Incident…)
    seed.ts            # Fictional portfolio used in the pitch
    store.ts           # Zustand store + actions (the only way to change data)
    selectors.ts       # Pure functions that derive what pages show
  features/            # One folder per product area (dashboard, charges…)
  lib/                 # Date/format helpers and the demo clock
```

### Demo clock

The demo runs on a fixed date (`src/lib/demoClock.ts`, currently **2026-11-28**) so that
Ana's rent is always overdue, the December adjustment is always upcoming, and so on.

### Resetting the demo

Use **"Reiniciar demonstração"** at the bottom of the sidebar to restore the initial data.

### Moving to a real backend later

Pages read data through `data/selectors.ts` and change it only through the actions in
`data/store.ts`. Replacing the store with API calls (e.g. Supabase) should not require
changes to the pages.

## Status

| Area                                                   | Figma screens     | Status      |
| ------------------------------------------------------ | ----------------- | ----------- |
| Dashboard (Visão geral)                                | 01, 28            | Done        |
| Properties list and details                            | 02, 03, 33        | Done        |
| New lease wizard                                       | 18–22             | Done        |
| Rent adjustments and deadlines                         | 14                | Done        |
| Tenants                                                | 04                | Done        |
| Contracts and documents                                | 05, 35            | Done        |
| Finance, charges, Pix, reminders, payment registration | 06–13, 29–32      | Done        |
| Expense registration                                   | 23, 27            | Done        |
| Incidents with photos and follow-up                    | 15–17, 25, 26, 34 | Done        |
| Settings                                               | 24                | Placeholder |

## Deploy

Works on Vercel or Netlify as a static site. `vercel.json` rewrites every path to
`index.html` so deep links such as `/cobrancas` work after a refresh.
