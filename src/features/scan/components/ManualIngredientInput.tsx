import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ManualIngredientInputProps {
  value: string;
  onChange: (value: string) => void;
}

/** Optional manual text entry, kept as a quiet paper section. */
export const ManualIngredientInput = ({
  value,
  onChange,
}: ManualIngredientInputProps) => {
  return (
    <section
      aria-labelledby="manual-input-title"
      className="border-t border-text/10 pt-5"
    >
      <p className="text-[13px] leading-5 font-semibold text-primary">
        မဖတ်ရသေးရင်
      </p>
      <h2
        id="manual-input-title"
        className="mt-1 text-[18px] leading-7 font-bold text-text"
      >
        ဖတ်မရတဲ့စာသားရှိပါသလား။
      </h2>
      <p className="mt-1 text-[13px] leading-5 text-muted">
        သင်သိထားတဲ့စာသားကို ထည့်နိုင်ပါတယ်။ ဒီစာသားက သင်ထည့်ထားတာဖြစ်ကြောင်း
        သီးခြားပြထားပါမယ်။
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
        className="mt-3 border-text/15 bg-surface"
      />
    </section>
  );
};
