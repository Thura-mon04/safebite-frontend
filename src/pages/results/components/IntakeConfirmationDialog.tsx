import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getConsumedCalories, type CalorieBasis } from "@/lib/nutrition";
import { getIntakeForDays, getRecentLocalDays, hasIntakeEntry, localDay, readIntakePlan, readReminderSubscription, saveIntakeEntry, type IntakePlan } from "@/lib/storage";
import { recordReminderIntakeActivity } from "@/services/reminderService.http";

const dismissedScans = new Set<string>();

const basisLabels: Record<CalorieBasis, string> = {
  serving: "တစ်ကြိမ်စာ",
  "100g": "100 g",
  "100ml": "100 ml",
  package: "တစ်ထုပ်",
};

const quantityLabels: Record<CalorieBasis, string> = {
  serving: "စားခဲ့သော အကြိမ်ရေ",
  "100g": "စားခဲ့သော ဂရမ် (g)",
  "100ml": "သောက်ခဲ့သော မီလီလီတာ (ml)",
  package: "စားခဲ့သော အထုပ်ရေ",
};

const parseQuantity = (raw: string): number | null => {
  const normalized = raw.trim().replace(/[၀-၉]/gu, (digit) => String("၀၁၂၃၄၅၆၇၈၉".indexOf(digit)));
  if (!/^(?:\d+)(?:\.\d{1,2})?$/u.test(normalized)) return null;
  const amount = Number(normalized);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

interface IntakeConfirmationDialogProps {
  scanId: string;
  calories: number;
  declaredBasis: CalorieBasis | null;
  target: number | null;
  foodName?: string | null;
  onContinue: () => void;
}

/** A scan is counted only when the user confirms both the basis and portion. */
export const IntakeConfirmationDialog = ({
  scanId, calories, declaredBasis, target, foodName, onContinue,
}: IntakeConfirmationDialogProps) => {
  const [open, setOpen] = useState(() => !hasIntakeEntry(scanId) && !dismissedScans.has(scanId));
  const [basis, setBasis] = useState<CalorieBasis | "">(declaredBasis ?? "");
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");
  const [savedTotal, setSavedTotal] = useState<number | null>(null);
  const [plan] = useState<IntakePlan | null>(() => readIntakePlan());
  const amount = basis ? getConsumedCalories(calories, basis, parseQuantity(quantity) ?? 0) : null;
  const format = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

  const close = () => {
    dismissedScans.add(scanId);
    setOpen(false);
  };

  const confirm = () => {
    if (amount === null || !basis) {
      setError("ပမာဏနှင့် Label ပါ ကယ်လိုရီအခြေခံကို အတည်ပြုပါ။");
      return;
    }
    const day = localDay(new Date());
    const result = saveIntakeEntry({ scanId, day, calories: amount, ...(foodName ? { foodName } : {}) });
    if (result === "unavailable") {
      setError("ဤစက်တွင် မှတ်တမ်း မသိမ်းနိုင်ပါ။ ထပ်စမ်းကြည့်ပါ။");
      return;
    }
    if (result === "duplicate") {
      close();
      return;
    }
    const reminder = readReminderSubscription();
    if (reminder) {
      void recordReminderIntakeActivity(reminder.deviceToken).catch(() => undefined);
    }
    setError("");
    const days = plan === "weekly" ? getRecentLocalDays(7) : [day];
    const totals = getIntakeForDays(days);
    setSavedTotal(totals ? days.reduce((sum, date) => sum + totals[date], 0) : null);
  };

  const periodTarget = target;
  const periodName = plan === "weekly" ? "အပတ်စဉ်" : "နေ့စဉ်";

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!nextOpen) close(); }}>
      <DialogContent onInteractOutside={(event) => event.preventDefault()}>
        <DialogTitle className="pr-4 text-[18px] leading-7 text-text">
          {savedTotal === null ? `${periodName} ကယ်လိုရီမှတ်တမ်းတွင် ထည့်မည်လား။` : "ကယ်လိုရီမှတ်တမ်း သိမ်းပြီးပါပြီ"}
        </DialogTitle>
        <DialogDescription className="mt-2 text-[14px] leading-6 text-text/80">
          {savedTotal === null
            ? "ဤ Label မှ ဖတ်ရသော ကယ်လိုရီကို သင်တကယ်စားခဲ့သော ပမာဏအတွက်သာ မှတ်တမ်းတင်ပါ။"
            : `ဤစက်ပေါ်တွင် ${plan === "weekly" ? "ပြီးခဲ့သည့် ၇ ရက်" : "ယနေ့"} မှတ်တမ်းတင်ထားသော ကယ်လိုရီ စုစုပေါင်း ဖြစ်ပါသည်။`}
        </DialogDescription>
        {savedTotal === null ? (
          <div className="mt-4 space-y-4">
            <p className="text-[14px] font-semibold text-text">Label ပါ ကယ်လိုရီ: {format(calories)} kcal{declaredBasis && ` / ${basisLabels[declaredBasis]}`}</p>
            {!declaredBasis && (
              <div>
                <Label htmlFor="intake-basis">Label ပါ ကယ်လိုရီ အခြေခံ</Label>
                <select
                  id="intake-basis"
                  value={basis}
                  onChange={(event) => { setBasis(event.target.value as CalorieBasis | ""); setError(""); }}
                  className="mt-2 min-h-11 w-full rounded-input border border-border bg-surface px-3 text-[16px] text-text focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <option value="">Label ကိုကြည့်ပြီး ရွေးပါ</option>
                  {Object.entries(basisLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
            )}
            {basis && (
              <div>
                <Label htmlFor="intake-quantity">{quantityLabels[basis]}</Label>
                <Input id="intake-quantity" className="mt-2" type="text" inputMode="decimal" value={quantity}
                  onChange={(event) => { setQuantity(event.target.value); setError(""); }} aria-invalid={quantity.length > 0 && parseQuantity(quantity) === null} />
              </div>
            )}
            {amount !== null && <p className="text-[14px] text-text">မှတ်တမ်းတင်မည့် ပမာဏ: {format(amount)} kcal</p>}
            {error && <p role="alert" className="text-[13px] text-danger-text">{error}</p>}
            <div className="flex gap-3">
              <Button type="button" variant="outline" className="flex-1" onClick={close}>မထည့်ပါ</Button>
              <Button type="button" className="flex-1" onClick={confirm}>ထည့်မည်</Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-[16px] font-semibold text-text">{periodName} မှတ်တမ်း: {format(savedTotal)} kcal</p>
            {periodTarget !== null && (
              <p className="text-[14px] leading-6 text-text/80">
                သတ်မှတ်ချက် {format(periodTarget)} kcal / {plan === "weekly" ? "week" : "day"} · {savedTotal >= periodTarget ? "မှတ်တမ်းတင်ထားသော ပမာဏက သတ်မှတ်ချက်သို့ ရောက်ပါပြီ။" : "မှတ်တမ်းတင်ထားသော ပမာဏက သတ်မှတ်ချက်သို့ မရောက်သေးပါ။"}
              </p>
            )}
            <p className="text-[12px] leading-5 text-text/80">မှတ်တမ်းမတင်ထားသော အစားအစာများ မပါဝင်ပါ။</p>
            <Button type="button" className="w-full" onClick={() => { close(); onContinue(); }}>ဆက်လက်ကြည့်မည်</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
