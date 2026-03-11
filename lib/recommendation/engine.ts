import { ClothingType, ProductCategory, ScoredProduct, UserProfile } from '../types'
import { PRODUCTS } from '../data/products'

// Maps ClothingType values to ProductCategory for filtering
const CLOTHING_TO_CATEGORY: Record<ClothingType, ProductCategory> = {
  tshirt: 'top',
  shirt: 'top',
  sweater: 'top',
  jacket: 'outerwear',
  coat: 'outerwear',
  dress: 'dress',
  skirt: 'bottom',
  trousers: 'bottom',
  shorts: 'bottom',
  jeans: 'bottom',
  jumpsuit: 'dress',
}

export function getRecommendations(profile: UserProfile): ScoredProduct[] {
  const { body, style, fit } = profile

  // Derive allowed categories from clothing type selection
  const allowedCategories =
    style.clothingTypes.length > 0
      ? [...new Set(style.clothingTypes.map((t) => CLOTHING_TO_CATEGORY[t]))]
      : null

  const eligible = PRODUCTS.filter((p) => {
    // Gender filter — body.gender is '' when unset
    if (body.gender) {
      if (p.gender !== body.gender && p.gender !== 'unisex') return false
    }
    // Clothing category filter
    if (allowedCategories && !allowedCategories.includes(p.category)) return false
    // Budget filter
    if (style.budgetMin > 0 || style.budgetMax > 0) {
      if (p.price < style.budgetMin || p.price > style.budgetMax) return false
    }
    return true
  })

  const scored: ScoredProduct[] = eligible.map((product) => {
    let score = 0
    const matchReasons: string[] = []

    // ── Style match (weight: 3 per overlap)
    if (style.styles.length > 0) {
      const overlap = product.styles.filter((s) => style.styles.includes(s))
      if (overlap.length > 0) {
        score += overlap.length * 3
        const label = formatStyle(overlap[0])
        matchReasons.push(`Aligns with your ${label} style`)
      }
    }

    // ── Fit match (weight: 4)
    if (fit.fitType && product.fits.includes(fit.fitType)) {
      score += 4
      matchReasons.push(`${capitalize(fit.fitType)} fit, as you prefer`)
    }

    // ── Occasion match (weight: 2 per overlap)
    if (style.occasions.length > 0) {
      const overlap = product.occasions.filter((o) =>
        style.occasions.includes(o)
      )
      if (overlap.length > 0) {
        score += overlap.length * 2
        matchReasons.push(`Works for ${formatOccasion(overlap[0])}`)
      }
    }

    // ── Color preference match (weight: 1 per overlap)
    if (style.colors.length > 0) {
      const overlap = product.colors.filter((c) => style.colors.includes(c))
      score += overlap.length
    }

    // ── Material preference match (weight: 1 per overlap)
    if (style.materials.length > 0) {
      const overlap = product.materials.filter((m) =>
        style.materials.includes(m)
      )
      score += overlap.length
    }

    // ── Budget efficiency bonus: reward items closer to budget minimum
    // (more value-aligned), within range
    if (style.budgetMax > style.budgetMin) {
      const range = style.budgetMax - style.budgetMin
      const position = (product.price - style.budgetMin) / range
      score += (1 - position) * 1.5
    }

    return { ...product, score, matchReasons }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function formatStyle(style: string): string {
  return style.replace(/-/g, ' ')
}

function formatOccasion(occasion: string): string {
  const map: Record<string, string> = {
    everyday: 'everyday wear',
    office: 'the office',
    weekend: 'weekends',
    evening: 'evenings',
    athletic: 'active days',
    travel: 'travel',
  }
  return map[occasion] ?? occasion
}
