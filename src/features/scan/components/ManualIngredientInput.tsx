import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TextIcon } from "@/components/icons/TextIcon";

interface ManualIngredientInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const ManualIngredientInput = ({
  value,
  onChange,
}: ManualIngredientInputProps) => {
  return (
    <section
      aria-labelledby="manual-input-title"
      className="rounded-card border border-border bg-surface p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-soft-green text-primary"
        >
          <TextIcon />
        </span>
        <div>
          <p className="text-[13px] font-semibold text-primary">မဖတ်ရသေးရင်</p>
          <h2
            id="manual-input-title"
            className="mt-1 text-[20px] leading-7 font-bold text-text"
          >
            ဖတ်မရတဲ့စာသားရှိပါသလား။
          </h2>
        </div>
      </div>
      <p className="mt-3 text-[14px] leading-5.5 text-muted">
        သင်သိထားတဲ့စာသားကို ထည့်နိုင်ပါတယ်။ ဒီစာသားက သင်ထည့်ထားတာဖြစ်ကြောင်း သီးခြားပြထားပါမယ်။
      </p>
      <Label htmlFor="manual-ingredients" className="sr-only">
        ကိုယ်တိုင်ထည့်သော ပါဝင်ပစ္စည်းစာသား
      </Label>
      <Textarea
        id="manual-ingredients"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        placeholder="ဥပမာ - label ပေါ်က ဖတ်ရသောစာသား"
        className="mt-4"
      />
    </section>
  );
};
