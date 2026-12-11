export const ResultStat = ({ value, label, tone }: { value: number; label: string; tone: 'green' | 'subtle' | 'background' }) => {
  const surface = tone === 'green' ? 'bg-soft-green text-primary' : tone === 'subtle' ? 'bg-subtle text-text' : 'bg-background text-text'
  return <div className={`rounded-input px-2 py-2.5 text-center ${surface}`}><p className="text-[20px] font-bold leading-[28px]">{value}</p><p className="mt-0.5 text-[12px] font-semibold leading-[18px]">{label}</p></div>
}
