# RightShip Portal — Implementation Decisions

## Technology

**Angular 21** with standalone components, signals, OnPush change detection, and strict TypeScript. **SCSS** for centralised design tokens and responsive mixins.

## Key Decisions

- **Structure** — `core/` (models, services), `layout/` (header, sidebar), `features/` (ports), `shared/` (styles, utils). Single responsibility per layer.
- **Lazy loading** — All feature routes are code-split into separate chunks.
- **Router state** — Port data is passed from list → detail via `router.navigate({ state })`, avoiding a redundant API call. Falls back to a single-port fetch on direct URL access.
- **Signals** — `toSignal()` bridges HTTP observables; `computed()` derives filtered voyages and average days at port reactively.
- **Data normalisation** — Service layer handles API inconsistencies: normalises Sitra's misnamed key, trims whitespace, coerces `port.id` (string) vs `voyage.portId` (number).
- **Date parsing** — Manual `dd/MM/yyyy` parser avoids cross-browser `Date.parse()` inconsistencies.
- **Responsive** — CSS Grid shell on desktop, flexbox with slide-in sidebar overlay on mobile.
- **Accessibility** — ARIA labels, focus-visible outlines, semantic HTML, `aria-live` loading states.

## Run Locally

```bash
npm install
npm start        # http://localhost:4200
npm run build    # Production → dist/
npm test         # Vitest
```

Requires Node.js 18+ and npm 9+.
