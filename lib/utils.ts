export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

// Remove hyphens from stored enum values for display ("clean-casual" → "clean casual")
export function displayValue(str: string): string {
  return str.replace(/-/g, ' ')
}

// Format an array of values for display, removing hyphens
export function displayList(arr: string[]): string {
  return arr.map(displayValue).join(', ')
}
