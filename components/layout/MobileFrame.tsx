// Constrains content to mobile width on desktop.
// Feels like a native mobile app regardless of viewport.
export function MobileFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen relative overflow-hidden bg-paper">
        {children}
      </div>
    </div>
  )
}
