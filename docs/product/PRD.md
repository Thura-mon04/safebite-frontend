# Product Requirements — Daily and Weekly Calorie Tracking

**Status:** Approved and implemented

## Goal

Let users choose a daily or weekly calorie view, confirm food they actually ate
from a scan, and review logged intake against a target they set themselves.

## Requirements

- First-run Preferences offers Daily Intake and Weekly Intake as one required,
  accessible choice. A selected plan requires its matching calorie target.
  Returning users can change it without losing records or the other plan's
  saved target.
- Ask after an eligible label result whether to record the food. Require a
  confirmed portion and interpretable calorie basis. Declining stores nothing.
- Let users manually enter calories they have already consumed, optionally with
  a food name. Save these entries as today's intake on this device.
- Keep confirmed records on the device through the storage boundary. Each entry
  has a stable scan ID, local calendar date, food name when available, and
  consumed kcal. Duplicate confirmation of one scan cannot add a second entry.
- Daily progress sums today's confirmed entries against the kcal/day target.
  Weekly progress covers the rolling seven local calendar days ending today
  against its own kcal/week target. Switching plans preserves
  each plan's separate target.
- Home shows the selected period, recorded total, target/progress when a target
  exists, per-day history, selected allergies and eating habits, and a reduced-
  motion-aware congratulations state when the target is reached.
- Missing, ambiguous, or partial calorie values cannot be counted as complete
  intake. Explain that unlogged foods are absent from totals.
- Keep copy Myanmar-first and follow the Fresh & Friendly design system. Do not
  imply medical advice, a diet prescription, or food-safety certification.

## Boundaries

- No account, cloud sync, new API, scan-history feature, or invented target.
- No weekly averaging that suggests unlogged days are complete.
- Changing Daily/Weekly view does not alter saved entries.

This calorie-tracking feature stores entries on the device and does not add an
account requirement. Optional email reminders are a separate approved feature:
the frontend uses the confirmed reminder API contract in
[`REMINDER_BACKEND_HANDOFF.md`](./REMINDER_BACKEND_HANDOFF.md), sends only an
intake-activity signal after a successful save, and stores the reminder bearer
token locally. Telegram remains unavailable until its backend configuration is
ready.
