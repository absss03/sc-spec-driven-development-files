# AgentClinic Technical Stack

## Decisions

| Area | Choice | Reason |
| --- | --- | --- |
| Language | TypeScript in strict mode | Share a language between server and interface and detect type errors. |
| Runtime | A Node.js LTS release compatible with the selected dependencies | Provide a reproducible environment for the server and development tools. |
| Framework | Next.js with App Router and React | Keep pages, navigation, and server operations in one application. |
| Persistence | SQLite in a local file | Simplify local setup and demo data resets. |
| Data access | Parameterized SQL through better-sqlite3 in server modules | Keep queries explicit and limit the layers needed for the MVP. |
| Styling | CSS Modules and minimal global styles | Build a consistent interface without adding a visual framework initially. |
| Package management | npm with a versioned package-lock.json | Make dependency installation reproducible. |
| Validation tests | Vitest for unit and integration tests | Validate business rules and server input validation with repeatable automated tests. |

Select and pin exact versions when implementing the project foundation. These decisions describe the target stack rather than an implemented application.

## Structure and Responsibilities

- Keep one application and one server process for the demo.
- Use Server Components for pages that read data and Server Actions for form operations.
- Add Client Components when interactions require state or browser APIs.
- Separate business rules and data access from presentation, organizing modules by feature.
- Run SQLite exclusively on the server with the Node.js runtime. Resolve queries for changing data during requests so the interface does not show data fixed at build time.
- Validate input on the server and use parameterized queries. Use database constraints and transactions to protect relationships and bookings.
- Specify the resource being booked, appointment duration, and availability rules before implementing booking conflict handling.

## Data and Execution

- Version schema changes and provide documented commands to initialize the database and load fictional data.
- Provide an explicit demo reset command. Normal startup must preserve existing data.
- Exclude the database file, secrets, and generated artifacts from Git.
- Define the clinic's time zone and date representation in the appointment specifications.
- Support local execution for the MVP. Shared deployment and hosting decisions remain outside its scope.

## Quality

- Run Vitest tests with `npm test`, type checking, and a build for every increment that changes code. The test command runs once and exits for local and CI validation.
- Use Vitest to test relevant business rules, especially input validation and booking conflicts, including integration with SQLite and prevention of double bookings. Name these tests `*.test.ts` under `src/` or `tests/`.
- Keep Playwright browser tests as `*.spec.ts` under `tests/` and run them separately with `npm run test:e2e`.
- Walk through the main flow in a modern browser before completing the MVP.
- Provide labeled forms, keyboard navigation, and clear error, loading, and empty states.
- Choose additional testing and lint tools in the phase that needs them, and document their commands in the README.

## Documentation and Compatibility

When implementing each phase, consult current official documentation through Context7 and verify compatibility with the pinned versions. Record relevant references in the feature specification. This constitution does not claim that the selected APIs or dependency versions have already been verified.
