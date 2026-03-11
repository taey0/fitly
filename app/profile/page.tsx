'use client'

import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { BottomNav } from '@/components/layout/BottomNav'
import { FitlyLogo } from '@/components/ui/Logo'
import { displayList, displayValue } from '@/lib/utils'

function ProfileSection({
  title,
  children,
  editHref,
}: {
  title: string
  children: React.ReactNode
  editHref: string
}) {
  return (
    <div className="bg-sand mb-px">
      <div className="flex items-center justify-between pt-5 pb-3 px-6">
        <p className="text-[11px] tracking-label uppercase font-medium font-sans text-stone">
          {title}
        </p>
        <Link
          href={editHref}
          className="text-[11px] tracking-label uppercase text-stone hover:text-accent transition-colors font-medium font-sans"
        >
          Edit
        </Link>
      </div>
      <div className="px-6 pb-5">{children}</div>
    </div>
  )
}

function Datum({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="mb-3 last:mb-0">
      <p className="text-[11px] tracking-label uppercase text-stone font-medium font-sans mb-0.5">
        {label}
      </p>
      <p className="text-[14px] text-ink font-sans">
        {value || 'Not set'}
      </p>
    </div>
  )
}

export default function ProfilePage() {
  const { profile, resetProfile, hasCompletedOnboarding, isHydrated } =
    useProfile()
  const { body, style, fit } = profile

  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-4 h-4 border border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!hasCompletedOnboarding) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center pb-24">
        <p className="font-serif text-[1.8rem] leading-snug text-ink mb-4">
          No profile yet.
        </p>
        <p className="text-[14px] text-stone leading-relaxed mb-8 max-w-[240px]">
          Complete the onboarding to build your profile.
        </p>
        <Link
          href="/onboarding/body"
          className="flex items-center justify-center w-full max-w-[280px] h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans"
        >
          Create my profile
        </Link>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pb-24 animate-page-enter">
      {/* Header */}
      <header className="px-6 pt-8 pb-6 border-b border-rule">
        <FitlyLogo />
        <h1 className="font-serif text-[2rem] leading-snug text-ink mt-5">My profile.</h1>
        <p className="text-[13px] text-stone mt-1">
          Saved locally on this device.
        </p>
      </header>

      {/* Body */}
      <ProfileSection title="Body" editHref="/onboarding/body">
        <div className="grid grid-cols-2 gap-x-6">
          <Datum label="Gender" value={body.gender} />
          <Datum label="Height" value={body.height ? `${body.height} cm` : ''} />
          <Datum label="Weight" value={body.weight ? `${body.weight} kg` : ''} />
          <Datum label="Top size" value={body.topSize} />
          <Datum label="Bottom size" value={body.bottomSize} />
        </div>
        {body.bodyNotes && (
          <div className="mt-4 pt-4 border-t border-warm">
            <Datum label="Notes" value={body.bodyNotes} />
          </div>
        )}
      </ProfileSection>

      {/* Style */}
      <ProfileSection title="Style" editHref="/onboarding/style">
        {style.clothingTypes && style.clothingTypes.length > 0 && (
          <Datum label="Looking for" value={style.clothingTypes.join(', ')} />
        )}
        <Datum label="Aesthetic" value={displayList(style.styles)} />
        <Datum label="Colors" value={style.colors.join(', ')} />
        <Datum label="Materials" value={style.materials.join(', ')} />
        <Datum label="Occasions" value={style.occasions.join(', ')} />
        <Datum
          label="Budget"
          value={
            style.budgetMin || style.budgetMax
              ? `$${style.budgetMin} to $${style.budgetMax}`
              : ''
          }
        />
      </ProfileSection>

      {/* Fit */}
      <ProfileSection title="Fit" editHref="/onboarding/fit">
        <Datum label="Fit type" value={displayValue(fit.fitType)} />
        {fit.length && <Datum label="Length" value={displayValue(fit.length)} />}
        {fit.rise && <Datum label="Rise" value={displayValue(fit.rise)} />}
      </ProfileSection>

      {/* Actions */}
      <div className="px-6 py-8 space-y-3">
        <Link
          href="/results"
          className="flex items-center justify-center w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans hover:opacity-90 transition-opacity"
        >
          View my results
        </Link>
        <Link
          href="/onboarding/body"
          className="flex items-center justify-center w-full h-14 border border-rule text-ink text-[11px] tracking-label uppercase font-medium font-sans hover:border-ink transition-colors"
        >
          Update profile
        </Link>
        <button
          onClick={resetProfile}
          className="w-full h-10 text-[10px] tracking-label uppercase text-stone hover:text-ink transition-colors font-medium font-sans"
        >
          Reset profile
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
