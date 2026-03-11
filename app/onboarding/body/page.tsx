'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/lib/context/ProfileContext'
import { OnboardingHeader } from '@/components/layout/OnboardingHeader'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { Input, Textarea, SelectInput } from '@/components/ui/Input'
import { BodyProfile, Gender } from '@/lib/types'

const TOP_SIZES = [
  { value: 'XS', label: 'XS' },
  { value: 'S', label: 'S' },
  { value: 'M', label: 'M' },
  { value: 'L', label: 'L' },
  { value: 'XL', label: 'XL' },
  { value: 'XXL', label: 'XXL' },
]

const BOTTOM_SIZES = [
  { value: '24', label: '24' },
  { value: '25', label: '25' },
  { value: '26', label: '26' },
  { value: '27', label: '27' },
  { value: '28', label: '28' },
  { value: '29', label: '29' },
  { value: '30', label: '30' },
  { value: '31', label: '31' },
  { value: '32', label: '32' },
  { value: '33', label: '33' },
  { value: '34', label: '34' },
  { value: '36', label: '36' },
  { value: 'XS', label: 'XS' },
  { value: 'S', label: 'S' },
  { value: 'M', label: 'M' },
  { value: 'L', label: 'L' },
  { value: 'XL', label: 'XL' },
]

const GENDER_OPTIONS = [
  { value: 'women' as Gender, label: 'Women' },
  { value: 'men' as Gender, label: 'Men' },
  { value: 'unisex' as Gender, label: 'All' },
]

export default function BodyPage() {
  const router = useRouter()
  const { profile, setBody } = useProfile()

  const [form, setForm] = useState<BodyProfile>({
    gender: '',
    height: '',
    weight: '',
    topSize: '',
    bottomSize: '',
    bodyNotes: '',
  })

  // Pre-fill saved values
  useEffect(() => {
    if (profile.body.gender) {
      setForm(profile.body)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const isValid = !!form.gender

  function handleContinue() {
    setBody(form)
    router.push('/onboarding/style')
  }

  return (
    <div className="flex flex-col min-h-screen animate-page-enter">
      <OnboardingHeader step={1} backHref="/" />

      <div className="flex-1 pb-32 overflow-y-auto">
        <div className="px-6 pt-8 pb-6">
          <h1 className="font-serif text-[2rem] leading-snug text-ink">
            Your body.
          </h1>
        </div>

        {/* Gender block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <SegmentedControl<Gender>
            options={GENDER_OPTIONS}
            value={form.gender}
            onChange={(v) => setForm((f) => ({ ...f, gender: v }))}
            label="Shop for"
          />
        </div>

        {/* Measurements block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Height"
              placeholder="170 cm"
              value={form.height}
              onChange={(e) => setForm((f) => ({ ...f, height: e.target.value }))}
              inputMode="numeric"
            />
            <Input
              label="Weight"
              placeholder="65 kg"
              value={form.weight}
              onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
              inputMode="numeric"
            />
          </div>
        </div>

        {/* Sizes block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <div className="grid grid-cols-2 gap-6">
            <SelectInput
              label="Top size"
              options={TOP_SIZES}
              value={form.topSize}
              onChange={(e) => setForm((f) => ({ ...f, topSize: e.target.value }))}
            />
            <SelectInput
              label="Bottom size"
              options={BOTTOM_SIZES}
              value={form.bottomSize}
              onChange={(e) =>
                setForm((f) => ({ ...f, bottomSize: e.target.value }))
              }
            />
          </div>
        </div>

        {/* Notes block */}
        <div className="px-6 py-6">
          <Textarea
            label="Body notes (optional)"
            placeholder="Long torso, narrow shoulders, wide hips…"
            value={form.bodyNotes}
            onChange={(e) =>
              setForm((f) => ({ ...f, bodyNotes: e.target.value }))
            }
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
