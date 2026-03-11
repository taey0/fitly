'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PRODUCTS } from '@/lib/data/products'
import { getStoresForProduct } from '@/lib/data/stores'
import { StoreList } from '@/components/results/StoreList'
import { BottomNav } from '@/components/layout/BottomNav'
import { FitlyLogo } from '@/components/ui/Logo'

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const product = PRODUCTS.find((p) => p.id === id)
  const stores = getStoresForProduct(id)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="font-serif text-[1.8rem] text-ink mb-4">Item not found.</p>
        <Link href="/results" className="text-[12px] tracking-label uppercase text-stone hover:text-ink">
          ← Back to results
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pb-24 animate-page-enter">
      {/* Back navigation */}
      <header className="flex items-center justify-between px-6 pt-8 pb-5">
        <Link
          href="/results"
          className="text-[10px] tracking-label uppercase text-stone font-medium font-sans hover:text-ink transition-colors"
        >
          ← Results
        </Link>
        <FitlyLogo size="sm" />
      </header>

      {/* Product image — full bleed, 3:4 ratio */}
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

      {/* Product identity */}
      <div className="px-6 pt-6 pb-5 border-b border-rule">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              {product.brand}
            </p>
            <h1 className="font-serif text-[1.7rem] leading-snug text-ink">
              {product.name}
            </h1>
          </div>
          <span className="font-serif text-[1.4rem] text-ink flex-shrink-0 mt-1">
            ${product.price}
          </span>
        </div>

        <p className="text-[14px] text-mid leading-relaxed mt-4">
          {product.description}
        </p>
      </div>

      {/* Fit details */}
      <div className="bg-sand px-6 py-5 border-b border-rule">
        <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-3">
          Fit
        </p>
        <p className="text-[14px] text-ink leading-relaxed">{product.fitNotes}</p>

        <div className="mt-4 flex flex-wrap gap-2">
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

      {/* Product attributes */}
      <div className="bg-sand px-6 py-5 border-b border-rule">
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
            <p className="text-[13px] text-ink capitalize">
              {product.materials.join(', ')}
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-1">
              Colors
            </p>
            <p className="text-[13px] text-ink capitalize">
              {product.colors.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 py-5 border-b border-rule">
        <a
          href={product.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans hover:opacity-90 transition-opacity"
        >
          Buy at {product.brand}
        </a>
      </div>

      {/* Nearby stores */}
      <div className="pt-5 pb-2">
        <div className="px-6 mb-4">
          <p className="text-[10px] tracking-label uppercase text-stone font-medium font-sans mb-0.5">
            Nearby stores
          </p>
          <p className="text-[12px] text-stone/60">
            {stores.length > 0
              ? `${stores.length} locations near you`
              : 'No locations found'}
          </p>
        </div>
        <StoreList stores={stores} productId={product.id} />
      </div>

      <BottomNav />
    </div>
  )
}
