import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  localDay,
  readReminderSubscription,
  saveIntakeEntry,
} from "@/lib/storage";
import { recordReminderIntakeActivity } from "@/services/reminderService.http";

interface ManualIntakeDialogProps {
  onSaved: () => void;
}

const parseCalories = (value: string): number | null => {
  const normalized = value
    .trim()
    .replace(/[၀-၉]/gu, (digit) => String("၀၁၂၃၄၅၆၇၈၉".indexOf(digit)));
  if (!/^(?:\d+)(?:\.\d{1,2})?$/u.test(normalized)) return null;
  const calories = Number(normalized);
  return Number.isFinite(calories) && calories > 0 ? calories : null;
};

const createManualScanId = (): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `manual-${crypto.randomUUID()}`;
  }
  return `manual-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

export const ManualIntakeDialog = ({ onSaved }: ManualIntakeDialogProps) => {
  const [open, setOpen] = useState(false);
  const [calorieDraft, setCalorieDraft] = useState("");
  const [foodName, setFoodName] = useState("");
  const [error, setError] = useState("");
  const calories = parseCalories(calorieDraft);

  const reset = () => {
    setCalorieDraft("");
    setFoodName("");
    setError("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) reset();
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (calories === null) {
      setError("သုညထက်ကြီးသော ကယ်လိုရီပမာဏကို ထည့်ပါ။");
      return;
    }

    const result = saveIntakeEntry({
      scanId: createManualScanId(),
      day: localDay(new Date()),
      calories,
      foodName: foodName.trim() || "ကိုယ်တိုင်ထည့်ထားသော စားသုံးမှု",
    });
    if (result !== "saved") {
      setError("မှတ်တမ်းကို ဤစက်တွင် မသိမ်းနိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
      return;
    }

    const reminder = readReminderSubscription();
    if (reminder) {
      void recordReminderIntakeActivity(reminder.deviceToken).catch(
        () => undefined,
      );
    }
    handleOpenChange(false);
    onSaved();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="rounded-input border-food-accent/40 bg-food-accent/10 text-text shadow-[0_3px_10px_rgba(201,144,67,0.12)] hover:border-food-accent/60 hover:bg-food-accent/15 hover:shadow-[0_4px_14px_rgba(201,144,67,0.18)]"
        >
          <Plus aria-hidden="true" className="size-4 text-food-accent" />
          ကိုယ်တိုင်ထည့်မည်
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="pr-8 text-[18px] leading-7 text-text">
          စားသုံးမှုကို ကိုယ်တိုင်ထည့်ပါ
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-6 text-text/80">
          ယနေ့ သင်အမှန်တကယ် စားသုံးပြီးသော ကယ်လိုရီပမာဏကို ထည့်ပါ။
        </DialogDescription>
        <form className="mt-4 space-y-4" onSubmit={handleSave}>
          <div>
            <Label htmlFor="manual-intake-calories">ကယ်လိုရီပမာဏ (kcal)</Label>
            <Input
              id="manual-intake-calories"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={calorieDraft}
              onChange={(event) => {
                setCalorieDraft(event.target.value);
                setError("");
              }}
              placeholder="ဥပမာ - 250"
              aria-invalid={calorieDraft.length > 0 && calories === null}
            />
          </div>
          <div>
            <Label htmlFor="manual-intake-name">အစားအစာအမည် (ရွေးချယ်နိုင်သည်)</Label>
            <Input
              id="manual-intake-name"
              type="text"
              autoComplete="off"
              maxLength={80}
              value={foodName}
              onChange={(event) => setFoodName(event.target.value)}
            />
          </div>
          {error && (
            <p role="alert" className="text-[13px] leading-5 text-danger-text">
              {error}
            </p>
          )}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => handleOpenChange(false)}
            >
              ပယ်ဖျက်မည်
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={calories === null}
            >
              သိမ်းမည်
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
