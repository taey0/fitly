'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/lib/context/ProfileContext'
import { OnboardingHeader } from '@/components/layout/OnboardingHeader'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { FitProfile, FitType, LengthType, RiseType } from '@/lib/types'
import { cn } from '@/lib/utils'

const FIT_OPTIONS: { value: FitType; label: string; desc: string }[] = [
  {
    value: 'slim',
    label: 'Slim',
    desc: 'Close to the body throughout. No excess fabric.',
  },
  {
    value: 'regular',
    label: 'Regular',
    desc: 'True to size. Comfortable without being loose.',
  },
  {
    value: 'relaxed',
    label: 'Relaxed',
    desc: 'Slightly generous. Easy movement, softer silhouette.',
  },
  {
    value: 'oversized',
    label: 'Oversized',
    desc: 'Intentionally large. Dropped shoulders, wide body.',
  },
]

const LENGTH_OPTIONS: { value: LengthType; label: string }[] = [
  { value: 'cropped', label: 'Cropped' },
  { value: 'regular', label: 'Regular' },
  { value: 'full-length', label: 'Full length' },
]

const RISE_OPTIONS: { value: RiseType; label: string }[] = [
  { value: 'high-rise', label: 'High rise' },
  { value: 'mid-rise', label: 'Mid rise' },
  { value: 'low-rise', label: 'Low rise' },
]

export default function FitPage() {
  const router = useRouter()
  const { profile, setFit } = useProfile()

  const [form, setForm] = useState<FitProfile>({
    fitType: '',
    length: '',
    rise: '',
  })

  useEffect(() => {
    if (profile.fit.fitType) setForm(profile.fit)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const isValid = !!form.fitType

  function handleContinue() {
    setFit(form)
    router.push('/onboarding/review')
  }

  return (
    <div className="flex flex-col min-h-screen animate-page-enter">
      <OnboardingHeader step={3} backHref="/onboarding/style" />

      <div className="flex-1 pb-32 overflow-y-auto">
        <div className="px-6 pt-8 pb-6">
          <h1 className="font-serif text-[2rem] leading-snug text-ink">
            How it should fit.
          </h1>
        </div>

        {/* Fit type block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[10px] tracking-label uppercase text-stone mb-4 font-medium font-sans">
            Fit type
          </p>
          <div className="space-y-2">
            {FIT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, fitType: opt.value }))}
                className={cn(
                  'w-full flex items-start justify-between py-4 px-4 border text-left transition-colors duration-150',
                  form.fitType === opt.value
                    ? 'border-accent bg-accent text-paper'
                    : 'border-rule bg-paper text-ink hover:border-accent'
                )}
              >
                <span
                  className={cn(
                    'text-[13px] font-medium font-sans',
                    form.fitType === opt.value ? 'text-paper' : 'text-ink'
                  )}
                >
                  {opt.label}
                </span>
                <span
                  className={cn(
                    'text-[12px] font-sans ml-4 text-right max-w-[160px] leading-snug',
                    form.fitType === opt.value ? 'text-paper/80' : 'text-stone'
                  )}
                >
                  {opt.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Length block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <SegmentedControl<LengthType>
            options={LENGTH_OPTIONS}
            value={form.length}
            onChange={(v) => setForm((f) => ({ ...f, length: v }))}
            label="Length"
          />
        </div>

        {/* Rise block */}
        <div className="bg-sand px-6 py-6">
          <SegmentedControl<RiseType>
            options={RISE_OPTIONS}
            value={form.rise}
            onChange={(v) => setForm((f) => ({ ...f, rise: v }))}
            label="Rise (for bottoms)"
          />
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 pb-10 pt-4 bg-gradient-to-t from-paper via-paper to-transparent">
        <button
          onClick={handleContinue}
          disabled={!isValid}
          className="w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
