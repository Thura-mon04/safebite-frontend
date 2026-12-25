import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle,
} from "@/components/ui/dialog";
import { type CalorieBasis } from "@/lib/nutrition";
import { hasIntakeEntry, localDay, readIntakePlan, readReminderSubscription, saveIntakeEntry } from "@/lib/storage";
import { recordReminderIntakeActivity } from "@/services/reminderService.http";

const dismissedScans = new Set<string>();

const basisLabels: Record<CalorieBasis, string> = {
  serving: "တစ်ကြိမ်စာ",
  "100g": "100 g",
  "100ml": "100 ml",
  package: "တစ်ထုပ်",
};

interface IntakeConfirmationDialogProps {
  scanId: string;
  calories: number;
  declaredBasis: CalorieBasis | null;
  foodName?: string | null;
}

/** Save the displayed label amount only after the user confirms it. */
export const IntakeConfirmationDialog = ({
  scanId, calories, declaredBasis, foodName,
}: IntakeConfirmationDialogProps) => {
  const [open, setOpen] = useState(() => !hasIntakeEntry(scanId) && !dismissedScans.has(scanId));
  const [error, setError] = useState("");
  const [plan] = useState(readIntakePlan);
  const periodName = plan === "weekly" ? "အပတ်စဉ်" : "နေ့စဉ်";
  const formattedCalories = new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 }).format(calories);

  const close = () => {
    dismissedScans.add(scanId);
    setOpen(false);
  };

  const confirm = () => {
    const result = saveIntakeEntry({
      scanId,
      day: localDay(new Date()),
      calories,
      ...(foodName ? { foodName } : {}),
    });
    if (result === "unavailable") {
      setError("ဤစက်တွင် မှတ်တမ်း မသိမ်းနိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
      return;
    }
    if (result === "saved") {
      const reminder = readReminderSubscription();
      if (reminder) {
        void recordReminderIntakeActivity(reminder.deviceToken).catch(() => undefined);
      }
    }
    close();
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!nextOpen) close(); }}>
      <DialogContent onInteractOutside={(event) => event.preventDefault()}>
        <DialogTitle className="pr-4 text-[18px] leading-7 text-text">
          {periodName} ကယ်လိုရီမှတ်တမ်းတွင် ထည့်မည်လား။
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-6 text-text/80">
          အတည်ပြုပါက ဤကယ်လိုရီပမာဏကို သင့်ကယ်လိုရီရည်မှန်းချက်တွင် မှတ်တမ်းတင်ပါမည်။ သင်အမှန်တကယ် စားသုံးခဲ့သော ပမာဏနှင့် ကိုက်ညီကြောင်း စစ်ဆေးပါ။
        </DialogDescription>
        <div className="mt-4 space-y-4">
          <p className="text-[14px] font-semibold text-text">
            Label ပါ ကယ်လိုရီ: {formattedCalories} kcal{declaredBasis && ` / ${basisLabels[declaredBasis]}`}
          </p>
          {!declaredBasis && <p className="text-[13px] leading-5 text-text/80">Label ပါ ကယ်လိုရီအခြေခံကို မသိရှိပါ။ Label တွင် စစ်ဆေးပါ။</p>}
          {error && <p role="alert" className="text-[13px] text-danger-text">{error}</p>}
          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1" onClick={close}>မထည့်ပါ</Button>
            <Button type="button" className="flex-1" onClick={confirm}>အတည်ပြုမည်</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
