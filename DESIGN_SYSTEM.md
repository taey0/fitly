# FITLY — Design System

> Warm linen editorial. Mobile-first. No component libraries. Zero radius.

---

## 1. Color Palette

All tokens are defined in `tailwind.config.ts` and referenced as Tailwind utilities (`bg-paper`, `text-ink`, etc.).

| Token | Hex | Usage |
|-------|-----|-------|
| `paper` | `#F0ECE5` | Main app background |
| `sand` | `#E6DDD2` | Section block surface, cards |
| `warm` | `#DDD3C6` | Deeper block, inset surfaces |
| `ink` | `#1C1714` | Primary text, filled buttons |
| `mid` | `#6B6259` | Secondary body text |
| `stone` | `#9B9089` | Labels, captions, tertiary text |
| `rule` | `#D5CEC4` | Borders, dividers, outlines |
| `accent` | `#5C3215` | Brand dark brown — logo, active chips, hover states |

### Usage rules
- Never use opacity modifiers on semantic colors (`text-stone/60` → use `text-stone`)
- `paper` is the only background behind text in reading contexts
- `sand` and `warm` are container surfaces, not text backgrounds
- `accent` is reserved for active/brand moments only — not for body text

---

## 2. Typography

Fonts are loaded via `next/font/google` in `app/layout.tsx`:
- **DM Serif Display** → `font-serif` — display headings only
- **Inter** → `font-sans` — all UI, labels, body

### Scale

| Role | Class | Font | Size | Weight | Tracking |
|------|-------|------|------|--------|----------|
| Display heading | `font-serif text-[2rem] leading-snug` | DM Serif | 32px | 400 | default |
| Section heading | `font-serif text-[1.4rem]` | DM Serif | ~22px | 400 | default |
| Body | `font-sans text-[14px]` | Inter | 14px | 400 | default |
| Body small | `font-sans text-[13px]` | Inter | 13px | 400 | default |
| Label / caps | `font-sans text-[11px] tracking-label uppercase font-medium` | Inter | 11px | 500 | 0.12em |
| Micro label | `font-sans text-[10px] tracking-label uppercase font-medium` | Inter | 10px | 500 | 0.12em |
| Wordmark | `font-sans font-medium` + `letterSpacing: '0.22em'` | Inter | varies | 500 | 0.22em |

### Tracking tokens

| Token | Value | Use |
|-------|-------|-----|
| `tracking-editorial` | `0.22em` | Logo wordmark |
| `tracking-label` | `0.12em` | All caps labels, buttons, chips |

### Rules
- Serif for **display headings only** — page titles, empty states, section anchors
- Sans for **all UI** — labels, buttons, body, inputs
- Sentence case for body, ALL CAPS for labels/buttons/chips
- `leading-snug` for display; `leading-relaxed` for multi-line body; `leading-none` for caps labels

---

## 3. Spacing & Layout

### Mobile frame
- Max width: `430px` (iPhone 14 Pro Max width), centered on desktop
- Horizontal padding: `px-6` (24px) — consistent across all pages
- Bottom safe zone: `pb-24` (96px) — clears the BottomNav

### Section surfaces
Sections use full-bleed `bg-sand` blocks separated by `mb-px` (1px gap):
```
bg-sand px-6 pt-5 pb-5 mb-px
```

### Vertical rhythm
- Between sections: `mb-px` (1px gap = visual rule)
- Inside sections: `mb-3` between data rows, `mt-4 pt-4 border-t border-warm` for sub-sections
- Page header bottom padding: `pb-6` with `border-b border-rule`

---

## 4. Components

### Button `components/ui/Button.tsx`

Three variants. Zero border-radius. 56px default height (touch-friendly).

```tsx
<Button variant="primary">Find my fit</Button>      // bg-ink text-paper
<Button variant="secondary">Update profile</Button>  // border-ink, fills on hover
<Button variant="ghost">Reset</Button>               // text-stone, darkens on hover
<Button size="sm">Smaller action</Button>            // 40px height
<Button fullWidth>Full width</Button>
```

| Prop | Values | Default |
|------|--------|---------|
| `variant` | `primary` `secondary` `ghost` | `primary` |
| `size` | `default` `sm` | `default` |
| `fullWidth` | `boolean` | `false` |

**Disabled state:** `opacity-30 cursor-not-allowed`
**Active state:** `opacity-70`

### Chip / ChipGroup `components/ui/Chip.tsx`

Multi-select toggle pills. Squared. Active state uses `accent` fill.

```tsx
<ChipGroup
  options={[{ value: 'minimal', label: 'Minimal' }]}
  selected={selectedValues}
  onToggle={(v) => toggle(v)}
/>
```

| State | Border | Background | Text |
|-------|--------|------------|------|
| Default | `border-rule` | `bg-paper` | `text-stone` |
| Hover | `border-accent` | — | `text-accent` |
| Selected | `border-accent` | `bg-accent` | `text-paper` |

### Input / Textarea / SelectInput `components/ui/Input.tsx`

Bottom-border-only inputs. No box, no radius.

```tsx
<Input label="Height" placeholder="175" unit="cm" />
<Textarea label="Notes" />
<SelectInput label="Top size" options={['XS','S','M','L','XL']} />
```

**Border:** `border-b border-rule` only
**Focus:** `border-ink` bottom border
**Label:** `text-[11px] tracking-label uppercase text-stone`
**Value text:** `text-[15px] text-ink`

### SegmentedControl `components/ui/SegmentedControl.tsx`

Single-select horizontal control, used for Gender and Fit Type.

```tsx
<SegmentedControl
  options={[{ value: 'men', label: 'Men' }]}
  value={selected}
  onChange={setSelected}
/>
```

| State | Style |
|-------|-------|
| Unselected | `bg-paper border border-rule text-stone` |
| Selected | `bg-ink text-paper` |

### ColorSwatch `components/ui/ColorSwatch.tsx`

Used on style page for color selection. Circle swatches.

### ProgressBar `components/ui/ProgressBar.tsx`

Onboarding step indicator. Thin `h-px` bars, `bg-ink` for completed steps.

### Logo `components/ui/Logo.tsx`

```tsx
<FitlyLogo />                        // default — hanger + "FITLY" wordmark
<FitlyLogo size="sm" />             // small
<FitlyLogo size="lg" />             // large
<FitlyLogo showWordmark={false} />  // icon only
```

SVG hanger icon, `#5C3215` stroke on transparent background. Three sizes:

| Size | SVG | Font |
|------|-----|------|
| `sm` | 22×17px | 10px |
| `default` | 30×22px | 11px |
| `lg` | 44×33px | 15px |

---

## 5. Layout Components

### OnboardingHeader `components/layout/OnboardingHeader.tsx`

Used on all onboarding pages. Shows:
- Back arrow (← to `backHref`)
- Logo (icon only, no wordmark)
- Step indicator (ProgressBar, 4 steps)

### BottomNav `components/layout/BottomNav.tsx`

Fixed bottom navigation. Three tabs: Results, Profile (and implicitly, Search/Home).
Height: `h-16` (64px) + safe-area inset. Background: `bg-paper/95` blur.

### MobileFrame `components/layout/MobileFrame.tsx`

Desktop wrapper that constrains to `max-w-[430px]` and applies the `paper` background.

---

## 6. Interaction Patterns

### Navigation
- **Onboarding flow:** body → style → fit → review → results (linear, back-capable)
- **App flow:** / → results → product/[id] | profile (tab navigation)
- All navigation is Next.js `<Link>` or `router.push()`

### Form validation
- Inline, no toasts — button stays disabled until valid
- Disabled button uses `opacity-30` to signal state (no text label)

### Animations
```css
animate-fade-up  /* fadeUp 0.3s ease both — elements entering view */
animate-page-enter  /* same, applied to page root div */
```

Keyframe:
```css
0%:   opacity: 0, translateY(8px)
100%: opacity: 1, translateY(0)
```

### Loading state
Spinner: `w-4 h-4 border border-accent border-t-transparent rounded-full animate-spin`
Used during localStorage hydration check (`isHydrated`).

---

## 7. Page Anatomy

### Onboarding pages
```
<OnboardingHeader step={N} backHref="..." />
  ← back arrow | logo | ████░ progress

<div flex-1 overflow-y-auto px-6 pt-8>
  <h1 serif 2rem>"Section name."</h1>
  <p text-stone leading-relaxed>Description</p>

  [Form blocks]
</div>

<div fixed bottom-0 px-6 pb-10 bg-gradient-to-t from-paper>
  <Button fullWidth>Next</Button>
</div>
```

### Results / Profile pages
```
<header px-6 pt-8 pb-6 border-b border-rule>
  <FitlyLogo />
  <h1 serif 2rem>Page title.</h1>
</header>

<main flex-1 pb-24>
  [bg-sand blocks, mb-px separated]
</main>

<BottomNav />
```

---

## 8. Data Model

```
UserProfile
├── BodyProfile
│   ├── gender: 'men' | 'women' | 'unisex'
│   ├── height, weight: string (cm / kg)
│   ├── topSize, bottomSize: string
│   └── bodyNotes: string
├── StyleProfile
│   ├── clothingTypes: ClothingType[]   ← what they're shopping for
│   ├── styles: StyleCategory[]         ← aesthetic
│   ├── colors: Color[]
│   ├── materials: Material[]
│   ├── occasions: Occasion[]
│   └── budgetMin / budgetMax: number
└── FitProfile
    ├── fitType: 'slim' | 'regular' | 'relaxed' | 'oversized'
    ├── length: 'cropped' | 'regular' | 'full-length'
    └── rise: 'high-rise' | 'mid-rise' | 'low-rise'
```

Persisted to `localStorage` key `fitly-profile`. Schema migrations handled by merging loaded data with `DEFAULT_*` objects on read.

---

## 9. Do / Don't

| Do | Don't |
|----|-------|
| `text-stone` for tertiary text | `text-stone/60` (opacity modifiers) |
| `border-rule` for all dividers | `border-gray-200` or ad-hoc colors |
| `font-sans font-medium tracking-label uppercase` for labels | Mix serif into UI labels |
| `h-14` (56px) for primary action buttons | Shorter touch targets on primary CTAs |
| `mb-px` between section blocks | `gap-2` or padding between full-bleed sections |
| Zero radius on all interactive elements | `rounded-*` on buttons, inputs, or chips |
| `transition-opacity` for button hover | Color/background transitions on buttons |
| `animate-fade-up` for page entry | Complex multi-property entrance animations |
| Bottom-border-only inputs | Box inputs with full border radius |

---

## 10. File Map

```
FITLY/
├── app/
│   ├── layout.tsx              Font loading, ProfileProvider wrapper
│   ├── page.tsx                Home / landing
│   ├── onboarding/
│   │   ├── body/page.tsx       Step 1: body measurements
│   │   ├── style/page.tsx      Step 2: clothing types + aesthetic
│   │   ├── fit/page.tsx        Step 3: fit preferences
│   │   └── review/page.tsx     Step 4: confirm & submit
│   ├── results/page.tsx        3 matched products
│   ├── product/[id]/page.tsx   Product detail + store list
│   └── profile/page.tsx        Saved profile view
├── components/
│   ├── ui/
│   │   ├── Logo.tsx            FitlyLogo component
│   │   ├── Button.tsx          primary / secondary / ghost
│   │   ├── Chip.tsx            Chip + ChipGroup
│   │   ├── Input.tsx           Input / Textarea / SelectInput
│   │   ├── SegmentedControl.tsx Single-select horizontal tabs
│   │   ├── ColorSwatch.tsx     Color picker dots
│   │   └── ProgressBar.tsx     4-step onboarding progress
│   ├── layout/
│   │   ├── OnboardingHeader.tsx Back + logo + progress
│   │   ├── BottomNav.tsx       Fixed 3-tab nav
│   │   └── MobileFrame.tsx     Desktop centering wrapper
│   └── results/
│       ├── ProductCard.tsx     Product result card
│       └── StoreList.tsx       Nearby store availability
├── lib/
│   ├── types.ts                All TypeScript interfaces + union types
│   ├── utils.ts                cn(), displayValue(), displayList()
│   ├── context/
│   │   └── ProfileContext.tsx  localStorage-backed profile state
│   ├── data/
│   │   ├── products.ts         18 mock products (Arket, COS, Toteme…)
│   │   └── stores.ts           5 mock NYC stores + getStoresForProduct()
│   └── recommendation/
│       └── engine.ts           getRecommendations(profile) scoring fn
└── tailwind.config.ts          All design tokens
```
