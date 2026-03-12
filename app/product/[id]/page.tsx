'use client'

import { use, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PRODUCTS } from '@/lib/data/products'
import { getStoresForProduct } from '@/lib/data/stores'
import { Store } from '@/lib/types'
import { StoreList } from '@/components/results/StoreList'
import { BottomNav } from '@/components/layout/BottomNav'
import { FitlyLogo } from '@/components/ui/Logo'

// Haversine distance in km between two lat/lng points
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function kmToMiLabel(km: number): string {
  const mi = km * 0.621371
  return mi < 0.1 ? '< 0.1 mi' : `${mi.toFixed(1)} mi`
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const product = PRODUCTS.find((p) => p.id === id)
  const baseStores = getStoresForProduct(id)

  // Geolocation state
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'granted' | 'denied'>('idle')

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setLocationStatus('denied')
      return
    }
    setLocationStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setLocationStatus('granted')
      },
      () => {
        setLocationStatus('denied')
      },
      { timeout: 8000, maximumAge: 300_000 }
    )
  }, [])

  // Compute stores sorted by real distance when location is available
  const stores: Store[] = userCoords
    ? [...baseStores]
        .map((s) => {
          const km = haversineKm(userCoords.lat, userCoords.lng, s.coordinates.lat, s.coordinates.lng)
          return { ...s, distanceKm: km, distance: kmToMiLabel(km) }
        })
        .sort((a, b) => a.distanceKm - b.distanceKm)
    : baseStores

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="font-serif text-[1.8rem] text-ink mb-4">Item not found.</p>
        <Link
          href="/results"
          className="text-[12px] tracking-label uppercase text-stone hover:text-ink transition-colors"
        >
          ← Back to results
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pb-24 animate-content-up">
      {/* Back navigation */}
      <header className="flex items-center justify-between px-6 pt-8 pb-5">
        <Link
          href="/results"
          className="text-[10px] tracking-label uppercase text-stone font-medium font-sans hover:text-ink transition-colors link-spring"
        >
          ← Results
        </Link>
        <FitlyLogo size="sm" />
      </header>

      {/* Product image — full bleed */}
      <div className="relative aspect-[3/4] bg-warm overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 430px) 100vw, 430px"
        />
      </div>

      {/* ── Core identity ── brand / name / price */}
      <div className="px-6 pt-6 pb-5 border-b border-rule">
        {/* Brand — prominent */}
        <p className="text-[13px] tracking-[0.08em] uppercase text-ink font-medium font-sans mb-1.5">
          {product.brand}
        </p>
        {/* Name + price */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <h1 className="font-serif text-[1.9rem] leading-tight text-ink flex-1">
            {product.name}
          </h1>
          <span className="font-serif text-[22px] leading-tight text-ink flex-shrink-0 pt-1">
            ${product.price}
          </span>
        </div>
        <p className="text-[14px] text-mid leading-relaxed">{product.description}</p>
      </div>

      {/* ── Fit ── */}
      <div className="bg-sand px-6 py-5 border-b border-rule">
        <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-2">
          Fit guide
        </p>
        <p className="text-[14px] text-ink leading-relaxed">{product.fitNotes}</p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {product.fits.map((f) => (
            <span
              key={f}
              className="text-[9px] tracking-label uppercase border border-warm text-stone px-3 py-1.5 font-medium font-sans"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* ── Details grid ── */}
      <div className="px-6 py-5 border-b border-rule">
        <div className="grid grid-cols-2 gap-y-4">
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              Category
            </p>
            <p className="text-[13px] text-ink capitalize">{product.category}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              For
            </p>
            <p className="text-[13px] text-ink capitalize">{product.gender}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              Materials
            </p>
            <p className="text-[13px] text-ink capitalize">{product.materials.join(', ')}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              Colors
            </p>
            <p className="text-[13px] text-ink capitalize">{product.colors.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* ── Buy online ── */}
      <div className="px-6 py-5 border-b border-rule">
        <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-3">
          Buy online
        </p>
        <a
          href={product.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans btn-spring"
        >
          Shop at {product.brand} →
        </a>
      </div>

      {/* ── Find in store ── */}
      <div className="pt-5 pb-2">
        <div className="px-6 mb-1">
          <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-0.5">
            Find in store
          </p>
          {locationStatus === 'loading' && (
            <p className="text-[12px] text-stone/60">Detecting your location…</p>
          )}
          {locationStatus === 'granted' && (
            <p className="text-[12px] text-stone/60">
              {stores.length > 0
                ? `${stores.length} store${stores.length > 1 ? 's' : ''} near you`
                : 'No locations found nearby'}
            </p>
          )}
          {locationStatus === 'denied' && (
            <p className="text-[12px] text-stone/60">
              {stores.length > 0
                ? `${stores.length} locations — enable location for distances`
                : 'No locations found'}
            </p>
          )}
          {locationStatus === 'idle' && (
            <p className="text-[12px] text-stone/60">
              {stores.length > 0
                ? `${stores.length} location${stores.length > 1 ? 's' : ''}`
                : 'No locations found'}
            </p>
          )}
        </div>
        <StoreList stores={stores} productId={product.id} />
      </div>

      <BottomNav />
    </div>
  )
}
