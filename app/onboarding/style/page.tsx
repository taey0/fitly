'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/lib/context/ProfileContext'
import { OnboardingHeader } from '@/components/layout/OnboardingHeader'
import { ChipGroup } from '@/components/ui/Chip'
import { ColorSwatchGroup } from '@/components/ui/ColorSwatch'
import { StyleProfile, StyleCategory, Color, Material, Occasion, ClothingType } from '@/lib/types'

const CLOTHING_OPTIONS: { value: ClothingType; label: string }[] = [
  { value: 'tshirt', label: 'T-shirt' },
  { value: 'shirt', label: 'Shirt' },
  { value: 'sweater', label: 'Sweater' },
  { value: 'jacket', label: 'Jacket' },
  { value: 'coat', label: 'Coat' },
  { value: 'dress', label: 'Dress' },
  { value: 'skirt', label: 'Skirt' },
  { value: 'trousers', label: 'Trousers' },
  { value: 'shorts', label: 'Shorts' },
  { value: 'jeans', label: 'Jeans' },
  { value: 'jumpsuit', label: 'Jumpsuit' },
]

const STYLE_OPTIONS: { value: StyleCategory; label: string }[] = [
  { value: 'minimal', label: 'Minimal' },
  { value: 'elegant', label: 'Elegant' },
  { value: 'relaxed', label: 'Relaxed' },
  { value: 'sporty', label: 'Sporty' },
  { value: 'feminine', label: 'Feminine' },
  { value: 'structured', label: 'Structured' },
  { value: 'contemporary', label: 'Contemporary' },
  { value: 'street-inspired', label: 'Street' },
  { value: 'soft-classic', label: 'Soft classic' },
  { value: 'clean-casual', label: 'Clean casual' },
]

const ALL_COLORS: Color[] = [
  'black', 'white', 'navy', 'grey', 'beige', 'brown', 'olive', 'burgundy', 'blue', 'other',
]

const MATERIAL_OPTIONS: { value: Material; label: string }[] = [
  { value: 'cotton', label: 'Cotton' },
  { value: 'linen', label: 'Linen' },
  { value: 'wool', label: 'Wool' },
  { value: 'silk', label: 'Silk' },
  { value: 'denim', label: 'Denim' },
  { value: 'synthetic', label: 'Synthetic' },
  { value: 'leather', label: 'Leather' },
]

const OCCASION_OPTIONS: { value: Occasion; label: string }[] = [
  { value: 'everyday', label: 'Everyday' },
  { value: 'office', label: 'Office' },
  { value: 'weekend', label: 'Weekend' },
  { value: 'evening', label: 'Evening' },
  { value: 'athletic', label: 'Athletic' },
  { value: 'travel', label: 'Travel' },
]

function toggle<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((v) => v !== item) : [...arr, item]
}

export default function StylePage() {
  const router = useRouter()
  const { profile, setStyle } = useProfile()

  const [form, setForm] = useState<StyleProfile>({
    clothingTypes: [],
    styles: [],
    colors: [],
    materials: [],
    occasions: [],
    budgetMin: 50,
    budgetMax: 400,
  })

  useEffect(() => {
    if (profile.style.styles.length > 0) {
      setForm(profile.style)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const isValid = form.clothingTypes.length > 0 && form.styles.length > 0

  function handleContinue() {
    setStyle(form)
    router.push('/onboarding/fit')
  }

  return (
    <div className="flex flex-col min-h-screen animate-page-enter">
      <OnboardingHeader step={2} backHref="/onboarding/body" />

      <div className="flex-1 pb-32 overflow-y-auto">
        <div className="px-6 pt-8 pb-6">
          <h1 className="font-serif text-[2rem] leading-snug text-ink">
            Your style.
          </h1>
        </div>

        {/* Clothing type block — most prominent, first */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[11px] tracking-label uppercase text-stone mb-1 font-medium font-sans">
            What are you looking for?
          </p>
          <p className="text-[12px] text-stone mb-4">Select all that apply</p>
          <ChipGroup
            options={CLOTHING_OPTIONS}
            selected={form.clothingTypes}
            onToggle={(v) =>
              setForm((f) => ({ ...f, clothingTypes: toggle(f.clothingTypes, v as ClothingType) }))
            }
          />
        </div>

        {/* Aesthetic block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[11px] tracking-label uppercase text-stone mb-4 font-medium font-sans">
            Aesthetic
          </p>
          <ChipGroup
            options={STYLE_OPTIONS}
            selected={form.styles}
            onToggle={(v) =>
              setForm((f) => ({ ...f, styles: toggle(f.styles, v as StyleCategory) }))
            }
          />
        </div>

        {/* Colors block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[11px] tracking-label uppercase text-stone mb-4 font-medium font-sans">
            Colors
          </p>
          <ColorSwatchGroup
            colors={ALL_COLORS}
            selected={form.colors}
            onToggle={(c) =>
              setForm((f) => ({ ...f, colors: toggle(f.colors, c) }))
            }
          />
        </div>

        {/* Materials block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[11px] tracking-label uppercase text-stone mb-4 font-medium font-sans">
            Materials
          </p>
          <ChipGroup
            options={MATERIAL_OPTIONS}
            selected={form.materials}
            onToggle={(v) =>
              setForm((f) => ({ ...f, materials: toggle(f.materials, v as Material) }))
            }
            size="sm"
          />
        </div>

        {/* Occasions block */}
        <div className="bg-sand px-6 py-6 mb-px">
          <p className="text-[11px] tracking-label uppercase text-stone mb-4 font-medium font-sans">
            Occasions
          </p>
          <ChipGroup
            options={OCCASION_OPTIONS}
            selected={form.occasions}
            onToggle={(v) =>
              setForm((f) => ({
                ...f,
                occasions: toggle(f.occasions, v as Occasion),
              }))
            }
            size="sm"
          />
        </div>

        {/* Budget block */}
        <div className="px-6 py-6">
          <p className="text-[11px] tracking-label uppercase text-stone mb-5 font-medium font-sans">
            Budget per item
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] tracking-label uppercase text-stone mb-2 font-medium font-sans">
                Min ($)
              </label>
              <input
                type="number"
                min={0}
                value={form.budgetMin}
                onChange={(e) =>
                  setForm((f) => ({ ...f, budgetMin: Number(e.target.value) }))
                }
                className="w-full bg-transparent border-b border-rule text-[15px] text-ink pb-2.5 outline-none focus:border-accent transition-colors font-sans"
                placeholder="50"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-label uppercase text-stone mb-2 font-medium font-sans">
                Max ($)
              </label>
              <input
                type="number"
                min={0}
                value={form.budgetMax}
                onChange={(e) =>
                  setForm((f) => ({ ...f, budgetMax: Number(e.target.value) }))
                }
                className="w-full bg-transparent border-b border-rule text-[15px] text-ink pb-2.5 outline-none focus:border-accent transition-colors font-sans"
                placeholder="400"
              />
            </div>
          </div>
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
        {!isValid && (
          <p className="text-center text-[11px] text-stone mt-2">
            {form.clothingTypes.length === 0 ? 'Select what you\'re looking for' : 'Select at least one style'}
          </p>
        )}
      </div>
    </div>
  )
}
