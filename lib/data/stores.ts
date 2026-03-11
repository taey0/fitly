import { Store } from '../types'

// Mock store data. In production, replace with a real stores API
// keyed by geographic coordinates and live inventory.
export const STORES: Store[] = [
  {
    id: 'store-001',
    name: 'Arket SoHo',
    address: '147 Mercer Street',
    city: 'New York, NY 10012',
    distance: '0.4 mi',
    distanceKm: 0.6,
    hours: 'Mon–Sat 10–8  ·  Sun 11–7',
    availableProductIds: [
      'w-top-001', 'w-top-002', 'w-top-003',
      'm-top-001', 'm-top-002',
      'w-out-001', 'm-out-001',
      'w-drs-001', 'w-drs-002',
      'w-btm-002',
    ],
    likelyAvailableProductIds: ['u-top-001', 'm-top-003'],
    coordinates: { lat: 40.7241, lng: -74.0001 },
  },
  {
    id: 'store-002',
    name: '& Other Stories Spring',
    address: '72 Spring Street',
    city: 'New York, NY 10012',
    distance: '0.7 mi',
    distanceKm: 1.1,
    hours: 'Mon–Sat 10–8  ·  Sun 11–7',
    availableProductIds: [
      'w-top-002', 'w-top-003',
      'w-btm-002', 'w-drs-001',
      'm-top-002', 'm-out-001', 'm-btm-001',
    ],
    likelyAvailableProductIds: ['w-top-001', 'm-top-001'],
    coordinates: { lat: 40.7221, lng: -74.0033 },
  },
  {
    id: 'store-003',
    name: 'Arket Fifth Avenue',
    address: '601 Fifth Avenue',
    city: 'New York, NY 10017',
    distance: '1.2 mi',
    distanceKm: 1.9,
    hours: 'Mon–Sat 10–9  ·  Sun 11–7',
    availableProductIds: [
      'w-top-001', 'm-top-001', 'm-top-003',
      'm-btm-002', 'w-out-001', 'w-btm-003',
    ],
    likelyAvailableProductIds: ['w-top-003', 'm-top-002'],
    coordinates: { lat: 40.7582, lng: -73.9773 },
  },
  {
    id: 'store-004',
    name: 'COS Bleecker',
    address: '382 Bleecker Street',
    city: 'New York, NY 10014',
    distance: '0.9 mi',
    distanceKm: 1.4,
    hours: 'Mon–Sat 11–8  ·  Sun 12–7',
    availableProductIds: [
      'w-top-003', 'm-top-002', 'm-out-001', 'm-out-002',
      'w-drs-001', 'w-drs-002', 'm-btm-003', 'm-top-004',
    ],
    likelyAvailableProductIds: ['m-top-001', 'w-btm-002'],
    coordinates: { lat: 40.7332, lng: -74.0063 },
  },
  {
    id: 'store-005',
    name: 'Concept Multibrand',
    address: '29 Howard Street',
    city: 'New York, NY 10013',
    distance: '1.5 mi',
    distanceKm: 2.4,
    hours: 'Tue–Sun 11–7  ·  Mon closed',
    availableProductIds: [
      'w-btm-001', 'w-btm-003',
      'm-btm-001', 'm-btm-002', 'm-btm-003',
      'm-out-002', 'm-top-004',
    ],
    likelyAvailableProductIds: ['m-top-003', 'w-out-001'],
    coordinates: { lat: 40.7191, lng: -73.9991 },
  },
]

export function getStoresForProduct(productId: string): Store[] {
  return STORES.filter(
    (s) =>
      s.availableProductIds.includes(productId) ||
      s.likelyAvailableProductIds.includes(productId)
  ).sort((a, b) => a.distanceKm - b.distanceKm)
}

export function isConfirmedAvailable(store: Store, productId: string): boolean {
  return store.availableProductIds.includes(productId)
}
