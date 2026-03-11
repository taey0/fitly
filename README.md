# FITLY

Goal-driven fashion shopping app. Describe your body, your style, your needs — get three exact product recommendations with purchase links and nearby store availability.

## Setup

```bash
cd FITLY
npm install
npm run dev
```

Open `http://localhost:3000`

## Stack

- **Next.js 15** — App Router
- **TypeScript**
- **Tailwind CSS** — utility-first, no component libraries
- **Google Fonts** — DM Serif Display + Inter (loaded via `next/font`)

## App Flow

```
/ (Welcome)
  → /onboarding/body        Step 1: Height, weight, gender, sizes
  → /onboarding/style       Step 2: Aesthetic, colors, materials, occasions, budget
  → /onboarding/fit         Step 3: Fit type, length, rise
  → /onboarding/review      Step 4: Review all inputs
  → /results                3 matched products
  → /product/[id]           Product detail + nearby stores
  → /profile                Saved profile view
```

## Architecture

```
app/                  Next.js App Router pages
components/
  ui/                 Primitive components (Button, Chip, Input, etc.)
  layout/             Shell components (MobileFrame, OnboardingHeader, BottomNav)
  results/            Result-specific components (ProductCard, StoreList)
lib/
  types.ts            All TypeScript interfaces
  context/            React Context for profile state (localStorage-backed)
  data/               Mock products and stores
  recommendation/     Scoring engine
```

## Replacing Mock Data

**Products** — `lib/data/products.ts`
Replace `image` URLs with your CDN, set real `purchaseUrl` values, and wire `storeIds` to your inventory system.

**Stores** — `lib/data/stores.ts`
Replace with a geolocation + inventory API call. The `getStoresForProduct(productId)` function is the integration point.

**Recommendation engine** — `lib/recommendation/engine.ts`
Currently scores by style/fit/occasion overlap. Replace with embedding-based similarity or a real ML model; the `getRecommendations(profile)` interface stays the same.

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `paper` | `#F5F4F2` | Background |
| `ink` | `#0F0F0F` | Primary text, buttons |
| `stone` | `#888884` | Labels, secondary text |
| `rule` | `#DEDED9` | Borders, dividers |
| `wash` | `#EBEAE5` | Image backgrounds, surfaces |

Typography: **DM Serif Display** for display headings, **Inter** for all UI text.

No shadows. No gradients. No border radius on buttons. 1px rules only.

## Deployment

Ready for Vercel. Push the repo and deploy — no environment variables required for the MVP.

```bash
npm run build   # verify before deploying
```
