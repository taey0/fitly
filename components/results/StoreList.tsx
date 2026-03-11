import { Store } from '@/lib/types'
import { isConfirmedAvailable } from '@/lib/data/stores'

interface StoreListProps {
  stores: Store[]
  productId: string
}

export function StoreList({ stores, productId }: StoreListProps) {
  if (stores.length === 0) {
    return (
      <div className="px-6 py-8 text-center">
        <p className="text-[13px] text-stone">No nearby stores found for this item.</p>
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
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-ink leading-snug">
                  {store.name}
                </p>
                <p className="text-[12px] text-stone mt-0.5">{store.address}</p>
                <p className="text-[12px] text-stone">{store.city}</p>
                <p className="text-[11px] text-stone mt-1.5">{store.hours}</p>

                {/* Action links */}
                <div className="flex items-center gap-4 mt-2.5">
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-label uppercase font-medium text-accent underline underline-offset-2"
                  >
                    Directions
                  </a>
                  <a
                    href={store.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] tracking-label uppercase font-medium text-stone underline underline-offset-2"
                  >
                    Store info
                  </a>
                </div>
              </div>

              <div className="flex-shrink-0 text-right">
                <p className="text-[13px] text-ink font-medium">{store.distance}</p>
                <span
                  className={`inline-block mt-1.5 text-[9px] tracking-label uppercase font-medium px-2 py-0.5 ${
                    confirmed
                      ? 'bg-accent text-paper'
                      : 'border border-rule text-stone'
                  }`}
                >
                  {confirmed ? 'In stock' : 'Check stock'}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
