'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/lib/context/ProfileContext'
import { OnboardingHeader } from '@/components/layout/OnboardingHeader'
import { displayValue } from '@/lib/utils'

function ReviewRow({
  label,
  value,
  editHref,
}: {
  label: string
  value: string
  editHref: string
}) {
  return (
    <div className="flex items-start justify-between py-4 border-b border-warm last:border-b-0">
      <div className="flex-1 min-w-0 pr-4">
        <p className="text-[10px] tracking-label uppercase text-stone font-medium mb-1 font-sans">
          {label}
        </p>
        <p className="text-[14px] text-ink font-sans leading-snug">
          {value}
        </p>
      </div>
      <Link
        href={editHref}
        className="text-[10px] tracking-label uppercase text-stone hover:text-accent transition-colors font-sans flex-shrink-0"
      >
        Edit
      </Link>
    </div>
  )
}

export default function ReviewPage() {
  const router = useRouter()
  const { profile } = useProfile()
  const { body, style, fit } = profile

  function handleFindMyFit() {
    router.push('/results')
  }

  const bodyValues = [
    body.gender,
    body.height && `${body.height}`,
    body.weight && `${body.weight}`,
    body.topSize && `Top ${body.topSize}`,
    body.bottomSize && `Bottom ${body.bottomSize}`,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div className="flex flex-col min-h-screen animate-page-enter">
      <OnboardingHeader step={4} backHref="/onboarding/fit" />

      <div className="flex-1 pb-32 overflow-y-auto">
        <div className="px-6 pt-8 pb-6">
          <h1 className="font-serif text-[2rem] leading-snug text-ink">
            Review.
          </h1>
        </div>

        {/* Body section */}
        <div className="bg-sand px-6 py-5 mb-px">
          <ReviewRow
            label="Body"
            value={bodyValues || 'Not set'}
            editHref="/onboarding/body"
          />
          {body.bodyNotes && (
            <ReviewRow
              label="Notes"
              value={body.bodyNotes}
              editHref="/onboarding/body"
            />
          )}
        </div>

        {/* Style section */}
        <div className="bg-sand px-6 py-5 mb-px">
          {style.clothingTypes && style.clothingTypes.length > 0 && (
            <ReviewRow
              label="Looking for"
              value={style.clothingTypes.join(', ')}
              editHref="/onboarding/style"
            />
          )}
          <ReviewRow
            label="Aesthetic"
            value={style.styles.length > 0 ? style.styles.map(displayValue).join(', ') : 'Not set'}
            editHref="/onboarding/style"
          />
          {style.colors.length > 0 && (
            <ReviewRow
              label="Colors"
              value={style.colors.join(', ')}
              editHref="/onboarding/style"
            />
          )}
          {style.occasions.length > 0 && (
            <ReviewRow
              label="Occasions"
              value={style.occasions.join(', ')}
              editHref="/onboarding/style"
            />
          )}
          <ReviewRow
            label="Budget"
            value={
              style.budgetMin || style.budgetMax
                ? `$${style.budgetMin} to $${style.budgetMax}`
                : 'Not set'
            }
            editHref="/onboarding/style"
          />
        </div>

        {/* Fit section */}
        <div className="bg-sand px-6 py-5">
          <ReviewRow
            label="Fit"
            value={fit.fitType ? displayValue(fit.fitType) : 'Not set'}
            editHref="/onboarding/fit"
          />
          {fit.length && (
            <ReviewRow
              label="Length"
              value={displayValue(fit.length)}
              editHref="/onboarding/fit"
            />
          )}
          {fit.rise && (
            <ReviewRow
              label="Rise"
              value={displayValue(fit.rise)}
              editHref="/onboarding/fit"
            />
          )}
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 pb-10 pt-4 bg-gradient-to-t from-paper via-paper to-transparent">
        <button
          onClick={handleFindMyFit}
          className="w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans hover:opacity-90 transition-opacity"
        >
          Find my fit
        </button>
      </div>
    </div>
  )
}
