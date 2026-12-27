import type { CSSProperties } from "react"

/** One quarter of the ring in the logo, in a box of 100 by 100 with the middle of the ring at 0,100. */
export const quarter = "M3 4A96 96 0 0 1 96 97H36A33 33 0 0 0 3 64Z"

const quarters = [
  { x: 1, y: -1, className: "fill-red" },
  { x: 1, y: 1, className: "fill-blue" },
  { x: -1, y: 1, className: "fill-blue" },
  { x: -1, y: -1, className: "fill-blue" },
]

/** The ring of the logo. With `join`, its pieces come together when the page opens. */
export function Ring({ join, className }: { join?: boolean; className?: string }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={`overflow-visible ${join ? "ring-join" : ""} ${className}`}
      aria-hidden="true"
    >
      {quarters.map(({ x, y, className }, n) => (
        <path
          key={n}
          d="M1.6 -96A96 96 0 0 1 96 -1.6H34A34 34 0 0 0 1.6 -34Z"
          transform={`rotate(${n * 90})`}
          className={className}
          style={{ "--n": n, "--x": x, "--y": y } as CSSProperties}
        />
      ))}
    </svg>
  )
}
