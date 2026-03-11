import { Store } from '../types'

export const STORES: Store[] = [
  {
    id: 'store-001',
    name: 'COS SoHo',
    address: '129 Spring Street',
    city: 'New York, NY 10012',
    distance: '0.4 mi',
    distanceKm: 0.6,
    hours: 'Mon–Sat 11–8  ·  Sun 12–7',
    mapsUrl: 'https://maps.google.com/?q=COS+129+Spring+Street+New+York+NY',
    storeUrl: 'https://www.cos.com/en_usd/stores/us/new-york/soho.html',
    availableProductIds: ['w-top-003', 'w-drs-002', 'm-top-002', 'm-out-001'],
    likelyAvailableProductIds: ['m-top-001', 'w-top-002'],
    coordinates: { lat: 40.7226, lng: -74.0018 },
  },
  {
    id: 'store-002',
    name: '& Other Stories SoHo',
    address: '96 Spring Street',
    city: 'New York, NY 10012',
    distance: '0.6 mi',
    distanceKm: 1.0,
    hours: 'Mon–Sat 10–8  ·  Sun 11–7',
    mapsUrl: 'https://maps.google.com/?q=Other+Stories+96+Spring+Street+New+York+NY',
    storeUrl: 'https://www.stories.com/en_usd/stores/us/new-york/soho.html',
    availableProductIds: ['w-top-002', 'w-btm-002'],
    likelyAvailableProductIds: ['w-top-001', 'w-drs-001'],
    coordinates: { lat: 40.7234, lng: -74.0023 },
  },
  {
    id: 'store-003',
    name: 'ARKET Fifth Avenue',
    address: '597 Fifth Avenue',
    city: 'New York, NY 10017',
    distance: '1.1 mi',
    distanceKm: 1.8,
    hours: 'Mon–Sat 10–9  ·  Sun 11–7',
    mapsUrl: 'https://maps.google.com/?q=ARKET+597+Fifth+Avenue+New+York+NY',
    storeUrl: 'https://www.arket.com/en_usd/stores/us/new-york/fifth-avenue.html',
    availableProductIds: ['w-top-001', 'w-out-001', 'm-top-001'],
    likelyAvailableProductIds: ['w-top-003', 'm-top-002'],
    coordinates: { lat: 40.7583, lng: -73.9772 },
  },
  {
    id: 'store-004',
    name: 'Mango Fifth Avenue',
    address: '711 Fifth Avenue',
    city: 'New York, NY 10022',
    distance: '1.4 mi',
    distanceKm: 2.3,
    hours: 'Mon–Sat 10–9  ·  Sun 11–8',
    mapsUrl: 'https://maps.google.com/?q=Mango+711+Fifth+Avenue+New+York+NY',
    storeUrl: 'https://shop.mango.com/us/store-locator',
    availableProductIds: ['w-drs-001'],
    likelyAvailableProductIds: ['w-btm-002', 'w-top-002'],
    coordinates: { lat: 40.7619, lng: -73.9740 },
  },
  {
    id: 'store-005',
    name: 'A.P.C. SoHo',
    address: '131 Mercer Street',
    city: 'New York, NY 10012',
    distance: '0.8 mi',
    distanceKm: 1.3,
    hours: 'Mon–Sat 11–7  ·  Sun 12–6',
    mapsUrl: 'https://maps.google.com/?q=APC+131+Mercer+Street+New+York+NY',
    storeUrl: 'https://www.apc.fr/en_us/stores/us/new-york',
    availableProductIds: ['m-btm-001', 'w-btm-001', 'w-btm-003'],
    likelyAvailableProductIds: ['m-btm-002', 'm-btm-003', 'm-top-003', 'm-top-004', 'm-out-002'],
    coordinates: { lat: 40.7225, lng: -74.0005 },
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
