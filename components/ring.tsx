/** Part of a ring around 0,0. The angles are in degrees, clockwise from the top. */
export function arc(inner: number, outer: number, from: number, to: number) {
  const at = (r: number, angle: number) => {
    const a = ((angle - 90) * Math.PI) / 180
    return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
  }
  const large = to - from > 180 ? 1 : 0
  return `M${at(outer, from)}A${outer} ${outer} 0 ${large} 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 ${large} 0 ${at(inner, from)}Z`
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <path d={arc(35, 96, 93, 357)} className="fill-blue" />
      <path d={arc(35, 96, 0, 90)} className="fill-red" />
    </svg>
  )
}
