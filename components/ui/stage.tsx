import type { ReactNode } from "react"

/** A dark area with round corners, almost as wide as the window, for something to try out. */
export function Stage({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className="scroll-mt-18 px-2 sm:px-3">
      <div className={`overflow-hidden rounded-stage bg-stage text-white ${className}`}>
        <div className="scheme-dark">{children}</div>
      </div>
    </section>
  )
}
