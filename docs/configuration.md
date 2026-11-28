# Configuration

Spring Boot reads environment variables. It does not load `.env` by itself; the local helper scripts load `backend/.env` into the current process before starting Maven.

## Profiles

- `dev` — local PostgreSQL, local frontend origin, detailed application logs
- `qa` — validation-only JPA schema, intended for a QA database and restricted origins
- `prod` — requires database, admin, CORS, and wedding details to be provided explicitly; Swagger UI and API docs are disabled
- `test` — isolated in-memory H2 schema for automated tests

Set `SPRING_PROFILES_ACTIVE` to `dev`, `qa`, or `prod` in the deployment environment. Do not set production values in source control.

## Admin credentials

Generate a BCrypt hash using a trusted Java shell with Spring Security on its classpath, or a small temporary Java program calling `new BCryptPasswordEncoder(12).encode(password)`. Store only the resulting hash in `ADMIN_PASSWORD_HASH`. Generate at least 32 cryptographically random bytes, Base64-encode them, and provide that value as `ADMIN_JWT_SECRET`. Do not paste the password or signing key into project files or chat. The application intentionally has no default admin password.

The JWT is stateless and expires after the configured number of minutes. Use HTTPS and rotate the signing secret if it may have been exposed; rotating it invalidates existing tokens.

## CORS and management routes

Set `CORS_ALLOWED_ORIGINS` to an exact comma-separated list of trusted frontend origins. Do not use `*` for an authenticated admin API. Health and readiness endpoints are public for orchestrator checks; Prometheus metrics require the admin bearer role. Restrict metrics at the network layer as well when deploying.

## Personal data

Names, phone numbers, optional email addresses, RSVP choices, and messages are personal data. Use fictional records in development, restrict admin access, protect backups and CSV downloads, and define a retention policy before collecting real guest information.
