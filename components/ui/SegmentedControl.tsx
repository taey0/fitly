'use client'

import { cn } from '@/lib/utils'

interface Option<T extends string> { value: T; label: string }

interface SegmentedControlProps<T extends string> {
  options: Option<T>[]
  value: T | ''
  onChange: (value: T) => void
  label?: string
}

export function SegmentedControl<T extends string>({ options, value, onChange, label }: SegmentedControlProps<T>) {
  return (
    <div>
      {label && (
        <p className="text-[10px] tracking-label uppercase text-stone mb-2.5 font-medium font-sans">
          {label}
        </p>
      )}
      <div className="flex border border-rule overflow-hidden bg-paper">
        {options.map((opt, i) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex-1 py-3 text-[11px] font-medium tracking-label uppercase transition-colors duration-150 font-sans',
              i !== 0 && 'border-l border-rule',
              value === opt.value
                ? 'bg-accent text-paper border-accent'
                : 'bg-transparent text-stone hover:text-accent'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
