# AgentClinic

A fictional clinic for AI agents recovering from the problems their humans cause. Built as a spec-driven development demo.

## Prerequisites

- Node.js **24.24.0 LTS** (also recorded in `.nvmrc`) and npm **11.21.3**, bundled with that release. Install from [nodejs.org](https://nodejs.org/en/download); confirm `node --version` and `npm --version` in your terminal.
- A modern browser. Automated checks use Playwright's Chromium. No database, credentials, external fonts, or image services are needed.

Run commands from this directory, containing `package.json`. Direct dependencies are pinned: Next.js 16.4.5, React / React DOM 19.3.1, TypeScript 5.9.3, Vitest 5.1.2, Playwright 1.65.2. `package-lock.json` fixes the full dependency tree.

## Install and run

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with Ctrl+C before starting another server on port 3000.

## Verify and run production

Install Chromium once after installing packages:

```sh
npx playwright install chromium
```

On Linux, if system libraries are missing, use `npx playwright install --with-deps chromium` instead.

```sh
npm test
npm run typecheck
npm run build
npm run test:e2e
```

`npm test` runs Vitest once and exits, failing when tests fail or no tests are found. It runs `*.test.ts` files under `src/` and `tests/` in Node without starting a server or requiring Chromium. The foundation tests render the synchronous welcome page and root layout to check required content, static capability cards, document language, and metadata. Add business-rule and SQLite integration tests here as those features are implemented.

Type checking generates Next.js route types and checks strict TypeScript without emitting application JavaScript, including both test suites and their configuration. The browser suite runs only `tests/**/*.spec.ts`, uses the existing production build, and automatically starts and stops its own server at `http://127.0.0.1:3000`; keep that port free. It tests Chromium at 1440 x 900 and 390 x 844 CSS pixels, including reduced motion and horizontal overflow. Mobile testing covers a viewport, not a physical device. Failure traces and layout captures go into ignored `test-results/`.

To inspect the production application manually after building:

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000). Stop with Ctrl+C.

## Welcome-page demonstration

Read the introduction and the three upcoming care capabilities. Resize to a narrow viewport and scroll to see the stacked cards and footer. Enable your operating system's reduced-motion setting (or browser emulation): entrance and glow animations stop, with all content still readable. The cards are static previews of future work.

## Project and scope

`src/app/page.tsx` is a Server Component, `layout.tsx` provides English metadata, and `page.module.css` owns presentation. Global styles establish the base palette, typography, and box sizing. Decorations use CSS and are hidden from assistive technology.

This increment implements phase 1 only. Database setup, ailments, registration, appointments, and dashboards remain future phases. See the [mission](specs/mission.md), [roadmap](specs/roadmap.md), and [foundation validation](specs/2026-12-16-application-foundation/validation.md) for scope and recorded evidence.
