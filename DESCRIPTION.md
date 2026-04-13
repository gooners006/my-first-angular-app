# Architecture & Decision Log

## 1. Implementation Decisions

**Folder structure** — `core/` for models and services, `features/` for self-contained pages, `layout/` for the shell (header, sidebar), `shared/` for utilities and SCSS tokens. New features drop into `features/` without touching anything else.

**Signals for state** — `signal()` for mutable state, `toSignal()` to wrap HTTP observables, `computed()` for derived values (`filteredVoyages`, `averageDays`, `colorClass`). Combined with `OnPush` on every component, re-renders only happen when something actually changes.

**Lazy loading everywhere** — Every feature route uses `loadChildren()` or `loadComponent()`. The initial bundle is just the shell; feature code loads on demand. Exception could be made for Dashboard/Login/Authen pages because they're the initial view, could also help with SEO. 

**Router state to skip API calls** — `PortCardComponent` stashes the port object in router state when navigating. `PortDetailComponent` picks it up on init and skips the API call entirely. Falls back to a fetch on direct URL access or refresh.

**API normalization in services** — The mock API returns `emissionsRating` in some records and `Emissions rating` in others. Services fix that before the data reaches any component. Components only ever see the clean model.

**Custom date utils** — `new Date(string)` is unreliable cross-browser, especially with `dd/MM/yyyy`. Two small pure functions (`parseDDMMYYYY`, `daysBetween`) handle it cleanly and are easy to test in isolation.

**`@defer` with minimum delay** — The stats section uses `@defer minimum 500ms` to avoid a skeleton that flashes in and out too fast to register.

**Accessibility** — `aria-label` on all buttons and links, `aria-hidden` on decorative SVGs, `scope="col"` on table headers, `aria-live="polite"` on loading states, and a `focus-visible` mixin for consistent keyboard focus rings (WCAG AA).

---

## 2. Running Locally

**Requirements:** Node 18+, npm 11+

```bash
# Install dependencies
npm install

# Start dev server → http://localhost:4200
npm start

# Run tests (Vitest, watch mode)
npm test

# Production build → dist/
npm run build
```
