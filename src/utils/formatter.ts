export function formatResult(value: number): string {
  if (Number.isInteger(value)) {
    return String(value)
  }
  // Avoid floating point artifacts like 0.30000000000000004
  const rounded = Math.round(value * 1e10) / 1e10
  return String(rounded)
}
