'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ScoredProduct } from '@/lib/types'

interface ProductCardProps {
  product: ScoredProduct
  index: number // 0-indexed, displayed as 01 02 03
}

export function ProductCard({ product, index }: ProductCardProps) {
  const indexLabel = String(index + 1).padStart(2, '0')
  // Base delay per card: 130ms stagger (Alyx-style sequential entrance)
  const base = index * 130

  return (
    <article
      className="animate-card-up"
      style={{ animationDelay: `${base}ms` }}
    >
      {/* Index + price */}
      <div className="flex items-center justify-between mb-4 px-6">
        <span className="font-serif text-[12px] text-stone italic">{indexLabel}</span>
        <span className="text-[11px] tracking-label uppercase text-stone font-medium">
          ${product.price}
        </span>
      </div>

      {/* Image — subtle zoom-out reveal, offset slightly after card */}
      <div
        className="relative aspect-[3/4] bg-warm overflow-hidden mx-6 animate-image-reveal"
        style={{ animationDelay: `${base + 60}ms` }}
      >
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 430px) 100vw, 430px"
        />
      </div>

      {/* Brand + name */}
      <div
        className="px-6 pt-5 pb-2 animate-content-up"
        style={{ animationDelay: `${base + 100}ms` }}
      >
        <p className="text-[11px] tracking-label uppercase text-stone font-medium mb-1">
          {product.brand}
        </p>
        <h2 className="font-serif text-[22px] leading-snug text-ink mb-1">
          {product.name}
        </h2>
      </div>

      {/* Match reasons */}
      {product.matchReasons.length > 0 && (
        <div
          className="mx-6 mb-5 bg-sand px-4 py-4 animate-content-up"
          style={{ animationDelay: `${base + 140}ms` }}
        >
          <ul className="space-y-2">
            {product.matchReasons.slice(0, 3).map((reason, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-[5px] w-[4px] h-[4px] bg-accent flex-shrink-0" />
                <span className="text-[13px] text-ink leading-snug">{reason}</span>
              </li>
            ))}
          </ul>
          {product.fitNotes && (
            <p className="mt-3 pt-3 border-t border-warm text-[13px] text-stone leading-relaxed italic">
              {product.fitNotes}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div
        className="px-6 py-5 flex gap-3 animate-content-up"
        style={{ animationDelay: `${base + 180}ms` }}
      >
        <a
          href={product.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center h-12 bg-ink text-paper text-[10px] tracking-label uppercase font-medium btn-spring"
        >
          Buy now
        </a>
        <Link
          href={`/product/${product.id}`}
          className="flex-1 flex items-center justify-center h-12 border border-rule text-ink text-[10px] tracking-label uppercase font-medium link-spring hover:border-ink transition-colors"
        >
          Details & stores
        </Link>
      </div>
    </article>
  )
}
