# WedInvite

WedInvite is a configurable, bilingual wedding invitation and RSVP application built as a full-stack portfolio project. The starter data uses generic placeholders; replace it through the frontend content configuration and backend wedding settings before using it for a real event.

## Architecture

```text
React + Vite + TypeScript  ── REST/JSON ── Spring Boot 3.5 + Java 21
                                                 │
                                                 └── PostgreSQL + Flyway
```

The frontend and backend run independently. Public guests can view event details, submit an RSVP, and leave a wish for moderation. Administrators authenticate separately to review attendance, export a guest CSV, and approve or hide wishes. Actuator health and Prometheus metrics are available for operations.

## Repository layout

- `frontend/` — React, TypeScript, Vite, Tailwind CSS, Framer Motion
- `backend/` — layered Spring Boot REST API, JPA, PostgreSQL, Flyway
- `tests/` — browser-level Playwright scenarios
- `docs/` — architecture, configuration, and security notes
- `docker/`, `kubernetes/`, `terraform/`, `monitoring/`, `scripts/` — reserved for your DevOps learning work

## Prerequisites

- Node.js 22.12+ (required by the test runner), npm
- Java 21
- Maven 3.6.3+
- PostgreSQL 15+

## Local setup

Open the repository root in VS Code. Use two integrated terminals so the frontend and API can run at the same time.

1. Create a local PostgreSQL database and user, or point the backend at an existing development database.
2. Copy `backend/.env.example` to `backend/.env` and set the database connection and admin credentials. The helper scripts load this file for the current process; Spring does not read `.env` files automatically. Generate a BCrypt password hash with Spring's `BCryptPasswordEncoder` (the backend exposes no default admin password).
3. In one terminal, start the API from the repository root:

   ```sh
   .\scripts\run-backend.ps1
   ```

4. In another terminal, start the frontend from `frontend/`:

   ```sh
   npm install
   npm run dev
   ```

5. Open the URL printed by Vite. The Vite development proxy forwards `/api` requests to `http://localhost:8080`.

To preview the invitation UI without setting up the API, run only the frontend steps. It uses placeholder data and shows a preview-mode notice; RSVP and wish submissions require the backend.

Flyway creates the schema and seeds fictional event details on first backend startup. Set `APP_PROFILE=qa` or `APP_PROFILE=prod` through Spring's profile mechanism for non-development configuration; never reuse development credentials in a deployed environment.

## Environment configuration

See `backend/.env.example` for the API's environment variables. All secrets are supplied at runtime, never committed. `VITE_API_BASE_URL` can be set when the frontend and API are hosted separately; leave it empty to use relative `/api` paths.

## API and health

- OpenAPI UI: `http://localhost:8080/swagger-ui.html`
- Readiness: `http://localhost:8080/actuator/health/readiness`
- Liveness: `http://localhost:8080/actuator/health/liveness`
- Prometheus: `http://localhost:8080/actuator/prometheus`

Management endpoints expose operational data only; environment and configuration endpoints are not enabled. Review `docs/api.md` for the initial routes.

## Tests

- Frontend unit tests: `cd frontend && npm test`
- Backend unit/integration tests: `cd backend && mvn test`
- Browser scenarios: `cd tests && npm install && npx playwright install chromium && npm test`

The browser suite expects the frontend and backend to be running with the local database configured.

## Security and production checklist

- Set a unique admin password hash, a long random signing secret, and restrictive CORS origins.
- Use HTTPS, a managed PostgreSQL service, backups, monitoring, and a secrets manager.
- Configure a shared rate limiter at the ingress/API gateway before scaling the stateless API horizontally.
- Do not commit real guest data or exported RSVP files.
- Review privacy, retention, and consent requirements before collecting personal information.
- Replace all fictional copy, dates, addresses, and placeholder photography before publishing.

This repository intentionally does not provision cloud resources or implement deployment pipelines. The infrastructure folders are reserved for hands-on DevOps learning.
