'use client'

import { cn } from '@/lib/utils'
import { Color } from '@/lib/types'

const COLOR_MAP: Record<Color, string> = {
  black: '#0F0F0F',
  white: '#F5F4F2',
  navy: '#1B2A4A',
  grey: '#8A8A87',
  beige: '#D4C5A9',
  brown: '#6B4226',
  olive: '#5C6326',
  burgundy: '#6D1A2A',
  blue: '#3B6BA5',
  other: 'conic-gradient(red, orange, yellow, green, blue, indigo, violet, red)',
}

const COLOR_LABELS: Record<Color, string> = {
  black: 'Black',
  white: 'White',
  navy: 'Navy',
  grey: 'Grey',
  beige: 'Beige',
  brown: 'Brown',
  olive: 'Olive',
  burgundy: 'Burgundy',
  blue: 'Blue',
  other: 'Other',
}

interface ColorSwatchProps {
  color: Color
  selected: boolean
  onToggle: () => void
}

export function ColorSwatch({ color, selected, onToggle }: ColorSwatchProps) {
  const isWhite = color === 'white'
  const isOther = color === 'other'

  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex flex-col items-center gap-1.5 group"
      title={COLOR_LABELS[color]}
    >
      <span
        className={cn(
          'block w-7 h-7 rounded-full transition-all duration-150',
          isWhite && 'border border-rule',
          selected && 'ring-2 ring-offset-1 ring-accent'
        )}
        style={
          isOther
            ? { background: COLOR_MAP[color] }
            : { backgroundColor: COLOR_MAP[color] }
        }
      />
      <span
        className={cn(
          'text-[9px] uppercase tracking-label font-medium transition-colors',
          selected ? 'text-ink' : 'text-stone group-hover:text-ink'
        )}
      >
        {COLOR_LABELS[color]}
      </span>
    </button>
  )
}

interface ColorSwatchGroupProps {
  colors: Color[]
  selected: Color[]
  onToggle: (color: Color) => void
}

export function ColorSwatchGroup({ colors, selected, onToggle }: ColorSwatchGroupProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {colors.map((c) => (
        <ColorSwatch
          key={c}
          color={c}
          selected={selected.includes(c)}
          onToggle={() => onToggle(c)}
        />
      ))}
    </div>
  )
}
