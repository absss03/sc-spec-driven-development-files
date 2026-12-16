# Application Foundation — Validation

Status: Complete. V-01 through V-13 passed on 2026-12-16. The Vitest follow-up results are recorded below; original validation evidence is retained.

This records executed checks against [requirements.md](requirements.md) and [plan.md](plan.md). Visual review was performed by the coding agent using actual Chromium screenshots and browser inspection; it is not a claim of a separate human usability audit.

## Environment

| Field | Value |
| --- | --- |
| Validation date | 2026-12-16 |
| Validator | Codex coding agent |
| Branch and commit / working-tree state | `feat/application-foundation`, based on `37a3a2d`; implementation in working tree, no commit created |
| Operating system | Windows x64, Windows NT 10.0.26200 |
| Node.js and npm versions | 24.24.0 LTS / 11.21.3 |
| Next.js, React, TypeScript, Playwright | 16.4.5 / 19.3.1 / 5.9.3 / 1.65.2 |
| Vitest (testing update) | 5.1.2; Node test environment |
| Chromium version | Chrome for Testing 159.0.8154.6, Playwright revision 1255 |
| Local URL | `http://localhost:3000` (automated inspection: `http://127.0.0.1:3000`) |

The host initially lacked Node.js on PATH. An official Node.js archive was unpacked into ignored `.tools/`, and its directory was prepended to the command-session PATH. Commands used bundled `npm.cmd` 11.21.3 because a pre-existing roaming PowerShell npm wrapper resolved to npm 12. This is an environment detail; ordinary onboarding uses the documented Node.js installation.

## Check matrix

| Check | Requirements | Status | Actual outcome / evidence |
| --- | --- | --- | --- |
| V-01 Clean installation | AF-08, AF-10 | Pass | `npm ci` removed and recreated node_modules using the new lockfile in the implemented working tree; 30 packages installed, 31 audited, exit 0, zero vulnerabilities reported. Direct versions are exact. No separate committed checkout was created. |
| V-02 Type checking | AF-08, AF-09 | Pass | `npm run typecheck` generated route types and ran `tsc --noEmit`, exit 0. `strict: true` and `noEmit: true`; no application JS emitted. |
| V-03 Production build | AF-09 | Pass | `npm run build`, exit 0; Next.js 16.4.5 compiled with Turbopack and prerendered `/` as static content. |
| V-04 Development smoke check | AF-01–AF-04, AF-09 | Pass | Development server opened in Chromium: HTTP 200; exact heading, introduction, three cards and footer rendered. Browser semantic inspection matched production. Server stopped after inspection. |
| V-05 Production smoke check | AF-01–AF-04, AF-09 | Pass | Production server opened in Chromium: HTTP 200 and required welcome content present; independently covered by the test suite. Server stopped after inspection. |
| V-06 Automated desktop welcome | AF-01–AF-04, AF-07, AF-10 | Pass | Chromium 1440 × 900: required title, language, heading, introduction, three card headings and badges, footer, static controls, content visibility and scroll reachability passed. |
| V-07 Automated mobile welcome | AF-01–AF-04, AF-07, AF-10 | Pass | Same checks passed at 390 × 844. Content below the fold was scrolled into the viewport. |
| V-08 Automated overflow check | AF-07, AF-10 | Pass | Document scrollWidth <= clientWidth in both viewport projects, in normal and reduced motion. |
| V-09 Automated reduced motion | AF-06, AF-10 | Pass | Both viewports: zero document animations with reduced motion, required content visible and reachable, no hidden headings, paragraphs or cards. |
| V-10 Manual visual review | AF-05–AF-07 | Pass | Inspected [desktop](evidence/desktop.png) and [mobile](evidence/mobile.png) screenshots. Dark background, mint and lavender accents, CSS robot/orbits/glow, readable text, no overlap or clipping. Three columns on desktop; cards stack on mobile. |
| V-11 Manual accessibility and motion | AF-06, AF-07 | Pass | Reviewed source and Chromium accessibility tree: main/footer landmarks; one h1, then h2 and h3 headings; all artwork hidden with aria-hidden. Text contrast measurements and motion samples recorded below. |
| V-12 README walkthrough | AF-08–AF-10 | Pass | Followed installation, Chromium setup, typecheck, build, development, production and browser-test workflow with the documented runtime. Browser suite automatically started and stopped the production server. Windows sandbox needed process-creation permission; no application setup step was missing. |
| V-13 Vitest validation | AF-01–AF-04, AF-08–AF-10 | Pass | `npm test`, exit 0; one file, three tests. Rendered synchronous welcome content, exactly three static capability cards, absence of interactive controls, root layout language, and clinic metadata. Vitest discovered only `*.test.ts`; Playwright separately discovered and passed four browser checks. |

## Automated run

| Command / action | Actual outcome |
| --- | --- |
| `npm ci` | Exit 0; clean dependency reinstall from lockfile; 30 packages added; zero vulnerabilities reported |
| `npx playwright install chromium` | Chromium 159.0.8154.6, headless shell, FFmpeg and Windows dependency inspection tool downloaded successfully. Executed installed Playwright CLI directly during initial package extraction. |
| `npm run typecheck` | Exit 0 |
| `npm run build` | Exit 0; static `/` generated |
| `npm run test:e2e` | Exit 0; **4 passed (16.7s)**, two tests per viewport |
| Development and production walkthrough | Both HTTP 200; required content confirmed in Chromium; servers stopped |
| `git diff --check` | Exit 0; only repository LF/CRLF notices |

## Vitest testing update — 2026-12-16

The testing decision in tech-stack.md now applies to the foundation. Updated requirements, plan, roadmap, README, and runner discovery accordingly. Added `tests/welcome.test.ts`; no application behavior changed. Type checking includes `vitest.config.mts` and both test suites. The existing browser checks remain responsible for CSS layout, motion, and browser behavior; the Node rendering tests do not establish visual or accessibility conformance.

| Command / action | Actual outcome |
| --- | --- |
| `npm test` | Exit 0; **3 passed**, one Vitest file; no server or browser required |
| `npm run typecheck` | Exit 0; includes tests and runner configurations |
| `npm run build` | Exit 0; static `/` generated |
| `npm run test:e2e` | Blocked before tests because port 3000 was already occupied; existing server left running |
| `npm run test:e2e -- --config tmp/playwright.validation.config.ts` | Same suite using a temporary ignored configuration with port 3100; **4 passed**, desktop and mobile, without collecting Vitest tests |

The temporary browser configuration changes only the test directory's relative path and server URL/port; production browser settings and assertions are unchanged. Windows initially blocked Vitest's subprocess with `spawn EPERM`; the rerun with process permission passed. The original installation counts above predate Vitest and are historical, not a claim of a new clean-install run for this update.

## Visual, accessibility and motion evidence

- Desktop capture: [1440 px wide, full page](evidence/desktop.png), from a 1440 × 900 viewport. Page height is 997 px; vertical scrolling is expected and allowed.
- Mobile capture: [390 px wide, full page](evidence/mobile.png), from a 390 × 844 viewport. Vertical scrolling exposes all cards and footer.
- No external image or font requests are required. The face, antenna, orbital lines and glows are CSS; system fonts supply text.
- Inspected main accessibility tree: named welcome region → h1, introduction and note; named preview region → h2 and three articles each containing h3, description and badge. Decorative robot, symbols and status artwork are absent from this tree.

Measured relative luminance ratios using the actual CSS sRGB values and the WCAG contrast formula:

| Text sample | Foreground / background | Ratio |
| --- | --- | --- |
| Main heading and brand | `#f1f6fb` / `#080e19` | 17.77:1 |
| Introduction, footer and secondary labels | `#b5c2d2` / `#080e19` | 10.68:1 |
| Card descriptions and numbers | `#b5c2d2` / `#101b2b` | 9.57:1 |
| Coming soon badge | `#a5f3d5` / `#18332f` | 10.55:1 |
| Lavender card symbol (decorative) | `#c4b5fd` / `#20293e` | 7.85:1 |
| Recovery label (decorative) | `#a5f3d5` / `#102422` | 12.63:1 |
| Brand plus (decorative) | `#080e19` / `#a5f3d5` | 15.07:1 |

The remaining white card headings and mint hero/eyebrow text use brighter foregrounds on the same dark backgrounds and exceed 4.5:1. All meaningful text exceeds the normal-text threshold, including large headings.

Normal-motion inspection confirmed two 800 ms entrance animations finish at opacity 1 with only 10 px of travel. Production glow samples 733 ms apart changed opacity from 0.37244 to 0.411607; its six-second alternate cycle is restrained, with no flashing. Development samples changed from 0.387001 to 0.432774. Enabling reduced motion immediately removed every animation in both servers; content remained visible. The automated suite confirms this at both viewports.

## Findings and reruns

- Initial Playwright execution inside the Windows sandbox failed with `spawn EPERM`. Reran with approved process permissions.
- The first browser run found a test-selector mistake: the brand's text content includes a decorative plus. Scoped the AgentClinic assertion to the banner instead of requiring an exact text node without the plus. The next full run passed all four tests; no application-content change was needed.
- `next dev` generated the standard Next.js `AGENTS.md` guidance. It is retained with the foundation; the bundled installation and CSS documentation were also inspected.
- No unresolved application failures. Coverage is Chromium viewport testing and agent visual inspection on Windows; other browsers, physical devices and a separate human accessibility audit were not performed.

## Completion gate

All checks V-01 through V-13 passed and cover AF-01 through AF-10, including the Vitest testing update. Phase 1 is complete. Database, catalog, registration, appointments, dashboards, authentication and deployment remain outside this increment.
