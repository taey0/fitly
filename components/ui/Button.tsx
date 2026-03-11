import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  fullWidth?: boolean
  size?: 'default' | 'sm'
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  size = 'default',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        // Base: no radius, tracked caps, spring press feedback
        'inline-flex items-center justify-center font-sans font-medium tracking-label uppercase',
        'disabled:opacity-30 disabled:cursor-not-allowed',
        'btn-spring', // spring scale on press, opacity fade
        size === 'default' ? 'text-[11px] h-14 px-8' : 'text-[10px] h-10 px-6',
        fullWidth && 'w-full',
        variant === 'primary'   && 'bg-ink text-paper hover:opacity-90',
        variant === 'secondary' && 'bg-transparent border border-ink text-ink hover:bg-ink hover:text-paper transition-colors',
        variant === 'ghost'     && 'bg-transparent text-stone hover:text-ink transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
