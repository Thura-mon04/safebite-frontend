interface ManualIngredientInputProps {
  value: string
  onChange: (value: string) => void
}

export function ManualIngredientInput({ value, onChange }: ManualIngredientInputProps) {
  return (
    <section className="rounded-[22px] border border-[#EEDDBD] bg-[#FFF9EE] p-5 sm:p-6">
      <p className="text-[13px] font-semibold text-food-accent">မဖတ်ရသေးရင်</p>
      <h2 className="mt-1 text-[20px] leading-[28px] font-bold text-text">ဖတ်မရတဲ့စာသားရှိပါသလား။</h2>
      <p className="mt-2 text-[14px] leading-[22px] text-muted">သင်သိထားတဲ့စာသားကို ထည့်နိုင်ပါတယ်။ ဒီစာသားက သင်ထည့်ထားတာဖြစ်ကြောင်း သီးခြားပြထားပါမယ်။</p>
      <label htmlFor="manual-ingredients" className="sr-only">ကိုယ်တိုင်ထည့်သော ပါဝင်ပစ္စည်းစာသား</label>
      <textarea id="manual-ingredients" value={value} onChange={(event) => onChange(event.target.value)} rows={4} placeholder="ဥပမာ - label ပေါ်က ဖတ်ရသောစာသား" className="mt-4 w-full resize-y rounded-input border border-border bg-background px-3 py-3 text-[16px] leading-[26px] text-text placeholder:text-muted focus-visible:outline-2 focus-visible:outline-primary" />
    </section>
  )
}
