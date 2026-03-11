// 1px editorial progress line — spring fill on step advance
export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100)

  return (
    <div className="w-full h-px bg-rule overflow-hidden">
      <div
        className="h-full bg-accent"
        style={{
          width: `${pct}%`,
          transition: 'width 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      />
    </div>
  )
}
