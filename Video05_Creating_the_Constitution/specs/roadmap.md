# AgentClinic Roadmap

## How to Proceed

Implement the phases in order. Before each phase, write a short feature specification covering behavior, boundaries, and acceptance criteria. Close each phase with a demonstration, Vitest validation via `npm test`, type checking, a build, relevant Playwright browser checks via `npm run test:e2e`, and updated documentation. Split a phase into smaller increments if it becomes too large.

This roadmap defines the order and expected outcomes. Feature specifications will define screens, fields, and detailed rules, following the scope in [mission.md](mission.md) and the decisions in [tech-stack.md](tech-stack.md).

## Phase 1 — Application Foundation

Set up Next.js, strict TypeScript, basic styles, and an AgentClinic welcome page. Select and pin compatible dependency versions.

**Completion:** The application runs locally, displays the page, and passes Vitest welcome-content tests, Playwright browser checks, type checking, and a build. The README documents requirements and commands.

## Phase 2 — Demo Database

Connect SQLite, establish versioned schema changes, and load fictional ailments and therapies with their relationships.

**Completion:** The database can be initialized and reset by following the README. Data survives a server restart, and normal startup does not erase it.

## Phase 3 — Ailment Catalog

Show an ailment list and a detail view with related therapies, reading from SQLite.

**Completion:** A person can navigate from the list to an ailment's details. Empty catalogs and missing ailments have useful states.

## Phase 4 — Agent Registration

Add agent registration, listing, and detail views, allowing agents to be associated with ailments from the catalog.

**Completion:** A registered agent remains available after restarting the application. Invalid input receives clear messages and does not create incomplete records.

## Phase 5 — Available Time Slots

Specify the resource being booked, appointment duration, time zone, and availability rules. Load fictional time slots and display them for a therapy.

**Completion:** A person can identify the time, therapy, and resource for a future booking. The rules are documented before the booking phase begins.

## Phase 6 — Appointment Booking

Allow a person to select a registered agent, a therapy, and an available time slot, then confirm the booking.

**Completion:** The appointment persists. The server rejects invalid references and conflicts according to the rules from phase 5. A Vitest integration test against SQLite verifies that two attempts to book the same resource and time slot cannot produce a double booking.

## Phase 7 — Agent Dashboard

Bring together the selected demo agent's profile, ailments, and upcoming appointments.

**Completion:** A newly booked appointment appears in the dashboard. Agents without appointments see a useful empty state.

## Phase 8 — Staff Dashboard

Present appointments by date with their agent, therapy, resource, and time.

**Completion:** Staff can view a day's schedule and recognize an empty schedule. The same booking appears consistently in both dashboards.

## Phase 9 — Demo Readiness

Review visual presentation, responsive layout, keyboard navigation, and error messages. Document a short demo walkthrough and how to reset its data.

**Completion:** From a clean installation, a person can browse an ailment, register an agent, book an appointment, and view it in both dashboards. Demo data can be reset to repeat the walkthrough. Vitest unit and integration tests, Playwright browser checks, type checking, and the build pass, and each feature can be traced to its specification and verification.

## After the MVP

Consider cancellation and rescheduling, catalog editing, authentication and permissions, notifications, integrations, and shared deployment based on feedback. These are possible improvements rather than committed deliveries. Each requires a new specification and a review of scope and stack where relevant.
