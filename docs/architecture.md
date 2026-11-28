# Architecture and decisions

## Request flow

```text
Browser
  ├── public pages and invitation interactions (React)
  ├── guest RSVP / wish ──> validation + in-process rate guard ──> service ──> PostgreSQL
  └── admin token ──> Spring Security JWT filter ──> admin API ──> PostgreSQL
```

- Frontend and backend are independently runnable. Vite proxies `/api` to the Spring API during local development; production hosting can use a reverse proxy or a configured `VITE_API_BASE_URL`.
- Controllers accept/return DTOs. Services enforce RSVP invariants and event membership. JPA entities stay inside the backend.
- Flyway owns the PostgreSQL schema. Hibernate validates it at startup rather than modifying it.
- Wedding names/date/venue/story/gallery are configuration properties. Event schedules, RSVP submissions, and moderated wishes are persisted.
- The admin API uses short-lived signed bearer tokens, BCrypt password verification, and stateless request handling. No admin credential is seeded.
- The submission limiter is deliberately a single-process starter. Apply a shared per-client limit at the edge before running multiple API replicas.
- Spring Boot graceful shutdown, liveness/readiness probes, and Prometheus metrics are enabled. Detailed actuator configuration and environment values are not exposed.

## Data and privacy

RSVP rows include contact details and are private. Only approved wishes are returned from public routes. Admin-only routes require a valid token. Exports are generated on demand and escape spreadsheet formula prefixes; treat downloaded guest lists as sensitive and delete them when no longer needed.

## DevOps learning boundary

The repository includes empty `docker/`, `kubernetes/`, `terraform/`, `monitoring/`, and `scripts/` folders as requested. There is no cloud provisioning or deployment pipeline in this starter. Add and explain those pieces yourself as you progress through your DevOps practice.
