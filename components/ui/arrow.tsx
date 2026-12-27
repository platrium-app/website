/** Points out of the page. */
export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`stroke-current stroke-[1.75] ${className}`} aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" />
    </svg>
  )
}
