// 1px editorial progress line — minimal, non-decorative
export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100)

  return (
    <div className="w-full h-px bg-rule overflow-hidden">
      <div
        className="h-full bg-accent transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
