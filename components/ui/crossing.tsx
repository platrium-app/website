import type { ReactNode } from "react"

/** Thin lines around the content and between its columns. They cross, and go on a little after each corner. */
export function Crossing({
  columns,
  children,
  className = "",
}: {
  columns: number
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="*:absolute *:bg-edge">
        <div className="-inset-x-5 top-0 h-px sm:-inset-x-10" />
        <div className="-inset-x-5 bottom-0 h-px sm:-inset-x-10" />
        {Array.from({ length: columns + 1 }, (_, n) => (
          <div
            key={n}
            className={`-inset-y-6 w-px sm:-inset-y-10 ${n % columns ? "hidden lg:block" : ""}`}
            style={{ left: `calc(${(n / columns) * 100}% - ${n === columns ? 1 : 0}px)` }}
          />
        ))}
      </div>
      {children}
    </div>
  )
}
