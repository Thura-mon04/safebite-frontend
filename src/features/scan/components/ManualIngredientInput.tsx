import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ManualIngredientInputProps {
  value: string;
  onChange: (value: string) => void;
}

/** Optional manual text entry in the same Soft Green supporting card as Results. */
export const ManualIngredientInput = ({ value, onChange }: ManualIngredientInputProps) => {
  return (
    <section
      aria-labelledby="manual-input-title"
      className="rounded-panel border-primary/15 bg-soft-green/60 border p-4"
    >
      <Label
        htmlFor="manual-ingredients"
        id="manual-input-title"
        className="text-text text-[14px] leading-6 font-semibold"
      >
        ဖတ်မရတဲ့အချက် ကိုယ်တိုင်ထည့်ရန်
      </Label>
      <p className="text-muted mt-0.5 text-[13px] leading-5">
        ထည့်သွင်းသောစာသားကို သင်ထည့်ထားတာအဖြစ် သီးခြားပြပါမည်။
      </p>
      <Textarea
        id="manual-ingredients"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="ဥပမာ - label ပေါ်က ဖတ်ရသောစာသား"
        className="border-primary/15 bg-surface mt-2"
      />
    </section>
  );
};
