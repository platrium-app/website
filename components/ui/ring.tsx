/** The exact shapes of the logo around 0,0. The red part is larger, like a region of a disk platter. */
const blue = "M-4 -176.95A177 177 0 1 0 176.95 4H71.89A72 72 0 1 1 -4 -71.89Z"
const red = "M4 -191.96A192 192 0 0 1 191.96 -4H71.89A72 72 0 0 0 4 -71.89Z"

export const ringBox = "-196 -196 392 392"

/** The logo. With `join`, its two parts come together in a straight line when the page opens. */
export function Ring({ join, className }: { join?: boolean; className?: string }) {
  return (
    <svg viewBox={ringBox} className={`overflow-visible ${className}`} aria-hidden="true">
      <path d={blue} className={`fill-blue ${join ? "join [--from:-34px,34px]" : ""}`} />
      <path d={red} className={`fill-red ${join ? "join [--from:60px,-60px]" : ""}`} />
    </svg>
  )
}

/** One field of a ring between two radii. The angles are in degrees, and `gaps` is the space left at each end. */
export function field(inner: number, outer: number, from: number, to: number, gaps: [number, number]) {
  const at = (r: number, angle: number, gap: number) => {
    const a = ((angle - 90) * Math.PI) / 180 + Math.asin(gap / r)
    return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
  }
  const [start, end] = gaps
  return `M${at(outer, from, start)}A${outer} ${outer} 0 0 1 ${at(outer, to, -end)}L${at(inner, to, -end)}A${inner} ${inner} 0 0 0 ${at(inner, from, start)}Z`
}
