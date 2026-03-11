'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  {
    href: '/',
    label: 'Home',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" stroke="currentColor">
        <path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      </svg>
    ),
  },
  {
    href: '/results',
    label: 'Results',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" stroke="currentColor">
        <rect x="3" y="3" width="5" height="7" />
        <rect x="12" y="3" width="5" height="4" />
        <rect x="3" y="13" width="5" height="4" />
        <rect x="12" y="10" width="5" height="7" />
      </svg>
    ),
  },
  {
    href: '/profile',
    label: 'Profile',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth="1.5" stroke="currentColor">
        <circle cx="10" cy="7" r="3.5" />
        <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" />
      </svg>
    ),
  },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-paper border-t border-rule z-50">
      <div className="flex">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center py-4 gap-1 transition-colors',
                isActive ? 'text-accent' : 'text-stone hover:text-ink'
              )}
            >
              {item.icon(isActive)}
              <span className="text-[9px] tracking-label uppercase font-medium">
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
      {/* Safe area spacer for iOS */}
      <div className="h-safe-area-inset-bottom" />
    </nav>
  )
}
