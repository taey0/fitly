'use client'

import Link from 'next/link'
import { FitlyLogo } from '@/components/ui/Logo'
import { ProgressBar } from '@/components/ui/ProgressBar'

const STEP_LABELS = ['Body', 'Style', 'Fit', 'Review']

interface OnboardingHeaderProps {
  step: number // 1-indexed
  total?: number
  backHref?: string
}

// Minimal step header for onboarding screens
// Shows: step label, step count, progress bar
export function OnboardingHeader({
  step,
  total = 4,
  backHref,
}: OnboardingHeaderProps) {
  return (
    <div>
      <div className="flex items-center justify-between px-6 pt-8 pb-5">
        <div className="flex items-center gap-4">
          {backHref ? (
            <Link
              href={backHref}
              className="text-[10px] tracking-label uppercase text-stone hover:text-ink transition-colors"
            >
              ← Back
            </Link>
          ) : (
            <FitlyLogo size="sm" />
          )}
        </div>
        <span className="text-[10px] tracking-label text-stone font-medium">
          {String(step).padStart(2, '0')} / {String(total).padStart(2, '0')}&ensp;
          <span className="text-stone/60">{STEP_LABELS[step - 1]}</span>
        </span>
      </div>
      <ProgressBar step={step} total={total} />
    </div>
  )
}
