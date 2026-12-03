# API reference

Base path: `/api/v1`. Interactive documentation is served at `/swagger-ui.html` when the API is running.

## Public endpoints

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/wedding` | Read configurable couple, date, venue, story, gallery, optional music URL |
| GET | `/events` | List wedding events ordered by start time |
| POST | `/rsvps` | Submit a validated guest RSVP; returns `201` |
| GET | `/wishes/approved` | Read moderated wishes only |
| POST | `/wishes` | Submit a wish for admin review; returns `201` |
| POST | `/admin/auth/login` | Exchange configured credentials for a short-lived bearer token |

Public RSVP and wish requests are limited to five submissions per minute per source address per API process. A production multi-instance setup should add shared edge rate limiting.

## Admin endpoints

Send `Authorization: Bearer <token>` from the login response.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/admin/dashboard` | RSVP totals and event attendance totals |
| GET | `/admin/rsvps` | List guest responses |
| PATCH | `/admin/rsvps/{id}` | Update attendance, party size, and selected events |
| GET | `/admin/rsvps/export.csv` | Download an escaped CSV export |
| GET | `/admin/wishes` | List wishes awaiting review and previously approved wishes |
| PATCH | `/admin/wishes/{id}/moderation` | Set `{ "approved": true }` or hide with `false` |

Validation failures return `400` with a message and field errors. Missing resources return `404`, invalid login returns `401`, missing admin authorization returns `401`/`403`, and rate-limited submissions return `429`.

## Example admin login

Send the configured admin credentials to the public login route. Keep the real password in your local environment; do not add it to source control.

```sh
curl -X POST http://localhost:8080/api/v1/admin/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"YOUR_ADMIN_USERNAME","password":"YOUR_ADMIN_PASSWORD"}'
```

The response contains a short-lived token:

```json
{
  "token": "<short-lived-token>"
}
```

Use that value on admin requests with `Authorization: Bearer <token>`.

## Example RSVP

```json
{
  "guestName": "Test Guest",
  "email": "test@example.invalid",
  "phone": "0000000000",
  "attending": true,
  "partySize": 2,
  "message": "Example RSVP message.",
  "eventsAttending": [3, 4]
}
```

`guestName` and `phone` are required. `email` and `message` are optional, but a supplied email must be valid. A guest who accepts must select a party size from 1 to 10; a declined RSVP must use `partySize: 0` and an empty `eventsAttending` list. Every selected event ID must exist. Names are limited to 100 characters, phone numbers to 7–30 allowed characters, and messages to 500 characters.

## Example wish

```json
{
  "guestName": "Test Guest",
  "message": "Wishing you both a lifetime of happiness."
}
```

Both wish fields are required. The guest name is limited to 100 characters and the message to 500 characters. New wishes remain hidden until an administrator approves them.
