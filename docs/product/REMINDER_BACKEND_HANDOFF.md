# SafeBite Reminder Backend Handoff

**Status:** Gmail reminder contract confirmed for frontend integration. Gmail
SMTP is configured in the backend's local environment. Telegram remains
unconfigured and is unavailable in the frontend for now.

## Product behavior

- Reminder setup is optional and does not create an account or password. Users
  can leave reminders off.
- Email reminders are available through the backend's Gmail SMTP setup. The
  recipient may use any valid email address and must follow the verification
  link before reminders can be enabled.
- Keep Telegram as a future channel. The UI may label it **Coming soon**, but
  must not call its API until the backend is configured for use.
- Store the IANA timezone. The backend checks every minute and sends at most
  one reminder after 12:00 local time if no intake was recorded for that local
  date.
- Apply the same “no intake today” rule for either Daily or Weekly calorie
  plan.
- A scan counts only after the user confirms intake. Manual entries count only
  after the local save succeeds. The frontend sends only the activity signal;
  it does not send calorie amounts, food names, scans, preferences, or
  allergens.
- The user can turn reminders off or delete the subscription. Email messages
  need an unsubscribe link. Telegram stop/disconnect behavior belongs to the
  later Telegram integration.

## Anonymous device identity

Do not treat a hardware/browser device ID as a username or password. The
backend returns an opaque, cryptographically random bearer token once at
subscription creation. The frontend stores it with its reminder setting and
sends it as `Authorization: Bearer <device_token>` on later subscription
requests. Store only a hash of the token server-side and support revocation. If
browser data is cleared, the user must reconnect reminders.

## Confirmed Gmail API contract

All routes use the existing configured Laravel API base URL. The frontend uses
the existing `VITE_API_BASE_URL` boundary and does not contain Gmail SMTP
credentials.

### Create an email subscription

`POST /api/reminders/subscriptions`

```json
{
  "channel": "email",
  "email": "person@example.com",
  "timezone": "Asia/Rangoon"
}
```

The response includes `device_token`. Store it through `src/lib/storage.ts`.
The user must follow the email verification link before enabling reminders.

### Read verification and subscription status

`GET /api/reminders/subscriptions/current`

Authenticated by the device token. The response includes the channel,
verification status, enabled state, and timezone, for example:

```json
{
  "channel": "email",
  "verification_status": "pending",
  "enabled": false,
  "timezone": "Asia/Rangoon"
}
```

The frontend must not claim reminders are active until the backend returns
`verification_status: "verified"` and `enabled: true`. The frontend can read
this route when it finds a saved device token and let the user refresh status
after following the verification link.

### Record that intake was logged today

`POST /api/reminders/subscriptions/current/intake-activity`

Authenticated by the device token. No request body is sent. The frontend calls
this only after confirmed scan intake or a successful manual intake save. The
server records the current date in the subscription's timezone; it must not
trust a client-supplied date or accept/persist calorie values or food details.

### Change timezone or reminder state

`PATCH /api/reminders/subscriptions/current`

```json
{
  "timezone": "Asia/Rangoon",
  "enabled": false
}
```

Only verified subscriptions can be enabled. Enabling before email verification
returns `409`.

### Delete a subscription

`DELETE /api/reminders/subscriptions/current`

Authenticated by the device token. Revoke the token and remove recipient,
reminder settings, and activity dates from KV storage.

## Scheduler and storage requirements

- Use a durable KV store or Redis; no relational database is required.
- The backend checks every minute and sends no earlier than 12:00 in the stored
  IANA timezone. Send only when `last_logged_local_date` is not today's local
  date and `last_reminded_local_date` is not already today's date. Record the
  reminder date idempotently before or with enqueueing.
- Store only the token hash, channel, verified email or Telegram chat ID,
  timezone, enabled/verification state, last logged date, and last reminder
  date. No passwords, calorie totals, meal history, or nutrition data.
- Protect operations with HTTPS, rate limits, input validation, token
  expiry/revocation, and safe error responses. Email-provider credentials stay
  on the backend.
- Handle daylight-saving transitions using the IANA timezone. Retry temporary
  delivery failures without sending duplicate reminders.

## Frontend integration requirements

- Offer optional email reminders in Preferences and allow the user to leave
  them off. Show verification-pending and verified states.
- Show Telegram as **Coming soon** or hide it. Never call its unconfigured API.
- Save the device token and notification choice through `src/lib/storage.ts`.
  Revoke the subscription and clear the local token with SafeBite's existing
  **delete all** action.
- After successful confirmed scan intake or manual intake save, post only the
  activity signal. Do not send activity after a declined scan prompt or
  unsuccessful local save.

## Telegram follow-up

The backend route is `POST /api/reminders/telegram/webhook`. It is a backend
webhook route, not a browser endpoint. Keep Telegram UI/API integration for a
later handoff after the bot is configured for use.
