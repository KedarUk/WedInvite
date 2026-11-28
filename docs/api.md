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
