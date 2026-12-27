import { useState, type FormEvent } from "react";
import { LoaderCircle, MessageSquareText } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FeedbackApiError,
  submitFeedback,
  type FeedbackField,
  type FeedbackFieldErrors,
} from "../../../services/feedbackService.http";

export const FeedbackForm = ({
  automatic = false,
  onAutomaticClose,
}: {
  automatic?: boolean;
  onAutomaticClose?: () => void;
}) => {
  const [open, setOpen] = useState(automatic);
  const [showInvitation, setShowInvitation] = useState(automatic);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FeedbackFieldErrors>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);

  const clearFieldError = (field: FeedbackField) => {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setError("");
    setFieldErrors({});
    if (!message.trim()) {
      setFieldErrors({ message: ["သင့်အကြံပြုချက်ကို ဖြည့်ပါ။"] });
      return;
    }
    setBusy(true);
    try {
      await submitFeedback({
        message: message.trim(),
        ...(name.trim() ? { name: name.trim() } : {}),
        ...(email.trim() ? { email: email.trim() } : {}),
      });
      setMessage("");
      setName("");
      setEmail("");
      setSuccess(true);
    } catch (caught) {
      if (caught instanceof FeedbackApiError && caught.status === 422) {
        setFieldErrors(caught.fieldErrors);
        setError("ဖြည့်ထားသော အချက်အလက်များကို စစ်ဆေးပြီး ထပ်ပို့ပါ။");
      } else if (caught instanceof FeedbackApiError && caught.status === 429) {
        setError("ပေးပို့မှုများလွန်းနေပါသည်။ ခဏစောင့်ပြီး ထပ်စမ်းပါ။");
      } else if (caught instanceof FeedbackApiError && caught.status === 502) {
        setError("အကြံပြုချက်ကို ပို့ဆောင်၍ မရပါ။ ထပ်စမ်းပါ။");
      } else if (caught instanceof FeedbackApiError && caught.status === 503) {
        setError("အကြံပြုချက်ပေးပို့မှုကို ယာယီအသုံးပြု၍ မရပါ။ နောက်မှ ထပ်စမ်းပါ။");
      } else {
        setError("ပေးပို့မှုကို အတည်မပြုနိုင်ပါ။ ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်စမ်းပါ။");
      }
    } finally {
      setBusy(false);
    }
  };

  const fieldError = (field: FeedbackField) =>
    fieldErrors[field]?.length ? (
      <div id={`feedback-${field}-error`} className="text-danger-text mt-2 text-[13px] leading-5">
        {fieldErrors[field]?.map((item, index) => (
          <p key={`${index}-${item}`}>{item}</p>
        ))}
      </div>
    ) : null;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (busy) return;
        setOpen(nextOpen);
        if (nextOpen) setSuccess(false);
        if (!nextOpen && automatic) onAutomaticClose?.();
      }}
    >
      {!automatic && (
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label="အကြံပြုချက် ပေးပို့ရန်"
            className="border-primary/20 bg-primary hover:bg-primary/90 focus-visible:outline-primary fixed right-4 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full border text-white shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:right-6"
          >
            <MessageSquareText aria-hidden="true" className="size-6 shrink-0" />
          </button>
        </DialogTrigger>
      )}
      <DialogContent
        showCloseButton={!busy}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        onCloseAutoFocus={
          automatic
            ? (event) => {
                event.preventDefault();
                (
                  document.getElementById("intake-calorie-progress") ??
                  document.getElementById("intake-dashboard-title")
                )?.focus();
              }
            : undefined
        }
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault();
        }}
      >
        <DialogTitle className="pr-12">
          {showInvitation ? "အကြံပြုချက် ပေးပို့လိုပါသလား။" : "အကြံပြုချက် ပေးပို့ရန်"}
        </DialogTitle>
        <DialogDescription className={showInvitation ? "sr-only" : "mt-1 pr-8"}>
          {showInvitation
            ? "ယခု ပေးပို့ရန် သို့မဟုတ် နောက်မှ ပေးပို့ရန် ရွေးချယ်ပါ။"
            : "သင့်အကြံပြုချက်ကို နည်းပညာအဖွဲ့၏ Telegram သို့ တိုက်ရိုက်ပို့မည်ဖြစ်ပြီး backend တွင် သိမ်းဆည်းထားမည် မဟုတ်ပါ။"}
        </DialogDescription>
        {showInvitation ? (
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              className="rounded-input flex-1"
              onClick={() => {
                setShowInvitation(false);
                window.requestAnimationFrame(() =>
                  document.getElementById("feedback-message")?.focus(),
                );
              }}
            >
              ဟုတ်ကဲ့
            </Button>
            <DialogClose asChild>
              <Button type="button" variant="outline" className="rounded-input flex-1">
                နောက်မှပေးမည်
              </Button>
            </DialogClose>
          </div>
        ) : success ? (
          <div
            role="status"
            className="rounded-input bg-soft-green text-text mt-5 p-4 text-[14px] leading-6"
          >
            အကြံပြုချက် ပေးပို့ပြီးပါပြီ။ ကျေးဇူးတင်ပါသည်။
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <Label htmlFor="feedback-message">
                အကြံပြုချက်{" "}
                <span aria-hidden="true" className="text-danger-text">
                  *
                </span>
              </Label>
              <Textarea
                id="feedback-message"
                className="mt-2 min-h-28 focus-visible:outline-2 focus-visible:outline-offset-2"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  clearFieldError("message");
                }}
                required
                maxLength={3000}
                disabled={busy}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "feedback-message-error" : undefined}
              />
              {fieldError("message")}
            </div>
            <div>
              <Label htmlFor="feedback-name">အမည် (optional)</Label>
              <Input
                id="feedback-name"
                className="mt-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearFieldError("name");
                }}
                autoComplete="name"
                maxLength={100}
                disabled={busy}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "feedback-name-error" : undefined}
              />
              {fieldError("name")}
            </div>
            <div>
              <Label htmlFor="feedback-email">အီးမေးလ် (optional)</Label>
              <Input
                id="feedback-email"
                className="mt-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError("email");
                }}
                maxLength={254}
                disabled={busy}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "feedback-email-error" : undefined}
              />
              {fieldError("email")}
            </div>
            {error && <Alert variant="destructive">{error}</Alert>}
            <Button type="submit" className="rounded-input w-full" disabled={busy} aria-busy={busy}>
              {busy ? (
                <span role="status" className="inline-flex items-center gap-2">
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-4 animate-spin motion-reduce:animate-none"
                  />
                  ပို့နေသည်…
                </span>
              ) : (
                "ပေးပို့မည်"
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
