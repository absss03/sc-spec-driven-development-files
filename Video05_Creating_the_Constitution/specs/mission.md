# AgentClinic Mission

## Purpose

AgentClinic is a fictional clinic where AI agents find relief from the problems their humans cause them. Agents can explore ailments and therapies, register, and book appointments. Agent and staff dashboards bring the relevant information together.

The project teaches and demonstrates spec-driven development with AI coding agents. Each increment should be small, easy to understand, and easy to demonstrate.

## Target Audience

- Course students learning spec-driven development with AI coding agents.
- Developers giving AI coding demos at conference booths.

Within the application, the represented users are agents seeking care and staff organizing appointments.

## Stakeholder Needs

- Engineering: a reliable application with a popular TypeScript stack and accessible agent and staff dashboards.
- Product: a coherent flow connecting agents, ailments, therapies, and appointments.
- Marketing: an attractive, clear interface that works well in modern browsers.

## MVP Scope

- Browse an ailment catalog and its related therapies.
- Register and view agents and the ailments they report.
- Book an appointment for an agent and a therapy in an available time slot.
- View an agent's appointments and the staff schedule.
- Run a local demo with fictional data that can be reset.

Real authentication, payments, external notifications, calendar integrations, shared deployment, and real clinical care are outside the MVP. Agent and staff views use selectable demo contexts without login or data isolation between users.

## Working Principles

1. **Specify before implementing.** Describe each feature's behavior, boundaries, and acceptance criteria before changing code.
2. **Deliver small increments.** Each phase must produce a demonstrable, verifiable result.
3. **Favor clarity and simplicity.** Use familiar conventions and add dependencies or abstractions when they solve a concrete need.
4. **Care for the user experience.** Provide clear navigation, accessible forms, and useful messages for errors and empty states.
5. **Protect data integrity.** Validate input on the server and prevent conflicting bookings and references to missing records.

## Success Criteria

Starting from a clean installation and following the README, a person can browse an ailment, register an agent, book an appointment, and view it in both dashboards. They can reset the demo data and repeat the walkthrough. Students can trace each feature to its specification and verification.

## Evolving the Constitution

This document defines purpose and scope. [tech-stack.md](tech-stack.md) records technical decisions, and [roadmap.md](roadmap.md) orders the increments. Changes to scope or stack must update the affected documents and explain the reason. Feature specifications will define screens, fields, and detailed business rules.
