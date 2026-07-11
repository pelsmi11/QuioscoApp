# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

QuioscoApp — a self-order kiosk for a food menu. Browse categories, add/customize products into a running order (pedido), then place it and print a receipt (boleta). All UI copy and identifiers are in Spanish; match that convention when adding code.

## Commands

```bash
npm run dev            # dev server at http://localhost:3000
npm run build          # production build
npm run lint           # eslint . (flat config eslint.config.mjs; next lint was removed in Next 16)
npx prisma migrate dev # apply/create migrations against DATABASE_URL
npx prisma db seed     # seed categorias + productos (runs prisma/seed.ts via ts-node)
npx prisma studio      # inspect the DB
```

`prisma generate` runs automatically on `postinstall`. Requires a `DATABASE_URL` (PostgreSQL) in `.env`. There is no test suite.

## Architecture

Next.js 16 **Pages Router** (not App Router) + React 19 + Prisma 6/PostgreSQL + Tailwind v4. Data fetching uses native `fetch` (no axios). The product modal uses a native `<dialog>` wrapper (`components/Modal.jsx`), not react-modal. Design tokens (fonts Fraunces/Outfit via `next/font`) live in `styles/globals.css` `@theme`; the palette is Tailwind's built-in orange/amber/stone (warm food-kiosk look, light-only).

**Single global context** — `context/QuioscoProvider.jsx` holds essentially all app state (categorias, current order `pedido`, modal, customer `nombre`, generated order). `total` is **derived in render** from `pedido` (not stored in state). It is mounted once in `pages/_app.js` and consumed everywhere via the `useQuiosco()` hook (`hooks/useQuiosco.js`). There is no other state layer; when adding a feature, extend this provider rather than introducing new stores.

Key provider behavior to know before editing:
- `total` is recomputed by a `useEffect` on every `pedido` change — don't set it manually.
- `handleAgregarPedido` upserts by product `id` (dedupes into the existing line, updating cantidad), fires a toast, closes the modal, and routes to `/resumen`.
- `colocarOrden` POSTs the order, resets state via `resetPedido`, then routes to `/boleta` after a 3s delay.

**Order flow (pages):** `/` (menu, `index.js`) → `/resumen` (review order) → `/total` (enter name + place order) → `/boleta` (printable receipt). Progress is shown by `components/Pasos.js`. Two layouts: `layout/Layout.js` (kiosk chrome: Sidebar, product Modal, Spinner, toasts) and `layout/LayoutBoleta.js` (receipt view).

**Data / API** (`pages/api/`, each instantiates its own `PrismaClient`):
- `categorias.js` — returns all categorias with `productos` included; this is the primary (and only) data source the menu drives off of (`categoriaActual.productos`).
- `ordenes.js` — `POST` creates an `Orden`; the whole order is stored in the `pedido` **Json** column.

**Prisma models** (`prisma/schema.prisma`): `Categoria` (has `icono`, many `Producto`), `Producto` (`precio` Float, `imagen`, `categoriaId`), `Orden` (`fecha` stored as **String**, `pedido` as **Json**). Seed data lives in `prisma/data/categorias.ts` and `prisma/data/productos.ts`.

**Helpers** — `helpers/index.js`: `formatearDinero` (USD) and `formatearFecha` (es-ES). Reuse these for all money/date rendering.
