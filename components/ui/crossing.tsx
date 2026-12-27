import type { ReactNode } from "react"

type Props = {
  /** Where the vertical lines are, in percent of the width. */
  at: number[]
  /** Whether the columns are below each other on phones, so that only the outer lines are left there. */
  stacks?: boolean
  children: ReactNode
  className?: string
}

/** Thin lines around the content and between its columns. They cross: across, they reach both sides of the window. */
export function Crossing({ at, stacks, children, className = "" }: Props) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="pointer-events-none *:absolute">
        <div className="top-0 left-1/2 h-px w-screen -translate-x-1/2 bg-edge" />
        <div className="bottom-0 left-1/2 h-px w-screen -translate-x-1/2 bg-edge" />
        {at.map((x) => (
          <div
            key={x}
            className={`-inset-y-8 w-px bg-[linear-gradient(transparent,var(--color-edge)_4rem_calc(100%-4rem),transparent)] sm:-inset-y-16 ${stacks && x % 100 ? "hidden lg:block" : ""}`}
            style={{ left: `calc(${x}% - ${x / 100}px)` }}
          />
        ))}
      </div>
      {children}
    </div>
  )
}
