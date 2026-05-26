# LMS Practice

A practice project for senior-level React architecture, focused on:
- Module boundaries with public-API discipline
- Design system composition (cva variants, compound, asChild, polymorphic)

## Stack
Vite + React 19 + TypeScript + React Router v7 + Tailwind 4 + Radix UI + React Query + Zustand + MSW

## Scripts
- `pnpm dev` — dev server
- `pnpm build` — production build
- `pnpm typecheck` — TS check
- `pnpm lint` — ESLint
- `pnpm test` — Vitest unit/component/integration
- `pnpm test:e2e` — Playwright E2E
- `pnpm test:watch` — Vitest watch mode

## Architecture
See `../../excalibase/docs/superpowers/specs/2026-05-26-lms-practice-design.md` for full spec.

### Module boundary rules
1. `modules/X` imports from `modules/Y` only via `@/modules/Y` barrel — never deep.
2. `modules/X` never imports from `@/app/*`.
3. `shared/*` never imports from `modules/*` or `app/*` (acyclic).

Enforced by ESLint (`no-restricted-imports`) + architecture tests (`tests/architecture/boundaries.test.ts`).

### Folder layout
- `src/app/` — providers, layouts, router root
- `src/modules/{auth,catalog,course,notes,profile}/` — business features (each with public-API `index.ts`)
- `src/shared/` — design system, lib, api, store, types, config
- `src/mocks/` — MSW handlers, seed, persistence
- `tests/` — architecture + E2E

## Foundation progress

Plan 1 (Foundation) complete:
- [x] Project scaffold (Vite, TS strict, path aliases, ESLint with boundary rules)
- [x] Tooling (Vitest 3 + jsdom, Playwright, MSW)
- [x] Design system: theme (CSS vars + ThemeProvider), layouts (Stack/Grid/Container), 12 components, 6 primitives, 1 widget
- [x] Shared infra: types (User, Pagination, Brand), lib (cn, date, format, validators), API client + query client, Zustand session/UI stores
- [x] Mock backend: MSW + db persistence + factory (empty handler list — modules append)
- [x] App shell: providers, AppLayout/AuthLayout/LessonPlayerLayout, RootErrorBoundary, UI showcase at `/__ui`
- [x] Architecture boundary tests

39 tests across 10 files. Visit `/__ui` in dev to see all design system components.

Next: Plan 2 (Auth module).

## Notable foundation decisions

- **Vitest upgraded to v3**: vitest@2 ships vite@5 types which conflict with vite@6 plugins (`PluginOption` mismatch). v3 resolves cleanly.
- **localStorage polyfill in tests**: Node 25's experimental `localStorage` stub lacks Web Storage methods (`setItem` etc). `vitest.setup.ts` overrides with an in-memory `Storage` implementation.
- **`vite-env.d.ts`** added at scaffold to make `import './index.css'` typecheck under strict mode.
