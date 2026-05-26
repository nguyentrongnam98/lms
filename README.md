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
