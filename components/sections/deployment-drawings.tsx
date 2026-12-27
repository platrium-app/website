import type { ReactNode } from "react"

const SQUARE = 12
const STEP = 20

const at = (seconds: number) => ({ animationDelay: `${seconds}s` })
const count = (length: number) => Array.from({ length }, (_, n) => n)

function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      className="w-full max-w-88 stroke-edge group-hover:**:[animation-play-state:paused]"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

/** Four organizations. Each lights up alone. */
export function Tenants() {
  return (
    <Drawing>
      {count(4).map((org) => (
        <g key={org} transform={`translate(${org * 82} 0)`}>
          <rect x="0.5" y="0.5" width="73" height="111" />
          {count(12).map((n) => (
            <rect
              key={n}
              x={11 + (n % 3) * STEP}
              y={20 + Math.floor(n / 3) * STEP}
              width={SQUARE}
              height={SQUARE}
              className={`stroke-none motion-safe:animate-light ${org === 0 ? "fill-accent" : "fill-edge"}`}
              style={at(org * 1.5)}
            />
          ))}
        </g>
      ))}
    </Drawing>
  )
}

/** Chunks that go from one storage to the other, one after the other, and back. Without motion, half of them are there. */
export function Move() {
  return (
    <Drawing>
      <rect x="0.5" y="0.5" width="99" height="111" />
      <rect x="220.5" y="0.5" width="99" height="111" />
      <path d="M100 56.5H220" strokeDasharray="4 4" />
      {count(16).map((n) => (
        <rect
          key={n}
          x={14 + (3 - Math.floor(n / 4)) * STEP}
          y={20 + (n % 4) * STEP}
          width={SQUARE}
          height={SQUARE}
          className={`stroke-none motion-safe:animate-move ${n < 8 ? "translate-x-[220px] fill-accent" : "fill-edge"}`}
          style={at(n * 0.18)}
        />
      ))}
    </Drawing>
  )
}

/** Servers on one line. One at a time goes away and comes back, and the others stay. */
export function Servers() {
  return (
    <Drawing>
      <path d="M0 8.5H320" />
      {count(5).map((server) => (
        <g key={server} transform={`translate(${server * 66} 0)`}>
          <path d="M28.5 8V28" />
          <rect x="0.5" y="28.5" width="55" height="83" strokeDasharray="4 4" />
          <g className="motion-safe:animate-serve" style={at(server * 1.5)} opacity={server === 3 ? 0 : 1}>
            <rect x="0.5" y="28.5" width="55" height="83" className="fill-page" />
            {count(3).map((n) => (
              <path key={n} d={`M10 ${50.5 + n * 20}H34`} />
            ))}
            {count(3).map((n) => (
              <rect key={n} x="40" y={48 + n * 20} width="5" height="5" className="fill-accent stroke-none" />
            ))}
          </g>
        </g>
      ))}
    </Drawing>
  )
}
