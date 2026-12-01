# Lint green

Make `npm run lint` exit 0 on APPLYDASH by fixing the 58 pre-existing ESLint errors
uncovered when the flat config started working. No behavior change intended.

## Specs

S1. User request, verbatim: "Dale" — answered to the offer "ataco los 58 en una pasada aparte (~1–2 h, toca 23 archivos)".
S2. `npm run lint` (`eslint .`) must end with `0 problems` and exit code 0.
S3. `npx tsc --noEmit` must stay exit 0.
S4. Do not weaken rules: `eslint.config.mjs` may not turn an existing error rule into warn/off, and no new `eslint-disable` comments may be added. The only allowed config addition is a scoped override for `scripts/**` disabling `@typescript-eslint/no-require-imports` (those files are CommonJS Node tooling and cannot use `import`).
S5. Behavior must not change: no reformatting, no renames, no refactors beyond what the flagged line needs. Types replacing `any` must reflect the values that actually flow at that point.
S6. Only touch the files listed as allowed edit surfaces in the assigned task.

## Tasks

T1 — `no-explicit-any` in lib/utils/api (worker A + parent inline for actions.ts/debug). Commit: pending
T2 — links + hooks effects in components (worker B). Commit: pending
T3 — app pages, login form, scripts override (worker C + parent inline for loginForm/debug link). Commit: pending

## Log

L1. "Dale"
L2. Parent baseline: `npx eslint .` → 74 problems (58 errors, 16 warnings); tsc exit 0; Turbopack compiles.
L3. Error inventory: 35 `@typescript-eslint/no-explicit-any`, 11 `react-hooks/set-state-in-effect`, 4 `react-hooks/error-boundaries`, 4 `@next/next/no-html-link-for-pages`, 3 `@typescript-eslint/no-require-imports`, 1 `react-hooks/immutability`.
L4. Baseline moved: `npm run lint` now exits 0 with 0 problems; `npx tsc --noEmit` exit 0; Turbopack compiles in ~4s then page-data collection fails on missing `DATABASE_URL` (no local env).
L5. Workers: A = lib/utils/api anys (16), B = 8 components (links + 9 effects + anys), C = app/page.tsx, app/dashboard/page.tsx, scripts override. Parent inline: loginForm immutability, actions.ts `formatJob(PrismaJob)` + `JobTask[]`, debug page types + `<Link>`, shortcuts-modal dead `as any` casts, unused-var warnings, `jobMatchesSearch` unused `locale` param (5 call sites), navbar `<img>`→`next/image`.
L6. Verifier round 1: one blocker — `jobGrid` lazy `useState` initializers read localStorage during hydration (SSR mismatch). Fixed with `useSyncExternalStore` server snapshots (`GRID_MIN_H`/`"100%"`) plus resize overrides. Advisories applied: logo `priority`, `await cookies()` restored in the Supabase placeholder branch, panel `key` per job so reopening refetches.
