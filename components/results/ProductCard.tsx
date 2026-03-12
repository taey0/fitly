'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ScoredProduct } from '@/lib/types'

interface ProductCardProps {
  product: ScoredProduct
  index: number // 0-indexed
}

export function ProductCard({ product, index }: ProductCardProps) {
  // Base delay per card: 120ms stagger
  const base = index * 120

  return (
    <article
      className="animate-card-up"
      style={{ animationDelay: `${base}ms` }}
    >
      {/* Image — hero, full bleed within margins */}
      <div
        className="relative aspect-[3/4] bg-warm overflow-hidden mx-6 animate-image-reveal"
        style={{ animationDelay: `${base + 50}ms` }}
      >
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 430px) calc(100vw - 48px), 382px"
        />
      </div>

      {/* Identity block — brand / name / price — most important */}
      <div
        className="px-6 pt-5 pb-5 border-b border-rule animate-content-up"
        style={{ animationDelay: `${base + 90}ms` }}
      >
        {/* Brand — prominent, readable */}
        <p className="text-[13px] tracking-[0.08em] uppercase text-ink font-medium font-sans mb-1">
          {product.brand}
        </p>

        {/* Name + price row */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif text-[26px] leading-tight text-ink flex-1">
            {product.name}
          </h2>
          <span className="font-serif text-[22px] leading-tight text-ink flex-shrink-0 pt-0.5">
            ${product.price}
          </span>
        </div>
      </div>

      {/* Match reasons — 2 max, inline, no box */}
      {product.matchReasons.length > 0 && (
        <div
          className="px-6 pt-4 pb-3 animate-content-up"
          style={{ animationDelay: `${base + 130}ms` }}
        >
          <ul className="space-y-2">
            {product.matchReasons.slice(0, 2).map((reason, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-[7px] w-[3px] h-[3px] rounded-full bg-accent flex-shrink-0" />
                <span className="text-[13px] text-mid leading-snug">{reason}</span>
              </li>
            ))}
          </ul>
          {product.fitNotes && (
            <p className="mt-2.5 text-[12px] text-stone leading-snug italic">
              {product.fitNotes}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div
        className="px-6 pt-2 pb-8 flex gap-3 animate-content-up"
        style={{ animationDelay: `${base + 170}ms` }}
      >
        <a
          href={product.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center h-12 bg-ink text-paper text-[10px] tracking-label uppercase font-medium font-sans btn-spring"
        >
          Buy now
        </a>
        <Link
          href={`/product/${product.id}`}
          className="flex-1 flex items-center justify-center h-12 border border-rule text-ink text-[10px] tracking-label uppercase font-medium font-sans link-spring hover:border-ink transition-colors"
        >
          Details & stores
        </Link>
      </div>
    </article>
  )
}
