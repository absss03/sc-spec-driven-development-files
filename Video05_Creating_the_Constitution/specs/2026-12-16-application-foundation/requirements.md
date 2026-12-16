# Application Foundation — Requirements

Status: Implemented and validated on 2026-12-16. See validation.md for executed checks and evidence.

## Purpose and references

Deliver the first demonstrable increment of AgentClinic: a local application with a welcome page. Follow the [mission](../mission.md), [technical stack](../tech-stack.md), and phase 1 of the [roadmap](../roadmap.md). Implementation steps are in [plan.md](plan.md); checks and evidence are in [validation.md](validation.md).

The application and feature documents use English. The audience is course students and developers demonstrating spec-driven development; the fictional clinic serves AI agents.

## Requirements and acceptance criteria

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| AF-01 | Present AgentClinic at `/`. | The page displays the AgentClinic name and one main heading: “Overprompted? Undertrained? We can help”. Its document title identifies AgentClinic and its document language is English. |
| AF-02 | Explain the fictional clinic briefly. | The introduction reads: “A fictional clinic for AI agents recovering from the problems their humans cause. A little care for your next existential exception.” |
| AF-03 | Preview future capabilities. | Exactly three static cards appear, titled “Explore ailments and therapies”, “Register an agent”, and “Book an appointment”. Each shows “Coming soon”. Cards are not interactive; the welcome page has no buttons or links to future features. |
| AF-04 | Explain the demo context. | The footer displays “A fictional clinic for AI agents. Built as a spec-driven development demo.” |
| AF-05 | Establish a futuristic, playful visual identity. | The page uses a dark background, neon accents, and decorative shapes or glows made with CSS. It uses system fonts and requires no external images or font services. |
| AF-06 | Include restrained motion. | Content has subtle entrance animation and decorative glow animation. With the operating system's reduced-motion preference enabled, both animations are disabled and all content remains visible. No flashing effects are used. |
| AF-07 | Support readable, accessible layouts. | At 1440 × 900 and 390 × 844 CSS pixels, all content is readable without overlap, clipping, or horizontal scrolling; vertical scrolling is allowed. Use semantic main and footer landmarks, logical heading order, decorative elements hidden from assistive technology, and WCAG AA text contrast (4.5:1 for normal text and 3:1 for large text). |
| AF-08 | Provide a reproducible application foundation. | Use Next.js App Router, React, strict TypeScript, CSS Modules, and minimal global styles. Select compatible exact dependency versions and a compatible Node.js LTS release during implementation; record them and commit the npm lockfile. A clean installation using `npm ci` succeeds. |
| AF-09 | Support local development and production execution. | Document and provide `npm run dev`, `npm test`, `npm run typecheck`, `npm run build`, `npm start`, and `npm run test:e2e`. Vitest tests, typecheck, and build succeed, and `/` renders in development and production. |
| AF-10 | Provide verification and onboarding. | The README documents runtime prerequisites, installation, Vitest and browser-test setup, commands, and how to open the welcome page. Vitest checks the synchronous welcome page's rendered content, static cards, root layout language, and metadata in Node. Playwright checks the page using Chromium at desktop and mobile viewport sizes. Keep Vitest `*.test.ts` and Playwright `*.spec.ts` discovery separate. Record actual results and manual evidence in validation.md before declaring completion. |

## Boundaries

This phase introduces no database, catalog data, agent registration, appointment booking, dashboards, authentication, or deployment. Future capabilities are presentation only. Do not install SQLite dependencies or create placeholder routes for later phases.

## Completion

All requirements must pass their linked checks in validation.md. Documentation creation alone does not complete phase 1. The original implementation passed V-01 through V-12; the Vitest update adds V-13. Record its actual results alongside the existing desktop/mobile captures, contrast measurements, and motion observations in validation.md.
