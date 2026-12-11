import { useRef, useState } from 'react'
import { useScan } from '../scanContext'
import type { ScanErrorKind } from '../scanState'
import { ScanStatus } from './ScanStatus'
import { FoodIcon } from '@/components/icons/FoodIcon'
import { ImageIcon } from '@/components/icons/ImageIcon'

export const UploadPanel = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const { state, selectImage } = useScan()
  const [busy, setBusy] = useState(false)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setBusy(true)
    await selectImage(file)
    setBusy(false)
  }

  const error = state.error as ScanErrorKind | null

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] p-5 shadow-[0_12px_28px_rgba(40,122,85,0.07)] sm:p-6">
      <span aria-hidden="true" className="absolute -right-8 -top-8 h-24 w-24 rounded-pill bg-soft-green" />
      <span aria-hidden="true" className="absolute -bottom-12 -left-10 h-28 w-28 rounded-pill bg-[#E2F0D8]/70" />
      <div className="flex items-start justify-between gap-4">
        <div className="relative">
          <p className="text-[13px] font-semibold text-primary">အစားအစာ label</p>
          <h2 className="mt-1 text-[25px] leading-[34px] font-bold text-text">Label ပုံရွေးပါ</h2>
          <p className="mt-2 text-[14px] leading-[22px] text-muted">ပါဝင်ပစ္စည်းတွေကို နားလည်ဖို့ ပုံတစ်ပုံရွေးပါ။</p>
        </div>
        <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><FoodIcon className="h-6 w-6" /></span>
      </div>
      <label htmlFor="scan-image" className="relative mt-5 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-primary/25 bg-white/80 px-4 text-center transition-colors hover:border-primary hover:bg-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
        <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-pill bg-soft-green text-primary"><ImageIcon /></span>
        <span className="mt-2 text-[15px] leading-[22px] font-semibold text-primary">အစားအစာပုံ ရွေးရန်</span>
        <span className="mt-1 text-[13px] leading-[20px] text-muted">JPG, JPEG, PNG, WEBP · 10 MB အထိ</span>
        <input ref={inputRef} id="scan-image" type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" className="sr-only" onChange={(event) => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; void handleFile(file) }} disabled={busy} aria-busy={busy} />
      </label>
      {busy && (
        <p role="status" className="sr-only">
          ပုံကို စစ်ဆေးနေပါသည်…
        </p>
      )}
      {error && <ScanStatus error={error} details={state.errorDetails} retryAfter={state.retryAfter} />}
    </section>
  )
}
