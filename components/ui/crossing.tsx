import type { ReactNode } from "react"

/** Thin lines around the content and between its columns. They cross: across, they reach both sides of the window. */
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
      <div aria-hidden="true" className="*:absolute">
        <div className="top-0 left-1/2 h-px w-screen -translate-x-1/2 bg-edge" />
        <div className="bottom-0 left-1/2 h-px w-screen -translate-x-1/2 bg-edge" />
        {Array.from({ length: columns + 1 }, (_, n) => (
          <div
            key={n}
            className={`-inset-y-8 w-px bg-[linear-gradient(transparent,var(--color-edge)_4rem_calc(100%-4rem),transparent)] sm:-inset-y-16 ${n % columns ? "hidden lg:block" : ""}`}
            style={{ left: `calc(${(n / columns) * 100}% - ${n === columns ? 1 : 0}px)` }}
          />
        ))}
      </div>
      {children}
    </div>
  )
}
