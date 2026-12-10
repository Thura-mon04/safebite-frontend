import { useEffect, useState } from 'react'

const stages = ['ပုံကို ပြင်ဆင်နေသည်', 'Label ကို ဖတ်နေသည်', 'အချက်အလက်များကို စုစည်းနေသည်']

export const AnalysisLoading = () => {
  const [currentStage, setCurrentStage] = useState(0)

  useEffect(() => {
    const firstStep = window.setTimeout(() => setCurrentStage(1), 360)
    const secondStep = window.setTimeout(() => setCurrentStage(2), 720)
    return () => {
      window.clearTimeout(firstStep)
      window.clearTimeout(secondStep)
    }
  }, [])

  return (
    <section aria-live="polite" role="status" className="relative overflow-hidden rounded-[28px] border border-[#DCEBE1] bg-[#F0F8F0] p-5 shadow-[0_12px_28px_rgba(40,122,85,0.07)] sm:p-6">
      <span aria-hidden="true" className="absolute -right-10 -top-12 h-32 w-32 rounded-pill bg-white/60" />
      <div className="relative text-center">
        <div aria-hidden="true" className="relative mx-auto flex h-28 w-32 items-center justify-center">
          <span className="absolute h-24 w-24 rounded-pill bg-[#E0F0D6]" />
          <span className="absolute h-20 w-20 animate-pulse rounded-pill border-[8px] border-white bg-[#F8F5EA] motion-reduce:animate-none" />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-pill bg-white text-primary shadow-sm"><FoodIcon /></span>
          <span className="absolute right-1 top-1 h-3 w-3 animate-bounce rounded-pill bg-food-accent/70 motion-reduce:animate-none" />
        </div>
        <p className="text-[13px] font-semibold leading-[20px] text-primary">ခဏစောင့်ပါ</p>
        <h2 className="mt-1 text-[23px] font-bold leading-[32px] text-text">Label ကို ဖတ်နေပါတယ်</h2>
        <p className="mt-2 text-[14px] leading-[22px] text-muted">ပုံထဲက စာသားကို စုစည်းပြီး ပြန်စစ်နိုင်အောင် ပြင်ဆင်နေပါတယ်။</p>
      </div>
      <div className="relative mt-5 grid gap-2 sm:grid-cols-3">
        {stages.map((stage, index) => {
          const completed = index < currentStage
          const active = index === currentStage
          return <div key={stage} aria-current={active ? 'step' : undefined} className={`flex items-center gap-2 rounded-[13px] px-3 py-2.5 text-left text-[12px] leading-[18px] ${active ? 'bg-white font-semibold text-primary shadow-sm' : completed ? 'bg-soft-green/70 text-primary' : 'bg-white/55 text-muted'}`}><span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-pill text-[11px] font-bold ${active ? 'bg-soft-green text-primary' : completed ? 'bg-primary text-white' : 'bg-white text-muted'}`}>{completed ? <StepCheck /> : active ? <span className="h-2 w-2 animate-pulse rounded-pill bg-primary motion-reduce:animate-none" /> : index + 1}</span><span>{stage}</span></div>
        })}
      </div>
    </section>
  )
}

const FoodIcon = () => {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 14c0-4 3.5-7 8-7s8 3 8 7" /><path strokeLinecap="round" d="M4 14h16M6 17h12M8 20h8" /><path d="M12 7c-1.5-2.5-.2-4.1 1.4-4.8.9 1.8.3 3.6-1.4 4.8Z" /></svg>
}

const StepCheck = () => {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="m3 8 3 3 7-7" /></svg>
}
