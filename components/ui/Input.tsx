'use client'

import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
}

export function Input({ label, hint, className, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className={cn('group', className)}>
      <label htmlFor={inputId} className="block text-[10px] tracking-label uppercase text-stone mb-2 font-medium font-sans">
        {label}
      </label>
      <input
        id={inputId}
        className="w-full bg-transparent border-0 border-b border-rule text-[15px] text-ink placeholder-stone/40 pb-2.5 pt-0 outline-none focus:border-accent transition-colors duration-150 font-sans"
        {...props}
      />
      {hint && <p className="mt-1.5 text-[11px] text-stone/60">{hint}</p>}
    </div>
  )
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
}

export function Textarea({ label, hint, className, id, ...props }: TextareaProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className={cn('group', className)}>
      <label htmlFor={inputId} className="block text-[10px] tracking-label uppercase text-stone mb-2 font-medium font-sans">
        {label}
      </label>
      <textarea
        id={inputId}
        rows={3}
        className="w-full bg-transparent border-0 border-b border-rule text-[15px] text-ink placeholder-stone/40 pb-2.5 pt-0 outline-none resize-none focus:border-accent transition-colors duration-150 font-sans leading-relaxed"
        {...props}
      />
      {hint && <p className="mt-1.5 text-[11px] text-stone/60">{hint}</p>}
    </div>
  )
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: { value: string; label: string }[]
  hint?: string
}

export function SelectInput({ label, options, hint, className, id, ...props }: SelectInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className={cn('group', className)}>
      <label htmlFor={inputId} className="block text-[10px] tracking-label uppercase text-stone mb-2 font-medium font-sans">
        {label}
      </label>
      <select
        id={inputId}
        className="w-full bg-transparent border-0 border-b border-rule text-[15px] text-ink pb-2.5 pt-0 outline-none appearance-none focus:border-accent transition-colors duration-150 font-sans cursor-pointer"
        {...props}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {hint && <p className="mt-1.5 text-[11px] text-stone/60">{hint}</p>}
    </div>
  )
}
