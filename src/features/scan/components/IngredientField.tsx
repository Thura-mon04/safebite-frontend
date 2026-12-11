import { useId } from 'react'
import type { ReviewedIngredient } from '../scanState'
import { Input } from '@/components/ui/input'

export const IngredientField = ({
  ingredient,
  index,
  onChange,
}: {
  ingredient: ReviewedIngredient
  index: number
  onChange: (id: string, value: string) => void
}) => {
  const labelId = useId()
  const statusId = useId()
  const originalId = useId()
  const explanationId = useId()
  const changed = ingredient.source === 'user-edited'
  const descriptionIds = [
    statusId,
    changed && ingredient.originalValue ? originalId : null,
    ingredient.myanmarExplanation !== undefined ? explanationId : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label className="block rounded-[16px] border border-border bg-background p-3">
      <span className="flex items-center justify-between gap-2 text-[13px] leading-[20px] text-muted">
        <span className="sr-only" id={labelId}>
          ပါဝင်ပစ္စည်း {index + 1}
        </span>
        <span id={statusId}>
          {ingredient.status === 'uncertain' ? 'မသေချာသေးပါ' : 'ဖတ်ထားသောစာသား'}
        </span>
        {changed && <span className="rounded-pill bg-soft-green px-2 py-0.5 text-primary">ပြင်ထားသည်</span>}
      </span>
      <Input
        type="text"
        value={ingredient.value}
        onChange={(event) => onChange(ingredient.id, event.target.value)}
        aria-labelledby={labelId}
        aria-describedby={descriptionIds || undefined}
        className="mt-2"
      />
      {changed && ingredient.originalValue && <span id={originalId} className="mt-1 block text-[12px] leading-[18px] text-muted">မူရင်း: {ingredient.originalValue}</span>}
      {ingredient.myanmarExplanation !== undefined && (
        <span id={explanationId} className="mt-2 block rounded-input bg-soft-green px-3 py-2 text-[13px] leading-[20px] text-text">
          <span className="font-semibold">မြန်မာရှင်းလင်းချက်: </span>
          {ingredient.myanmarExplanation ?? 'မရရှိပါ'}
        </span>
      )}
    </label>
  )
}
