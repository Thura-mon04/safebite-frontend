import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  clearReminderSubscription,
  readReminderSubscription,
  saveReminderSubscription,
  type StoredReminderSubscription,
} from "@/lib/storage";
import {
  createEmailReminderSubscription,
  deleteCurrentReminderSubscription,
  readCurrentReminderSubscription,
  ReminderApiError,
  updateCurrentReminderSubscription,
  type ReminderSubscriptionStatus,
} from "@/services/reminderService.http";

const DEFAULT_REMINDER_TIMEZONE = "Asia/Rangoon";

const subscriptionFromStatus = (
  current: StoredReminderSubscription,
  status: ReminderSubscriptionStatus,
): StoredReminderSubscription => ({
  ...current,
  timezone: status.timezone,
  verificationStatus: status.verification_status,
  enabled: status.enabled,
});

const requestErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ReminderApiError && error.status === 409) {
    return "အီးမေးလ်ကို အတည်ပြုပြီးမှ သတိပေးချက်ကို ဖွင့်နိုင်ပါသည်။";
  }
  return fallback;
};

/** Optional email reminder setup; Telegram remains unavailable until configured. */
export const ReminderSettings = () => {
  const [stored, setStored] = useState(() => readReminderSubscription());
  const [email, setEmail] = useState(() => readReminderSubscription()?.email ?? "");
  const [status, setStatus] = useState<ReminderSubscriptionStatus | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refreshVersion, setRefreshVersion] = useState(0);
  const deviceToken = stored?.deviceToken;
  const isChecking = deviceToken !== undefined && status === null && error.length === 0;

  useEffect(() => {
    if (!deviceToken) return;

    let active = true;

    void readCurrentReminderSubscription(deviceToken)
      .then((nextStatus) => {
        if (!active) return;
        setStatus(nextStatus);
        const current = readReminderSubscription();
        if (current?.deviceToken === deviceToken) {
          const nextStored = subscriptionFromStatus(current, nextStatus);
          saveReminderSubscription(nextStored);
          setStored(nextStored);
        }
      })
      .catch(() => {
        if (active) {
          setError("သတိပေးချက်အခြေအနေကို ယခု မဖတ်နိုင်ပါ။ ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
        }
      });

    return () => {
      active = false;
    };
  }, [deviceToken, refreshVersion]);

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail || isBusy) return;

    setIsBusy(true);
    setError("");
    setNotice("");
    try {
      const created = await createEmailReminderSubscription({
        email: normalizedEmail,
        timezone: DEFAULT_REMINDER_TIMEZONE,
      });
      const nextStored: StoredReminderSubscription = {
        version: 1,
        deviceToken: created.device_token,
        email: normalizedEmail,
        timezone: DEFAULT_REMINDER_TIMEZONE,
        verificationStatus: created.verification_status,
        enabled: false,
      };

      if (!saveReminderSubscription(nextStored)) {
        try {
          await deleteCurrentReminderSubscription(created.device_token);
        } catch {
          // Keep the storage error as the useful message; the backend has no
          // client-side recovery route if the browser cannot save its token.
        }
        setError("ဤစက်တွင် သတိပေးချက်ချိတ်ဆက်မှုကို မသိမ်းနိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
        return;
      }

      setStored(nextStored);
      setEmail(normalizedEmail);
      setNotice("အတည်ပြုရန် လင့်ခ်ကို အီးမေးလ်သို့ ပို့ထားပါသည်။ လင့်ခ်ကိုဖွင့်ပြီးနောက် အခြေအနေကို ပြန်စစ်ပါ။");
    } catch {
      setError("အီးမေးလ်သတိပေးချက်ကို စတင်မရပါ။ အီးမေးလ်လိပ်စာနှင့် ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
    } finally {
      setIsBusy(false);
    }
  };

  const handleRefresh = () => {
    setStatus(null);
    setError("");
    setNotice("");
    setRefreshVersion((version) => version + 1);
  };

  const handleToggle = async () => {
    if (!stored || !status || isBusy) return;

    setIsBusy(true);
    setError("");
    setNotice("");
    try {
      await updateCurrentReminderSubscription(stored.deviceToken, {
        enabled: !status.enabled,
        timezone: status.timezone || DEFAULT_REMINDER_TIMEZONE,
      });
      const nextStatus = await readCurrentReminderSubscription(stored.deviceToken);
      const nextStored = subscriptionFromStatus(stored, nextStatus);
      saveReminderSubscription(nextStored);
      setStored(nextStored);
      setStatus(nextStatus);
      setNotice(nextStatus.enabled
        ? "အီးမေးလ်သတိပေးချက်ကို ဖွင့်ပြီးပါပြီ။"
        : "အီးမေးလ်သတိပေးချက်ကို ပိတ်ပြီးပါပြီ။");
    } catch (caught) {
      setError(requestErrorMessage(caught, "သတိပေးချက်ဆက်တင်ကို မပြောင်းနိုင်ပါ။ ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။"));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!stored || isBusy) return;

    setIsBusy(true);
    setError("");
    setNotice("");
    try {
      await deleteCurrentReminderSubscription(stored.deviceToken);
      if (!clearReminderSubscription()) {
        setError("Backend ချိတ်ဆက်မှုကို ဖယ်ရှားပြီးပါပြီ၊ သို့သော် ဤစက်မှ ဆက်တင်ကို မဖျက်နိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
        return;
      }
      setStored(null);
      setStatus(null);
      setEmail("");
      setNotice("အီးမေးလ်သတိပေးချက်ချိတ်ဆက်မှုကို ဖယ်ရှားပြီးပါပြီ။");
    } catch {
      setError("သတိပေးချက်ချိတ်ဆက်မှုကို မဖယ်ရှားနိုင်ပါ။ ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
    } finally {
      setIsBusy(false);
    }
  };

  const pending = status?.verification_status === "pending";
  const verified = status?.verification_status === "verified";

  return (
    <section aria-labelledby="reminder-settings-title" className="mt-7">
      <div className="rounded-card border border-text/10 bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="reminder-settings-title" className="text-[16px] leading-6 font-bold text-text">
              ကယ်လိုရီမှတ်တမ်း သတိပေးချက်
            </h2>
            <p className="mt-1 max-w-[60ch] text-[13px] leading-5 text-text/80">
              ယနေ့ စားသုံးမှုမမှတ်တမ်းတင်ရသေးပါက နေ့လယ် ၁၂ နာရီကျော်တွင် အီးမေးလ်တစ်စောင် ပို့ပါမည်။ မဖွင့်ဘဲထားလည်း ရပါသည်။
            </p>
          </div>
          <span className="inline-flex min-h-7 items-center rounded-pill border border-primary/20 bg-soft-green px-2.5 text-[12px] font-semibold text-text">
            Email · Gmail ပို့ဆောင်မှု
          </span>
        </div>

        {!stored ? (
          <form onSubmit={handleCreate} className="mt-4 space-y-3">
            <div>
              <Label htmlFor="reminder-email">အီးမေးလ်လိပ်စာ</Label>
              <Input
                id="reminder-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                required
                disabled={isBusy}
                className="mt-2"
              />
            </div>
            <Button type="submit" disabled={isBusy || email.trim().length === 0}>
              {isBusy ? "စတင်နေသည်…" : "အီးမေးလ်အတည်ပြုရန်"}
            </Button>
          </form>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-[14px] leading-6 text-text">
              <span className="font-semibold">အီးမေးလ်:</span> <span className="font-en break-all">{stored.email}</span>
            </p>

            {isChecking && (
              <p role="status" aria-live="polite" className="text-[13px] leading-5 text-text/80">
                အတည်ပြုမှုအခြေအနေကို စစ်ဆေးနေပါသည်…
              </p>
            )}
            {!isChecking && status === null && !error && (
              <p className="text-[13px] leading-5 text-text/80">
                Backend အခြေအနေကို မစစ်ရသေးပါ။
              </p>
            )}
            {pending && (
              <p role="status" aria-live="polite" className="text-[13px] leading-5 text-text">
                အီးမေးလ်အတည်ပြုရန် လင့်ခ်ကို ဖွင့်ပါ။ အတည်ပြုပြီးပါက သတိပေးချက်ကို ဖွင့်နိုင်ပါမည်။
              </p>
            )}
            {verified && (
              <p role="status" aria-live="polite" className="text-[13px] leading-5 text-text">
                အီးမေးလ်ကို အတည်ပြုပြီးပါပြီ။ {status.enabled ? "သတိပေးချက် ဖွင့်ထားပါသည်။" : "သတိပေးချက် ပိတ်ထားပါသည်။"}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {verified && status && (
                <Button
                  type="button"
                  onClick={handleToggle}
                  disabled={isBusy || isChecking}
                >
                  {status.enabled ? "သတိပေးချက် ပိတ်မည်" : "သတိပေးချက် ဖွင့်မည်"}
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={handleRefresh}
                disabled={isBusy || isChecking}
                className="rounded-input"
              >
                အခြေအနေ ပြန်စစ်မည်
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={handleDelete}
                disabled={isBusy}
                className="rounded-input"
              >
                ချိတ်ဆက်မှု ဖယ်ရှားမည်
              </Button>
            </div>
          </div>
        )}

        <div className="mt-4 rounded-input border border-text/10 bg-subtle px-3 py-2.5">
          <p className="text-[13px] leading-5 text-text">
            Telegram <span className="font-en font-semibold">Coming soon</span> — လောလောဆယ် မချိတ်ဆက်နိုင်သေးပါ။
          </p>
        </div>

        {notice && <p role="status" aria-live="polite" className="mt-3 text-[13px] leading-5 text-primary">{notice}</p>}
        {error && <p role="alert" className="mt-3 text-[13px] leading-5 text-danger-text">{error}</p>}
      </div>
    </section>
  );
};
