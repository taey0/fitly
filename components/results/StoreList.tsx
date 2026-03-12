import { Store } from '@/lib/types'
import { isConfirmedAvailable } from '@/lib/data/stores'

interface StoreListProps {
  stores: Store[]
  productId: string
}

export function StoreList({ stores, productId }: StoreListProps) {
  if (stores.length === 0) {
    return (
      <div className="px-6 py-8">
        <p className="text-[13px] text-stone">No nearby stores carry this item.</p>
      </div>
    )
  }

  return (
    <div>
      {stores.map((store) => {
        const confirmed = isConfirmedAvailable(store, productId)
        return (
          <div
            key={store.id}
            className="px-6 py-5 border-b border-rule last:border-b-0"
          >
            <div className="flex items-start justify-between gap-4">
              {/* Store info */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-[14px] font-medium text-ink leading-snug">
                    {store.name}
                  </p>
                  {/* Availability badge inline with name */}
                  <span
                    className={`flex-shrink-0 text-[8px] tracking-label uppercase font-medium px-2 py-0.5 ${
                      confirmed
                        ? 'bg-accent text-paper'
                        : 'border border-rule text-stone'
                    }`}
                  >
                    {confirmed ? 'In stock' : 'Check'}
                  </span>
                </div>
                <p className="text-[12px] text-stone">{store.address}</p>
                <p className="text-[12px] text-stone/70">{store.hours}</p>

                {/* Action links */}
                <div className="flex items-center gap-4 mt-2.5">
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-label uppercase font-medium font-sans text-accent hover:opacity-70 transition-opacity"
                  >
                    Directions →
                  </a>
                  <a
                    href={store.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-label uppercase font-medium font-sans text-stone hover:text-ink transition-colors"
                  >
                    Store info
                  </a>
                </div>
              </div>

              {/* Distance — right aligned */}
              <div className="flex-shrink-0 text-right pt-0.5">
                <p className="text-[13px] text-ink font-medium tabular-nums">
                  {store.distance}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
