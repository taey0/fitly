export type Gender = 'men' | 'women' | 'unisex'

export type StyleCategory =
  | 'minimal'
  | 'elegant'
  | 'relaxed'
  | 'sporty'
  | 'feminine'
  | 'structured'
  | 'contemporary'
  | 'street-inspired'
  | 'soft-classic'
  | 'clean-casual'

export type FitType = 'slim' | 'regular' | 'relaxed' | 'oversized'

export type LengthType = 'cropped' | 'regular' | 'full-length'

export type RiseType = 'high-rise' | 'mid-rise' | 'low-rise'

export type Occasion =
  | 'everyday'
  | 'office'
  | 'weekend'
  | 'evening'
  | 'athletic'
  | 'travel'

export type Color =
  | 'black'
  | 'white'
  | 'navy'
  | 'grey'
  | 'beige'
  | 'brown'
  | 'olive'
  | 'burgundy'
  | 'blue'
  | 'other'

export type Material =
  | 'cotton'
  | 'linen'
  | 'wool'
  | 'silk'
  | 'denim'
  | 'synthetic'
  | 'leather'

export type ProductCategory = 'top' | 'bottom' | 'dress' | 'outerwear'

export type ClothingType =
  | 'tshirt'
  | 'shirt'
  | 'sweater'
  | 'jacket'
  | 'coat'
  | 'dress'
  | 'skirt'
  | 'trousers'
  | 'shorts'
  | 'jeans'
  | 'jumpsuit'

export interface Product {
  id: string
  brand: string
  name: string
  price: number
  currency: string
  image: string
  category: ProductCategory
  subcategory: ClothingType   // precise type for filtering (jeans ≠ trousers ≠ shorts)
  gender: Gender
  styles: StyleCategory[]
  fits: FitType[]
  occasions: Occasion[]
  colors: Color[]
  materials: Material[]
  description: string
  fitNotes: string
  purchaseUrl: string
  storeIds: string[]
}

export interface ScoredProduct extends Product {
  score: number
  matchReasons: string[]
}

export interface Store {
  id: string
  name: string
  address: string
  city: string
  distance: string
  distanceKm: number
  hours: string
  mapsUrl: string
  storeUrl: string
  availableProductIds: string[]
  likelyAvailableProductIds: string[]
  coordinates: { lat: number; lng: number }
}

export interface BodyProfile {
  gender: Gender | ''
  height: string
  weight: string
  topSize: string
  bottomSize: string
  bodyNotes: string
}

export interface StyleProfile {
  clothingTypes: ClothingType[]
  styles: StyleCategory[]
  colors: Color[]
  materials: Material[]
  occasions: Occasion[]
  budgetMin: number
  budgetMax: number
}

export interface FitProfile {
  fitType: FitType | ''
  length: LengthType | ''
  rise: RiseType | ''
}

export interface UserProfile {
  body: BodyProfile
  style: StyleProfile
  fit: FitProfile
}
