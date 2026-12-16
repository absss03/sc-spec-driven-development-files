# Application Foundation — Implementation Plan

Status: Implemented and validated on 2026-12-16; all five steps complete. See validation.md for results and evidence.

## Goal

Implement phase 1 of the [roadmap](../roadmap.md) according to [requirements.md](requirements.md), the [mission](../mission.md), and the [technical stack](../tech-stack.md). Produce the welcome page, reproducible local setup, and evidence described in [validation.md](validation.md).

## 1. Verify compatibility

- Inspect the existing package, TypeScript configuration, and starter source before replacing the console-only entry point.
- Consult current official documentation through Context7 before implementation. Resolve each library ID before fetching its documentation. Cover Next.js App Router setup and TypeScript compatibility, then Playwright browser-test setup and reduced-motion emulation. Follow the repository's Context7 command limits and permission requirements.
- Select a compatible Node.js LTS release and exact versions of Next.js, React, React DOM, TypeScript, required type packages, Vitest, and Playwright. Record selected versions, documentation references, and compatibility findings in the table below before changing application code.

| Decision | Selected version / reference | Status |
| --- | --- | --- |
| Node.js LTS and npm prerequisites | Node.js 24.24.0 (Krypton LTS), npm 11.21.3 | Verified against nodejs.org release index |
| Next.js, React, and React DOM | Next.js 16.4.5; React and React DOM 19.3.1 | npm metadata: Node >=20.9; React ^19 supported |
| TypeScript and required type packages | TypeScript 5.9.3; @types/node 24.19.5; @types/react 19.3.4; @types/react-dom 19.3.0 | Exact versions verified in npm |
| Playwright and Chromium setup | @playwright/test 1.65.2; `npx playwright install chromium` | Node >=20; production webServer and viewport projects |
| Vitest validation | Vitest 5.1.2; `npm test` runs `vitest run` | Node 24; Node test environment; synchronous React server rendering; separate discovery from Playwright |
| Official documentation references | Context7 `/vercel/next.js/v16.4.5` and `/microsoft/playwright/v1.65.2` | Resolved library IDs before fetching docs |

References: [Next.js installation](https://github.com/vercel/next.js/blob/v16.4.5/docs/01-app/01-getting-started/01-installation.mdx), [CSS Modules](https://github.com/vercel/next.js/blob/v16.4.5/docs/01-app/01-getting-started/11-css.mdx), [Playwright webServer](https://github.com/microsoft/playwright/blob/v1.65.2/docs/src/test-webserver-js.md), [emulation](https://github.com/microsoft/playwright/blob/v1.65.2/docs/src/emulation.md), [Node releases](https://nodejs.org/dist/index.json). Context7's migration excerpt mentions an older Node minimum (18.17); the selected package's actual engine requirement (>=20.9) takes precedence. Node 24 satisfies both framework and test runner requirements.

## 2. Prepare the foundation

- Use the existing project root and `src/app` for App Router pages and the root layout; replace the obsolete console entry point.
- Keep TypeScript strict mode and adapt its configuration to the verified framework requirements.
- Pin direct dependencies to exact versions and create the versioned npm lockfile. Ignore framework output, test reports, and generated artifacts.
- Provide `dev`, `test`, `typecheck`, `build`, `start`, and `test:e2e` npm scripts. `test` must run Vitest once and exit, reporting failures and empty suites. Typecheck must check application code, tests, and runner configurations without emitting application files. Browser tests must run against a production build, starting the production server automatically.

## 3. Build the welcome page

- Render `/` as a Server Component without application state, data access, or client-side JavaScript for decoration.
- Add English document metadata and language, one main heading, introductory text, the three static capability cards, and the footer using the exact content in requirements.md.
- Use CSS Modules for page presentation and minimal global styles for the base palette, box sizing, and typography. Use system fonts, a dark background, neon accents, and CSS-only decorative shapes and glows.
- Stack the cards at mobile widths and arrange them across the desktop layout. Keep decorations from creating horizontal overflow and hide them from assistive technology.
- Add subtle entrance and glow animations through CSS. Disable both under `prefers-reduced-motion: reduce`; content must remain visible without animation.

## 4. Add verification and documentation

- Use Playwright with Chromium only. Run the same welcome-page checks at desktop 1440 × 900 and mobile 390 × 844 viewports. Mobile coverage means viewport layout, not a real-device claim.
- Assert the title, language, heading, introduction, three card titles and “Coming soon” labels, footer, absence of interactive future-feature controls, and absence of horizontal overflow. Verify all required content remains visible and the animated elements have no active CSS animations with reduced motion enabled.
- Use Vitest in Node to render the synchronous welcome page and root layout with React DOM's `renderToStaticMarkup`. Assert required content, exactly three static capability previews, English language, and clinic metadata without snapshots. Keep `*.test.ts` under `src/` or `tests/` for Vitest and `tests/**/*.spec.ts` for Playwright. Inspect actual presentation, contrast, and animation manually. Future async Server Components remain covered by browser tests.
- Follow the bundled Next.js Vitest guide and current React server-rendering documentation. Context7 references for this update: `/vitest-dev/vitest` and `/reactjs/react.dev`; [Vitest configuration](https://vitest.dev/config/) and [React static rendering](https://react.dev/reference/react-dom/server/renderToStaticMarkup).
- Update the README with the verified runtime versions, installation using `npm ci`, Chromium setup, all npm commands, the local URL, and a short welcome-page demonstration.

## 5. Validate and close the phase

- Execute the checks in validation.md, review desktop and mobile presentation, and record dates, environment, commands, outcomes, and evidence.
- Resolve failures before marking the phase complete. Do not treat specifications or planned commands as proof of working software.
- Limit implementation to Application Foundation; retain later roadmap phases as future work.

## Original specification-only change (historical)

The original change created only the three feature documents. The user's subsequent implementation request authorizes application code, dependency installation, and validation. Keep the existing branch and base specs; no commit is required.
