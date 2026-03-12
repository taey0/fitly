// Re-renders on every route change (unlike layout.tsx which persists).
// This gives every page a consistent fade-up entrance on navigation.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-page-enter min-h-screen">
      {children}
    </div>
  )
}
