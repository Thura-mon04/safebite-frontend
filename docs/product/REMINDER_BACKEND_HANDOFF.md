# SafeBite Reminder Backend Handoff

**Status:** Proposed frontend/backend contract; no reminder endpoints exist yet.

## Product behavior

- Reminder setup is optional and does not create an account or password.
- The user chooses email or Telegram. For email, collect and verify an email
  address. For Telegram, open a bot deep link and require the user to press
  **Start** to authorize messages.
- Store the user's IANA timezone. At 12:00 local time, send at most one reminder
  if the user has not recorded any intake for that local date.
- Apply the same “no intake today” rule for either Daily or Weekly calorie plan.
- A scan counts only after the user confirms intake. Manual entries count after
  the manual save succeeds. Send the backend only a “logged today” signal; do
  not send calorie amounts, food names, scans, preferences, or allergens.
- The user can turn reminders off, disconnect the channel, or delete the
  subscription. Email messages need an unsubscribe link; the Telegram bot needs
  a stop/disconnect command.

## Anonymous device identity

Do not treat a hardware/browser device ID as a username or password. The
frontend needs an opaque, cryptographically random bearer token for one browser
installation. It is not an account credential and has no password. Return it
once at subscription creation; the frontend stores it with its reminder setting
and sends it as `Authorization: Bearer <device_token>`. Store only a hash of the
token server-side and support revocation. If browser data is cleared, the user
must reconnect reminders.

## Proposed API contract

All routes use the existing configured Laravel API base URL and JSON. Exact
route names are proposed for backend review; they must not be wired into the
frontend until the backend confirms this contract.

### Create a subscription

`POST /api/reminders/subscriptions`

Email request:

```json
{
  "channel": "email",
  "email": "person@example.com",
  "timezone": "Asia/Yangon"
}
```

Telegram request:

```json
{
  "channel": "telegram",
  "timezone": "Asia/Yangon"
}
```

Return `201` with:

```json
{
  "subscription_id": "opaque-id",
  "device_token": "one-time-random-secret",
  "channel": "email",
  "verification_status": "pending"
}
```

For Telegram, also return a server-generated `telegram_start_url` containing a
short-lived, one-use binding parameter. The bot webhook associates the Telegram
chat ID only after the user presses Start. Never accept a chat ID supplied by
the browser as proof of Telegram ownership. Email verification must prove
control of the submitted address before enabling delivery.

### Read verification and subscription status

`GET /api/reminders/subscriptions/current`

Authenticated by the device token. Return:

```json
{
  "channel": "email",
  "verification_status": "pending",
  "enabled": false,
  "timezone": "Asia/Yangon"
}
```

Use `verification_status: "verified"` and `enabled: true` only after email
verification or Telegram Start has completed. The frontend can poll this route
while the user is in the reminder setup flow.

### Record that intake was logged today

`POST /api/reminders/subscriptions/current/intake-activity`

Authenticated by the device token. Call only after confirmed scan intake or a
successful manual entry.

No request body is required. The server records the current date in the
subscription's verified timezone;
do not trust a client-supplied date. This endpoint must not accept or persist
calorie values or food details.

### Change timezone or disable reminders

`PATCH /api/reminders/subscriptions/current`

```json
{
  "timezone": "Asia/Yangon",
  "enabled": false
}
```

Only verified subscriptions can be enabled. A channel change requires verifying
the new destination before replacing the active channel.

### Delete subscription

`DELETE /api/reminders/subscriptions/current`

Revoke the device token and remove recipient/chat ID, reminder settings, and
activity dates from KV storage.

## Scheduler and storage requirements

- Use a durable KV store or Redis; no relational database is required.
- The scheduled worker evaluates subscriptions at local noon using the stored
  IANA timezone. It sends one message only when `last_logged_local_date` is not
  today's local date and `last_reminded_local_date` is not already today's
  date. Record the reminder date idempotently before or with enqueueing.
- Store only the token hash, channel, verified email or Telegram chat ID,
  timezone, enabled/verification state, last logged date, and last reminder
  date. No passwords, calorie totals, meal history, or nutrition data.
- Protect create, verify, status, activity, and delete operations with HTTPS,
  rate limits, input validation, token expiry/revocation, and safe error
  responses. Telegram bot credentials and email-provider credentials stay on
  the backend.
- Handle daylight-saving transitions using the IANA timezone. Retry temporary
  delivery failures without sending duplicate reminders.

## Frontend integration requirements

- Add optional channel selection in Preferences; allow “no reminders”.
- Show an email field only for email, validation, verification-pending and
  verified states, plus a Telegram connect button and connection status.
- Keep the setup usable without enabling reminders. Do not claim reminders are
  active until the backend returns `verified` and `enabled: true`.
- Save the device token and notification choice through `src/lib/storage.ts`;
  clear them with the existing SafeBite “delete all” action.
- On confirmed scan intake or manual intake save, post only the local date to
  the activity endpoint. Do not send activity after a declined scan prompt.

## Backend confirmation needed before frontend HTTP integration

- Confirm route names, JSON envelopes, statuses and error codes.
- Confirm email verification delivery and Telegram bot username/webhook setup.
- Confirm KV provider, scheduler cadence, retry policy and service ownership.
- Confirm CORS and bearer-token handling for the deployed Vercel/Laravel origins.
