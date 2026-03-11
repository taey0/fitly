'use client'

import { cn } from '@/lib/utils'

interface ChipProps {
  label: string
  selected: boolean
  onToggle: () => void
  size?: 'default' | 'sm'
}

export function Chip({ label, selected, onToggle, size = 'default' }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'inline-flex items-center justify-center border',
        'font-sans font-medium tracking-label uppercase leading-none',
        // Spring tactile press — compresses on touch, springs back
        'chip-spring',
        size === 'default' ? 'text-[10px] px-4 py-2.5' : 'text-[9px] px-3 py-2',
        selected
          ? 'border-accent bg-accent text-paper'
          : 'border-rule bg-paper text-stone hover:border-accent hover:text-accent'
      )}
    >
      {label}
    </button>
  )
}

interface ChipGroupProps {
  options: { value: string; label: string }[]
  selected: string[]
  onToggle: (value: string) => void
  size?: 'default' | 'sm'
  className?: string
}

export function ChipGroup({ options, selected, onToggle, size = 'default', className }: ChipGroupProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {options.map((opt) => (
        <Chip
          key={opt.value}
          label={opt.label}
          selected={selected.includes(opt.value)}
          onToggle={() => onToggle(opt.value)}
          size={size}
        />
      ))}
    </div>
  )
}
