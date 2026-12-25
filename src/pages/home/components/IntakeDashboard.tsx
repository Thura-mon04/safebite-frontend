import { useReducer } from "react";
import type { ReactNode } from "react";
import { Leaf, PartyPopper, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getSectionSummary } from "@/features/preferences/preferencesState";
import type { PreferencesState } from "@/features/preferences/preferencesState";
import { getIntakeEntries, getIntakeForDays, getRecentLocalDays, type IntakePlan } from "@/lib/storage";
import { ManualIntakeDialog } from "./ManualIntakeDialog";

interface IntakeDashboardProps {
  plan: IntakePlan | null;
  target: number | null;
  preferences: PreferencesState | null;
}

const formatCalories = (value: number): string =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);

const formatDay = (value: string): string => {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("my-MM", { weekday: "short", month: "short", day: "numeric" })
    .format(new Date(year, month - 1, day));
};

const PreferenceNames = ({
  title,
  names,
  icon,
}: {
  title: string;
  names: string[];
  icon: ReactNode;
}) => (
  <div className="min-w-0 rounded-card border border-text/10 bg-surface p-3">
    <div className="flex items-center gap-2 text-[13px] font-semibold text-text">
      <span aria-hidden="true" className="text-primary">{icon}</span>{title}
    </div>
    <p className="mt-2 text-[13px] leading-5 text-text/80">{names.length ? names.join(" · ") : "မရွေးချယ်ရသေးပါ"}</p>
  </div>
);

export const IntakeDashboard = ({ plan, target, preferences }: IntakeDashboardProps) => {
  const now = new Date();
  const today = getRecentLocalDays(1, now)[0];
  const [, refreshRecords] = useReducer((version: number) => version + 1, 0);
  const visibleDays = plan === "weekly"
    ? getRecentLocalDays(7, new Date(`${today}T12:00:00`))
    : [today];
  const totals = getIntakeForDays(visibleDays);
  const total = totals ? visibleDays.reduce((sum, day) => sum + totals[day], 0) : null;
  const entries = getIntakeEntries(visibleDays[0], visibleDays[visibleDays.length - 1]);
  const progress = total !== null && target !== null ? Math.min(100, Math.round((total / target) * 100)) : null;
  const goalReached = total !== null && target !== null && total >= target;
  const allergies = preferences ? getSectionSummary(preferences, "allergies").names : [];
  const habits = preferences
    ? [...getSectionSummary(preferences, "restrictions").names, ...getSectionSummary(preferences, "otherPreferences").names]
    : [];

  return (
    <section aria-labelledby="intake-dashboard-title" className="relative overflow-hidden rounded-panel border border-primary/15 bg-surface p-4 shadow-[0_16px_40px_-32px_rgba(38,51,44,0.45)] sm:p-6">
      <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full border-[18px] border-soft-green/70" />
      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.12em] text-primary">သင့်စားသုံးမှုမှတ်တမ်း</p>
            <h2 id="intake-dashboard-title" className="mt-1 text-[20px] leading-7 font-bold text-text">
              {plan === "weekly" ? "အပတ်စဉ် ကယ်လိုရီမှတ်တမ်း" : plan === "daily" ? "ယနေ့ ကယ်လိုရီမှတ်တမ်း" : "သင့်ကယ်လိုရီမှတ်တမ်းကို စတင်ပါ"}
            </h2>
          </div>
          {plan && <span className="rounded-pill border border-primary/15 bg-soft-green px-3 py-1.5 text-[12px] font-semibold text-primary">{plan === "weekly" ? "ပြီးခဲ့သည့် ၇ ရက်" : "ယနေ့"}</span>}
        </div>

        <div className="mt-4 flex justify-start sm:justify-end">
          <ManualIntakeDialog onSaved={refreshRecords} />
        </div>

        {!plan ? (
          <p className="mt-3 max-w-[58ch] text-[14px] leading-6 text-text/80">
            Settings တွင် နေ့စဉ် သို့မဟုတ် အပတ်စဉ် ပုံစံရွေးပြီး သင်အမှန်တကယ် စားခဲ့သောပမာဏကိုသာ မှတ်တမ်းတင်နိုင်ပါသည်။
          </p>
        ) : (
          <>
            <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <p className="font-en text-[32px] leading-9 font-bold tabular-nums text-text">
                  {total === null ? "—" : formatCalories(total)} <span className="text-[15px] font-semibold">kcal</span>
                </p>
                <p className="mt-1 text-[13px] text-text/80">မှတ်တမ်းတင်ထားသော ပမာဏ</p>
              </div>
              {target !== null && total !== null && (
                <p className="text-[13px] font-semibold text-text sm:text-right">
                  {total >= target ? "သတ်မှတ်ချက်သို့ ရောက်ပါပြီ" : `ကျန်ရှိ ${formatCalories(Math.max(0, target - total))} kcal`}
                  <span className="mt-1 block font-en text-[12px] font-normal text-text/75">of {formatCalories(target)} kcal / {plan === "weekly" ? "week" : "day"}</span>
                </p>
              )}
            </div>
            {target !== null && (
              <div className="mt-3">
                <div
                  role="progressbar"
                  aria-label={plan === "weekly" ? "အပတ်စဉ် ကယ်လိုရီတိုးတက်မှု" : "ယနေ့ ကယ်လိုရီတိုးတက်မှု"}
                  aria-valuemin={0}
                  aria-valuemax={target}
                  aria-valuenow={Math.min(total ?? 0, target)}
                  aria-valuetext={total === null ? "မှတ်တမ်း မဖတ်နိုင်ပါ" : `${formatCalories(total)} of ${formatCalories(target)} kcal`}
                  className="h-3 overflow-hidden rounded-pill bg-subtle"
                >
                  <span
                    className="block h-full rounded-pill transition-[width]"
                    style={{
                      width: `${progress ?? 0}%`,
                      background: "linear-gradient(90deg, #FACC15 0%, #A3C94A 52%, #287A55 100%)",
                    }}
                  />
                </div>
                <p className="mt-1 text-right font-en text-[11px] tabular-nums text-text/75">{progress ?? 0}%</p>
              </div>
            )}
            {goalReached && (
              <div role="status" aria-live="polite" className="mt-4 flex items-center gap-3 rounded-card border border-primary/20 bg-soft-green px-4 py-3 animate-goal-celebration">
                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-surface text-primary">
                  <PartyPopper aria-hidden="true" className="size-5" />
                  <Sparkles aria-hidden="true" className="absolute -right-1 -top-1 size-3.5 text-food-accent animate-goal-sparkle" />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-primary">ဂုဏ်ယူပါတယ်!</p>
                  <p className="text-[13px] leading-5 text-text/80">သင်ရွေးချယ်ထားသော ကယ်လိုရီသတ်မှတ်ချက် ပြည့်မီပါပြီ။</p>
                </div>
              </div>
            )}
            {target === null && (
              <p className="mt-2 text-[13px] leading-5 text-text/80">ကိုယ်ပိုင် ကယ်လိုရီသတ်မှတ်ချက် မထည့်ရသေးပါ။ Settings တွင် သတ်မှတ်နိုင်ပါသည်။</p>
            )}
            <div className="mt-5 border-t border-text/10 pt-4">
              <h3 className="text-[13px] font-semibold text-text">{plan === "weekly" ? "၇ ရက် မှတ်တမ်း" : "ယနေ့ မှတ်တမ်း"}</h3>
              {entries?.length ? (
                <ul className="mt-2 divide-y divide-text/10">
                  {entries.slice(0, plan === "weekly" ? 8 : 5).map((entry, index) => (
                    <li key={`${entry.scanId}-${index}`} className="flex items-center justify-between gap-3 py-2 text-[13px]">
                      <span className="min-w-0 truncate text-text/80">{entry.foodName || "စကင်ဖတ်ထားသော အစားအစာ"}<span className="ml-2 text-[11px] text-text/65">{formatDay(entry.day)}</span></span>
                      <span className="shrink-0 font-en font-semibold tabular-nums text-text">{formatCalories(entry.calories)} kcal</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[13px] text-text/75">ဤကာလအတွင်း အတည်ပြုထားသော မှတ်တမ်း မရှိသေးပါ။</p>
              )}
              <p className="mt-2 text-[11px] leading-4 text-text/70">မှတ်တမ်းမတင်ထားသော အစားအစာများကို စုစုပေါင်းတွင် မထည့်ထားပါ။</p>
            </div>
          </>
        )}

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <PreferenceNames title="ဓာတ်မတည့်မှု" names={allergies} icon={<ShieldCheck className="size-4" />} />
          <PreferenceNames title="စားသောက်ပုံစံ" names={habits} icon={<Leaf className="size-4" />} />
        </div>
        <Button asChild size="lg" className="mt-5 w-full">
          <Link to="/scan">Scan မယ်</Link>
        </Button>
      </div>
    </section>
  );
};
