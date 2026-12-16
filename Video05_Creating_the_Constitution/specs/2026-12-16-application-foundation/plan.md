# Application Foundation — Implementation Plan

Status: Planned; not implemented.

## Goal

Implement phase 1 of the [roadmap](../roadmap.md) according to [requirements.md](requirements.md), the [mission](../mission.md), and the [technical stack](../tech-stack.md). Produce the welcome page, reproducible local setup, and evidence described in [validation.md](validation.md).

## 1. Verify compatibility

- Inspect the existing package, TypeScript configuration, and starter source before replacing the console-only entry point.
- Consult current official documentation through Context7 before implementation. Resolve each library ID before fetching its documentation. Cover Next.js App Router setup and TypeScript compatibility, then Playwright browser-test setup and reduced-motion emulation. Follow the repository's Context7 command limits and permission requirements.
- Select a compatible Node.js LTS release and exact versions of Next.js, React, React DOM, TypeScript, required type packages, and Playwright. Record selected versions, documentation references, and compatibility findings in the table below before changing application code.

| Decision | Selected version / reference | Status |
| --- | --- | --- |
| Node.js LTS and npm prerequisites | Pending verification | Pending |
| Next.js, React, and React DOM | Pending verification | Pending |
| TypeScript and required type packages | Pending verification | Pending |
| Playwright and Chromium setup | Pending verification | Pending |
| Official documentation references | Pending Context7 lookup | Pending |

## 2. Prepare the foundation

- Use the existing project root and `src/app` for App Router pages and the root layout; replace the obsolete console entry point.
- Keep TypeScript strict mode and adapt its configuration to the verified framework requirements.
- Pin direct dependencies to exact versions and create the versioned npm lockfile. Ignore framework output, test reports, and generated artifacts.
- Provide `dev`, `typecheck`, `build`, `start`, and `test:e2e` npm scripts. Typecheck must check types without emitting application files. Browser tests must run against a production build, starting the production server automatically.

## 3. Build the welcome page

- Render `/` as a Server Component without application state, data access, or client-side JavaScript for decoration.
- Add English document metadata and language, one main heading, introductory text, the three static capability cards, and the footer using the exact content in requirements.md.
- Use CSS Modules for page presentation and minimal global styles for the base palette, box sizing, and typography. Use system fonts, a dark background, neon accents, and CSS-only decorative shapes and glows.
- Stack the cards at mobile widths and arrange them across the desktop layout. Keep decorations from creating horizontal overflow and hide them from assistive technology.
- Add subtle entrance and glow animations through CSS. Disable both under `prefers-reduced-motion: reduce`; content must remain visible without animation.

## 4. Add verification and documentation

- Use Playwright with Chromium only. Run the same welcome-page checks at desktop 1440 × 900 and mobile 390 × 844 viewports. Mobile coverage means viewport layout, not a real-device claim.
- Assert the title, language, heading, introduction, three card titles and “Coming soon” labels, footer, absence of interactive future-feature controls, and absence of horizontal overflow. Verify all required content remains visible and the animated elements have no active CSS animations with reduced motion enabled.
- Avoid snapshot tests and an additional unit-test framework for this static page. Inspect actual presentation, contrast, and animation manually.
- Update the README with the verified runtime versions, installation using `npm ci`, Chromium setup, all npm commands, the local URL, and a short welcome-page demonstration.

## 5. Validate and close the phase

- Execute the checks in validation.md, review desktop and mobile presentation, and record dates, environment, commands, outcomes, and evidence.
- Resolve failures before marking the phase complete. Do not treat specifications or planned commands as proof of working software.
- Limit implementation to Application Foundation; retain later roadmap phases as future work.

## Current documentation change

Create only plan.md, requirements.md, and validation.md in this directory. Keep the existing branch and base specs. Do not install dependencies, change application code, create commits, or mark application validation as executed while authoring these documents.
