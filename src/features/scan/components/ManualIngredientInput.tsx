import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ManualIngredientInputProps {
  value: string;
  onChange: (value: string) => void;
}

/** Optional manual text entry in the same Soft Green supporting card as Results. */
export const ManualIngredientInput = ({
  value,
  onChange,
}: ManualIngredientInputProps) => {
  return (
    <section
      aria-labelledby="manual-input-title"
      className="rounded-panel border border-primary/15 bg-soft-green/60 p-4"
    >
      <Label
        htmlFor="manual-ingredients"
        id="manual-input-title"
        className="text-[14px] leading-6 font-semibold text-text"
      >
        ဖတ်မရတဲ့အချက် ကိုယ်တိုင်ထည့်ရန်
      </Label>
      <p className="mt-0.5 text-[13px] leading-5 text-muted">
        ထည့်သွင်းသောစာသားကို သင်ထည့်ထားတာအဖြစ် သီးခြားပြပါမည်။
      </p>
      <Textarea
        id="manual-ingredients"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="ဥပမာ - label ပေါ်က ဖတ်ရသောစာသား"
        className="mt-2 border-primary/15 bg-surface"
      />
    </section>
  );
};
