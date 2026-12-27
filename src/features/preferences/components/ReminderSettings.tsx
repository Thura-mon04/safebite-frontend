import { useEffect, useState } from "react";
import { Bell, ChevronLeft, ChevronRight, LoaderCircle, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  clearReminderSubscription,
  readReminderSubscription,
  saveReminderSubscription,
  type StoredReminderSubscription,
} from "@/lib/storage";
import {
  confirmEmailVerification,
  deleteCurrentReminderSubscription,
  readCurrentReminderSubscription,
  refreshTelegramVerification,
  ReminderApiError,
  resendEmailVerification,
  startEmailVerification,
  startTelegramVerification,
  updateCurrentReminderSubscription,
  type ReminderSubscriptionStatus,
} from "@/services/reminderService.http";

const DEFAULT_REMINDER_TIMEZONE = "Asia/Yangon";

type ReminderDialogStep = "channels" | "email" | "otp" | "manage";

const subscriptionFromStatus = (
  current: StoredReminderSubscription,
  status: ReminderSubscriptionStatus,
): StoredReminderSubscription => ({
  ...current,
  channel: status.channel,
  timezone: status.timezone,
  verificationStatus: status.verification_status,
  enabled: status.enabled,
});

const formatSeconds = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
};

const normalizeOtp = (value: string): string =>
  value
    .replace(/[၀-၉]/gu, (digit) => String("၀၁၂၃၄၅၆၇၈၉".indexOf(digit)))
    .replace(/\D/gu, "")
    .slice(0, 6);

const requestErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ReminderApiError && error.status === 409) {
    return "ချိတ်ဆက်မှုအခြေအနေကို အရင်စစ်ဆေးပါ။";
  }
  if (
    error instanceof ReminderApiError &&
    error.status === 422 &&
    error.code === "otp_invalid_or_expired"
  ) {
    return "ကုဒ်မမှန်ပါ သို့မဟုတ် သက်တမ်းကုန်ပါပြီ။";
  }
  if (error instanceof ReminderApiError && error.status >= 500) {
    return "ဆာဗာတွင် ပြဿနာရှိနေသည်။ ခဏအကြာတွင် ထပ်စမ်းပါ။";
  }
  return fallback;
};

/** Notification entry with email and Telegram reminder controls. */
export const ReminderSettings = () => {
  const [stored, setStored] = useState(() => readReminderSubscription());
  const [email, setEmail] = useState(() => readReminderSubscription()?.email ?? "");
  const [otp, setOtp] = useState("");
  const [telegramUrl, setTelegramUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<ReminderSubscriptionStatus | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ReminderDialogStep>("channels");
  const [isBusy, setIsBusy] = useState(false);
  const [isAutoEnabling, setIsAutoEnabling] = useState(false);
  const [error, setError] = useState("");
  const [otpExpiresAt, setOtpExpiresAt] = useState<number | null>(
    () => readReminderSubscription()?.otpExpiresAt ?? null,
  );
  const [resendAvailableAt, setResendAvailableAt] = useState<number | null>(
    () => readReminderSubscription()?.resendAvailableAt ?? null,
  );
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [refreshVersion, setRefreshVersion] = useState(0);
  const deviceToken = stored?.deviceToken;
  const isChecking = deviceToken !== undefined && status === null && error.length === 0;
  const pending = status?.verification_status === "pending";
  const verified = status?.verification_status === "verified";
  const otpSecondsRemaining =
    otpExpiresAt === null ? null : Math.max(0, Math.ceil((otpExpiresAt - clockNow) / 1000));
  const resendSecondsRemaining =
    resendAvailableAt === null ? 0 : Math.max(0, Math.ceil((resendAvailableAt - clockNow) / 1000));

  useEffect(() => {
    const expiryActive = otpExpiresAt !== null && otpExpiresAt > clockNow;
    const resendCooldownActive = resendAvailableAt !== null && resendAvailableAt > clockNow;
    if (!expiryActive && !resendCooldownActive) return;

    const timeout = window.setTimeout(() => setClockNow(Date.now()), 1000);
    return () => window.clearTimeout(timeout);
  }, [clockNow, otpExpiresAt, resendAvailableAt]);

  useEffect(() => {
    if (!deviceToken) return;

    let active = true;
    let checking = false;
    const syncStatus = async () => {
      if (checking) return;
      checking = true;
      try {
        const nextStatus = await readCurrentReminderSubscription(deviceToken);
        const current = readReminderSubscription();
        if (!active || current?.deviceToken !== deviceToken) return;
        // A response started before OTP confirmation must not undo verification.
        if (
          current.verificationStatus === "verified" &&
          nextStatus.verification_status === "pending"
        )
          return;

        const shouldEnable =
          current.channel === "telegram" &&
          current.verificationStatus === "pending" &&
          nextStatus.verification_status === "verified";
        const nextStored = subscriptionFromStatus(current, nextStatus);
        saveReminderSubscription(nextStored);
        setStored(nextStored);
        setStatus(nextStatus);

        if (shouldEnable && !nextStatus.enabled) {
          setIsAutoEnabling(true);
          try {
            await updateCurrentReminderSubscription(deviceToken, true);
            const enabledStatus = await readCurrentReminderSubscription(deviceToken);
            const latest = readReminderSubscription();
            if (!active || latest?.deviceToken !== deviceToken) return;
            const enabledStored = subscriptionFromStatus(latest, enabledStatus);
            saveReminderSubscription(enabledStored);
            setStored(enabledStored);
            setStatus(enabledStatus);
            if (!enabledStatus.enabled || enabledStatus.verification_status !== "verified") {
              setError("သတိပေးချက် မဖွင့်နိုင်သေးပါ။ အခြေအနေကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
            } else {
              setError("");
            }
          } catch {
            if (active) setError("Telegram ချိတ်ဆက်ပြီးပါပြီ။ သတိပေးချက်ကို ဖွင့်ရန် ထပ်စမ်းပါ။");
          } finally {
            if (active) setIsAutoEnabling(false);
          }
        }
      } catch {
        if (active) setError("အခြေအနေ မရနိုင်ပါ။ ထပ်စမ်းပါ။");
      } finally {
        checking = false;
      }
    };
    const checkPendingTelegram = () => {
      const current = readReminderSubscription();
      if (
        document.visibilityState === "visible" &&
        current?.deviceToken === deviceToken &&
        current.channel === "telegram" &&
        current.verificationStatus === "pending"
      ) {
        void syncStatus();
      }
    };

    void syncStatus();
    const interval = window.setInterval(checkPendingTelegram, 4000);
    document.addEventListener("visibilitychange", checkPendingTelegram);
    window.addEventListener("focus", checkPendingTelegram);

    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", checkPendingTelegram);
      window.removeEventListener("focus", checkPendingTelegram);
    };
  }, [deviceToken, refreshVersion]);

  const openSettings = () => {
    if (!stored || status?.verification_status !== "verified" || status.enabled) setError("");
    setStep(stored ? "manage" : "channels");
    if (stored && status === null) {
      setRefreshVersion((version) => version + 1);
    }
    setIsOpen(true);
  };

  const handleStartVerification = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail || isBusy) return;

    setIsBusy(true);
    setError("");
    try {
      const requestedAt = Date.now();
      const started = await startEmailVerification({
        email: normalizedEmail,
        timezone: DEFAULT_REMINDER_TIMEZONE,
      });
      const nextStored: StoredReminderSubscription = {
        version: 1,
        deviceToken: started.device_token,
        channel: "email",
        email: normalizedEmail,
        timezone: DEFAULT_REMINDER_TIMEZONE,
        verificationStatus: "pending",
        enabled: false,
        otpExpiresAt: requestedAt + started.otp_expires_in_seconds * 1000,
        resendAvailableAt: requestedAt + 60_000,
      };

      if (!saveReminderSubscription(nextStored)) {
        try {
          await deleteCurrentReminderSubscription(started.device_token);
        } catch {
          // The browser cannot safely recover a token it could not store.
        }
        setError("ဤစက်တွင် မသိမ်းနိုင်ပါ။ ထပ်စမ်းပါ။");
        return;
      }

      setStored(nextStored);
      setStatus({
        channel: "email",
        verification_status: "pending",
        enabled: false,
        timezone: DEFAULT_REMINDER_TIMEZONE,
      });
      setOtp("");
      setClockNow(Date.now());
      setOtpExpiresAt(nextStored.otpExpiresAt ?? null);
      setResendAvailableAt(nextStored.resendAvailableAt ?? null);
      setStep("otp");
    } catch (caught) {
      setError(requestErrorMessage(caught, "ကုဒ်မပို့နိုင်ပါ။ ထပ်စမ်းပါ။"));
    } finally {
      setIsBusy(false);
    }
  };

  const handleStartTelegram = async () => {
    if (isBusy) return;
    setIsBusy(true);
    setError("");
    try {
      const started = await startTelegramVerification(DEFAULT_REMINDER_TIMEZONE);
      const nextStored: StoredReminderSubscription = {
        version: 1,
        deviceToken: started.deviceToken,
        channel: "telegram",
        email: "",
        timezone: DEFAULT_REMINDER_TIMEZONE,
        verificationStatus: "pending",
        enabled: false,
      };
      if (!saveReminderSubscription(nextStored)) {
        try {
          await deleteCurrentReminderSubscription(started.deviceToken);
        } catch {
          /* Token could not be stored. */
        }
        setError("ဤစက်တွင် မသိမ်းနိုင်ပါ။ ထပ်စမ်းပါ။");
        return;
      }
      setStored(nextStored);
      setStatus({
        channel: "telegram",
        verification_status: "pending",
        enabled: false,
        timezone: DEFAULT_REMINDER_TIMEZONE,
      });
      setTelegramUrl(started.startUrl);
      setStep("manage");
    } catch (caught) {
      setError(
        caught instanceof ReminderApiError && caught.status === 503
          ? "Telegram ဝန်ဆောင်မှုကို ယခုမရနိုင်သေးပါ။ နောက်မှ ထပ်စမ်းပါ။"
          : requestErrorMessage(caught, "Telegram ချိတ်ဆက်မရပါ။ ထပ်စမ်းပါ။"),
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleRefreshTelegramLink = async () => {
    if (!stored || isBusy) return;
    setIsBusy(true);
    setError("");
    try {
      setTelegramUrl(await refreshTelegramVerification(stored.deviceToken));
    } catch (caught) {
      setError(requestErrorMessage(caught, "Telegram လင့်ခ် မရနိုင်ပါ။ အခြေအနေ ပြန်စစ်ပါ။"));
    } finally {
      setIsBusy(false);
    }
  };

  const handleConfirmOtp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!stored || !/^\d{6}$/u.test(otp) || isBusy) return;

    setIsBusy(true);
    setError("");
    try {
      await confirmEmailVerification(stored.deviceToken, otp);
      const nextStatus: ReminderSubscriptionStatus = {
        channel: "email",
        verification_status: "verified",
        enabled: false,
        timezone: stored.timezone,
      };
      const nextStored: StoredReminderSubscription = {
        ...subscriptionFromStatus(stored, nextStatus),
        otpExpiresAt: undefined,
        resendAvailableAt: undefined,
      };
      saveReminderSubscription(nextStored);
      setStatus(nextStatus);
      setStored(nextStored);
      setOtp("");
      setTelegramUrl(null);
      setOtpExpiresAt(null);
      setResendAvailableAt(null);
      setStep("manage");
      try {
        await updateCurrentReminderSubscription(stored.deviceToken, true);
        const enabledStatus = await readCurrentReminderSubscription(stored.deviceToken);
        const enabledStored = subscriptionFromStatus(nextStored, enabledStatus);
        saveReminderSubscription(enabledStored);
        setStatus(enabledStatus);
        setStored(enabledStored);
        if (!enabledStatus.enabled || enabledStatus.verification_status !== "verified") {
          setError("သတိပေးချက် မဖွင့်နိုင်သေးပါ။ အခြေအနေကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
        }
      } catch {
        setError("အီးမေးလ် အတည်ပြုပြီးပါပြီ။ သတိပေးချက်အခြေအနေကို စစ်ဆေးပြီး လိုအပ်ပါက ထပ်ဖွင့်ပါ။");
      }
    } catch (caught) {
      setError(requestErrorMessage(caught, "အတည်ပြုမရပါ။ ထပ်စမ်းပါ။"));
    } finally {
      setIsBusy(false);
    }
  };

  const handleResendOtp = async () => {
    if (!stored || isBusy || resendSecondsRemaining > 0) return;

    setIsBusy(true);
    setError("");
    try {
      const requestedAt = Date.now();
      const resent = await resendEmailVerification(stored.deviceToken);
      const nextStored: StoredReminderSubscription = {
        ...stored,
        otpExpiresAt: requestedAt + resent.otp_expires_in_seconds * 1000,
        resendAvailableAt: requestedAt + 60_000,
      };
      saveReminderSubscription(nextStored);
      setStored(nextStored);
      setClockNow(Date.now());
      setOtpExpiresAt(nextStored.otpExpiresAt ?? null);
      setResendAvailableAt(nextStored.resendAvailableAt ?? null);
      setOtp("");
    } catch (caught) {
      if (caught instanceof ReminderApiError && caught.status === 429) {
        const retryAfter = caught.retryAfterSeconds ?? 60;
        const retryAt = Date.now() + retryAfter * 1000;
        const nextStored: StoredReminderSubscription = {
          ...stored,
          resendAvailableAt: retryAt,
        };
        saveReminderSubscription(nextStored);
        setStored(nextStored);
        setClockNow(Date.now());
        setResendAvailableAt(retryAt);
        setError("ခဏစောင့်ပြီး ပြန်ပို့ပါ။");
      } else {
        setError(requestErrorMessage(caught, "ကုဒ်ပြန်မပို့နိုင်ပါ။ ထပ်စမ်းပါ။"));
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleToggle = async () => {
    if (!stored || !status || !verified || isBusy || isAutoEnabling) return;

    setIsBusy(true);
    setError("");
    try {
      const nextStatus: ReminderSubscriptionStatus = {
        ...status,
        enabled: !status.enabled,
      };
      await updateCurrentReminderSubscription(stored.deviceToken, nextStatus.enabled);
      const nextStored = subscriptionFromStatus(stored, nextStatus);
      saveReminderSubscription(nextStored);
      setStatus(nextStatus);
      setStored(nextStored);
    } catch (caught) {
      setError(requestErrorMessage(caught, "မပြောင်းနိုင်ပါ။ ထပ်စမ်းပါ။"));
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!stored || isBusy || isAutoEnabling) return;

    setIsBusy(true);
    setError("");
    try {
      await deleteCurrentReminderSubscription(stored.deviceToken);
      if (!clearReminderSubscription()) {
        setError("ဤစက်မှ မဖယ်ရှားနိုင်ပါ။ ထပ်စမ်းပါ။");
        return;
      }
      setStored(null);
      setStatus(null);
      setEmail("");
      setOtp("");
      setTelegramUrl(null);
      setClockNow(Date.now());
      setOtpExpiresAt(null);
      setResendAvailableAt(null);
      setStep("channels");
      setIsOpen(false);
    } catch {
      setError("မဖယ်ရှားနိုင်ပါ။ ထပ်စမ်းပါ။");
    } finally {
      setIsBusy(false);
    }
  };

  const handleRefreshStatus = () => {
    setStatus(null);
    setError("");
    setRefreshVersion((version) => version + 1);
  };

  const handleSwitchChannel = async () => {
    if (!stored || isBusy || isAutoEnabling) return;

    const nextChannel = (status?.channel ?? stored.channel) === "telegram" ? "email" : "telegram";
    setIsBusy(true);
    setError("");
    try {
      await deleteCurrentReminderSubscription(stored.deviceToken);
      if (!clearReminderSubscription()) {
        setError("ဤစက်မှ မဖယ်ရှားနိုင်ပါ။ ထပ်စမ်းပါ။");
        return;
      }
      setStored(null);
      setStatus(null);
      setEmail("");
      setOtp("");
      setTelegramUrl(null);
      setOtpExpiresAt(null);
      setResendAvailableAt(null);
      setStep(nextChannel === "email" ? "email" : "channels");
      if (nextChannel === "telegram") await handleStartTelegram();
    } catch {
      setError("နည်းလမ်း မပြောင်းနိုင်ပါ။ ထပ်စမ်းပါ။");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <section className="mt-5">
      <button
        type="button"
        onClick={openSettings}
        aria-haspopup="dialog"
        className="rounded-card border-border bg-surface text-text hover:bg-subtle focus-visible:outline-primary flex min-h-14 w-full items-center gap-3 border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Bell aria-hidden="true" className="text-tomato size-6 shrink-0" strokeWidth={2.2} />
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] leading-6 font-semibold">နေ့စဉ် သတိပေးချက်</span>
          {verified && status?.enabled && (
            <span className="text-primary block text-[12px] leading-5">ဖွင့်ထားသည်</span>
          )}
        </span>
        <span className="text-primary flex shrink-0 items-center gap-1 text-[13px] font-semibold">
          သတ်မှတ်မည်
          <ChevronRight aria-hidden="true" className="size-4" />
        </span>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent showCloseButton>
          {step === "channels" && (
            <>
              <DialogTitle>သတိပေးချက်နည်းလမ်း</DialogTitle>
              <DialogDescription>ပို့ဆောင်မည့်နည်းလမ်းကို ရွေးပါ။</DialogDescription>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setStep("email");
                  }}
                  className="rounded-card border-primary/20 bg-surface text-text hover:bg-soft-green focus-visible:outline-primary flex min-h-28 flex-col items-center justify-center gap-2 border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Mail aria-hidden="true" className="text-primary size-6" />
                  <span className="text-[14px] font-semibold">Gmail</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartTelegram}
                  disabled={isBusy}
                  className="rounded-card border-primary/20 bg-surface text-text hover:bg-soft-green focus-visible:outline-primary flex min-h-28 flex-col items-center justify-center gap-2 border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                >
                  {isBusy ? (
                    <LoaderCircle
                      aria-hidden="true"
                      className="size-6 animate-spin motion-reduce:animate-none"
                    />
                  ) : (
                    <Send aria-hidden="true" className="text-primary size-6" />
                  )}
                  <span className="text-[14px] font-semibold">
                    {isBusy ? "ချိတ်ဆက်နေသည်…" : "Telegram"}
                  </span>
                </button>
              </div>
            </>
          )}

          {step === "email" && (
            <>
              <Button
                type="button"
                variant="ghost"
                aria-label="နည်းလမ်းရွေးချယ်မှုသို့ ပြန်သွားရန်"
                onClick={() => setStep("channels")}
                className="rounded-input text-muted mb-3 -ml-2 min-h-10 px-2 text-[12px]"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
                နောက်သို့
              </Button>
              <DialogTitle>အီးမေးလ်အတည်ပြုရန်</DialogTitle>
              <DialogDescription>အတည်ပြုကုဒ်ကို သင့်အီးမေးလ်သို့ ပို့ပါမည်။</DialogDescription>
              <form onSubmit={handleStartVerification} className="mt-5 space-y-4">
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
                    className="mt-2 h-12"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isBusy || email.trim().length === 0}
                  aria-busy={isBusy}
                >
                  {isBusy ? (
                    <span role="status" className="inline-flex items-center justify-center gap-2">
                      <LoaderCircle
                        aria-hidden="true"
                        className="size-4 animate-spin motion-reduce:animate-none"
                      />
                      ကုဒ်ပို့နေသည်…
                    </span>
                  ) : (
                    "ကုဒ်ပို့မည်"
                  )}
                </Button>
              </form>
            </>
          )}

          {step === "otp" && stored && (
            <>
              <DialogTitle>ကုဒ်ထည့်ပါ</DialogTitle>
              <DialogDescription className="font-en mt-1 break-all">
                {stored.email}
              </DialogDescription>
              <form onSubmit={handleConfirmOtp} className="mt-5 space-y-4">
                <div>
                  <Label htmlFor="reminder-otp">၆ လုံးကုဒ်</Label>
                  <Input
                    id="reminder-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={otp}
                    onChange={(event) => setOtp(normalizeOtp(event.target.value))}
                    placeholder="000000"
                    required
                    aria-invalid={Boolean(error)}
                    maxLength={6}
                    disabled={isBusy}
                    className="font-en mt-2 h-12 text-center text-[20px] tracking-[0.35em] tabular-nums"
                  />
                </div>
                <div className="text-text/75 flex items-center justify-between gap-3 text-[12px] leading-4">
                  <span>ကုဒ်သက်တမ်း</span>
                  <span
                    className="font-en font-semibold tabular-nums"
                    aria-label={
                      otpSecondsRemaining === null
                        ? "ကုဒ်သက်တမ်း မသိရသေးပါ"
                        : `ကုဒ်သက်တမ်း ${formatSeconds(otpSecondsRemaining)}`
                    }
                  >
                    {otpSecondsRemaining === null ? "—" : formatSeconds(otpSecondsRemaining)}
                  </span>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isBusy || !/^\d{6}$/u.test(otp) || otpSecondsRemaining === 0}
                >
                  {isBusy ? "စစ်ဆေးနေသည်…" : "အတည်ပြုမည်"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleResendOtp}
                  disabled={isBusy || resendSecondsRemaining > 0}
                  className="rounded-input min-h-10 w-full text-[13px]"
                >
                  {resendSecondsRemaining > 0
                    ? `ကုဒ်ပြန်ပို့ရန် · ${formatSeconds(resendSecondsRemaining)}`
                    : "ကုဒ်ပြန်ပို့ရန်"}
                </Button>
              </form>
            </>
          )}

          {step === "manage" && stored && (
            <>
              <DialogTitle>နေ့စဉ် သတိပေးချက်</DialogTitle>
              <DialogDescription className="sr-only">
                ချိတ်ဆက်မှု အတည်ပြုပြီးနောက် နေ့စဉ်သတိပေးချက်ကို အလိုအလျောက် ဖွင့်ပါမည်။
              </DialogDescription>
              <div className="rounded-input border-border bg-subtle mt-4 border px-3 py-3">
                <p className="font-en text-text text-[14px] font-semibold break-all">
                  {(status?.channel ?? stored.channel) === "telegram" ? "Telegram" : stored.email}
                </p>
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-1 text-[12px] leading-4 ${!isChecking && verified && status?.enabled ? "text-primary" : "text-text/75"}`}
                >
                  {isAutoEnabling
                    ? "သတိပေးချက် ဖွင့်နေသည်…"
                    : isChecking
                      ? "စစ်ဆေးနေသည်…"
                      : pending
                        ? status?.channel === "telegram"
                          ? "Telegram ချိတ်ဆက်ရန် လိုအပ်သည်"
                          : "အီးမေးလ်အတည်ပြုရန် လိုအပ်သည်"
                        : status?.enabled
                          ? "နေ့စဉ်သတိပေးချက် ဖွင့်ထားသည်"
                          : verified
                            ? status?.channel === "telegram"
                              ? "Telegram ချိတ်ဆက်ပြီး"
                              : "အီးမေးလ် အတည်ပြုပြီး"
                            : "အခြေအနေ မရနိုင်ပါ"}
                </p>
              </div>
              {pending && status?.channel === "email" && (
                <Button type="button" onClick={() => setStep("otp")} className="mt-4 w-full">
                  ကုဒ်ထည့်မည်
                </Button>
              )}
              {pending && status?.channel === "telegram" && (
                <div className="mt-4 space-y-3">
                  <p className="text-text/80 text-[13px] leading-5">
                    Telegram တွင် Start ကိုနှိပ်ပြီး ဤနေရာသို့ ပြန်လာပါ။ ချိတ်ဆက်ပြီးလျှင် သတိပေးချက် အလိုအလျောက် ဖွင့်ပါမည်။
                  </p>
                  {telegramUrl ? (
                    <Button asChild className="w-full">
                      <a href={telegramUrl} target="_blank" rel="noopener noreferrer">
                        Telegram ဖွင့်မည်
                      </a>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      className="w-full"
                      disabled={isBusy}
                      onClick={handleRefreshTelegramLink}
                    >
                      Telegram လင့်ခ် ရယူမည်
                    </Button>
                  )}
                  {telegramUrl && (
                    <Button
                      type="button"
                      variant="ghost"
                      className="w-full"
                      disabled={isBusy}
                      onClick={handleRefreshTelegramLink}
                    >
                      လင့်ခ်အသစ် ရယူမည်
                    </Button>
                  )}
                </div>
              )}
              {verified && status && (
                <Button
                  type="button"
                  variant={status.enabled ? "outline" : "default"}
                  aria-pressed={status.enabled}
                  onClick={handleToggle}
                  disabled={isBusy || isAutoEnabling}
                  className={`mt-4 w-full ${status.enabled ? "border-danger text-danger-text hover:bg-danger-surface" : ""}`}
                >
                  {isBusy || isAutoEnabling
                    ? "စောင့်ပါ…"
                    : status.enabled
                      ? "သတိပေးချက် ပိတ်မည်"
                      : "နေ့စဉ်သတိပေးချက် ဖွင့်မည်"}
                </Button>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleSwitchChannel}
                  disabled={isBusy || isAutoEnabling || isChecking}
                  className="rounded-input text-primary min-h-10 px-2 text-[12px]"
                >
                  {(status?.channel ?? stored.channel) === "telegram"
                    ? "Gmail သို့ပြောင်းမည်"
                    : "Telegram သို့ပြောင်းမည်"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleDelete}
                  disabled={isBusy || isAutoEnabling}
                  className="rounded-input text-danger-text hover:bg-danger-surface min-h-10 px-2 text-[12px]"
                >
                  ဖယ်ရှားမည်
                </Button>
              </div>
              <p className="text-text/75 mt-1 text-[12px] leading-5">
                နည်းလမ်းပြောင်းလျှင် လက်ရှိချိတ်ဆက်မှုကို ဖယ်ရှားပါမည်။
              </p>
              {((pending && status?.channel === "telegram") || error || !status) && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleRefreshStatus}
                  disabled={isBusy || isAutoEnabling || isChecking}
                  className="rounded-input text-muted mt-1 min-h-10 px-2 text-[12px]"
                >
                  အခြေအနေ ပြန်စစ်မည်
                </Button>
              )}
            </>
          )}

          {error && (
            <p role="alert" className="text-danger-text mt-4 text-[13px] leading-5">
              {error}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
