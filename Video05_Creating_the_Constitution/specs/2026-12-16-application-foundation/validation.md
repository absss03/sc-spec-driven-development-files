# Application Foundation — Validation

Status: Pending. No application validation has been executed for this feature.

Validate [requirements.md](requirements.md) after following [plan.md](plan.md). This document records intended checks until actual outcomes and evidence are entered.

## Environment

| Field | Value |
| --- | --- |
| Validation date | Pending |
| Validator | Pending |
| Branch and commit / working-tree state | Pending |
| Operating system | Pending |
| Node.js and npm versions | Pending |
| Next.js, React, TypeScript, and Playwright versions | Pending |
| Chromium version | Pending |
| Local URL | Pending |

## Check matrix

All checks start as Pending. Replace the status with Pass or Fail only after execution and attach the actual outcome or evidence.

| Check | Requirements | Procedure and expected result | Status | Evidence / result |
| --- | --- | --- | --- | --- |
| V-01 Clean installation | AF-08, AF-10 | Follow the README from a clean checkout with documented prerequisites. Run `npm ci`; installation succeeds using the versioned lockfile and exact direct dependency versions. | Pending | Pending |
| V-02 Type checking | AF-08, AF-09 | Confirm strict TypeScript is enabled. Run `npm run typecheck`; it exits successfully without emitting application files. | Pending | Pending |
| V-03 Production build | AF-09 | Run `npm run build`; it exits successfully. | Pending | Pending |
| V-04 Development smoke check | AF-01–AF-04, AF-09 | Run `npm run dev`, open `/` at the documented URL, and confirm the required welcome content renders. | Pending | Pending |
| V-05 Production smoke check | AF-01–AF-04, AF-09 | After building, run `npm start` and confirm `/` renders the same required content. Stop the manual server before the automated suite starts its server. | Pending | Pending |
| V-06 Automated desktop welcome | AF-01–AF-04, AF-07, AF-10 | Run Playwright in Chromium at 1440 × 900. Assert the document title and English language, exact heading and introduction, three card titles, three “Coming soon” labels, footer, and no interactive future-feature controls. Required content is visible. | Pending | Pending |
| V-07 Automated mobile welcome | AF-01–AF-04, AF-07, AF-10 | Repeat the content checks in Chromium at 390 × 844. Content below the fold is reachable through normal vertical scrolling. | Pending | Pending |
| V-08 Automated overflow check | AF-07, AF-10 | At both viewports, confirm document scroll width does not exceed its client width. | Pending | Pending |
| V-09 Automated reduced motion | AF-06, AF-10 | At both viewports, emulate reduced motion, load the page, and confirm entrance and glow animations are disabled while all required content remains visible. | Pending | Pending |
| V-10 Manual visual review | AF-05–AF-07 | Review both viewports: dark background, neon accents, CSS decorations, readable text, no clipping or overlap, and useful spacing. Confirm cards stack on mobile. Capture both layouts. | Pending | Pending |
| V-11 Manual accessibility and motion | AF-06, AF-07 | Inspect landmarks, heading order, and decorative accessibility treatment. Check text contrast against 4.5:1 for normal text and 3:1 for large text. Observe subtle entrance and glow effects with normal motion; enable reduced motion and confirm the effects stop without hiding content. | Pending | Pending |
| V-12 README walkthrough | AF-08–AF-10 | Follow the documented prerequisites, install, browser setup, development, typecheck, build, production, and browser-test instructions. Confirm they reproduce the demo without undocumented steps. | Pending | Pending |

## Automated run

After installing dependencies and Chromium using the README instructions, run typecheck and build, then `npm run test:e2e`. The browser suite starts a production server for the existing build and runs the desktop, mobile, overflow, and reduced-motion checks. Only Chromium is required; cross-browser and physical-device testing are outside this phase.

| Command / action | Actual outcome | Evidence |
| --- | --- | --- |
| `npm ci` | Pending | Pending |
| Chromium setup documented in README | Pending | Pending |
| `npm run typecheck` | Pending | Pending |
| `npm run build` | Pending | Pending |
| `npm run test:e2e` | Pending | Pending |
| Development and production walkthrough | Pending | Pending |

## Manual evidence and findings

- Desktop screenshot: Pending.
- Mobile screenshot: Pending.
- Contrast measurements and inspected text samples: Pending.
- Normal-motion and reduced-motion observations: Pending.
- Failures, fixes, and rerun evidence: Pending.
- Remaining limitations: Pending assessment; no validation claims yet.

## Completion gate

Phase 1 is complete only when V-01 through V-12 pass, evidence is recorded, and every requirement AF-01 through AF-10 is covered. Record unresolved failures rather than waiving them silently. Creating this specification does not satisfy the completion gate.
