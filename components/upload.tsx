"use client"

import { useEffect, useRef, useState } from "react"
import { arc } from "./ring"

const pieces = [
  { from: 93, to: 177, x: 14, y: 14 },
  { from: 183, to: 267, x: -14, y: 14 },
  { from: 273, to: 357, x: -14, y: -14 },
  { from: 3, to: 87, x: 14, y: -14, red: true },
]

/** A file leaves the phone in pieces and arrives in the storage. Plays once when it is first seen. */
export function Upload() {
  const ref = useRef<SVGSVGElement>(null)
  const [plays, setPlays] = useState(0)

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPlays(1)
        seen.disconnect()
      },
      { threshold: 0.6 },
    )
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])

  return (
    <div>
      <svg
        ref={ref}
        viewBox="0 0 480 430"
        className="w-full"
        role="img"
        aria-label="The server sends addresses to the phone. The phone sends the four pieces of a file straight to the storage."
      >
        <g fontSize="17" textAnchor="middle" className="fill-black">
          <rect x="165" y="12" width="150" height="62" rx="10" className="fill-black" />
          <text x="240" y="49" fontWeight="600" className="fill-white">
            Your server
          </text>
          <text x="80" y="420">
            Your phone
          </text>
          <text x="400" y="420">
            Your storage
          </text>
          <text x="66" y="130" textAnchor="start" className="fill-muted">
            Addresses
          </text>
        </g>
        <rect x="24" y="180" width="112" height="212" rx="20" fill="#fff" stroke="#000" strokeWidth="2" />
        <path d="M66 193h28" stroke="#000" strokeWidth="4" strokeLinecap="round" />
        <rect x="334" y="180" width="132" height="212" rx="6" fill="#fff" stroke="#000" strokeWidth="2" />
        <path d="M334 345h132M334 368h132" stroke="#000" strokeWidth="2" />
        <path d="M148 262h168m-9-8 9 8-9 8" fill="none" stroke="#000" strokeWidth="2" />

        <g key={plays} className={plays ? "play" : undefined}>
          <g className="address">
            <path
              d="M190 76C180 130 160 150 118 172"
              fill="none"
              stroke="#000"
              strokeWidth="2"
              strokeDasharray="3 6"
              strokeLinecap="round"
            />
            <path d="m129 161-11 11 15 1" fill="none" stroke="#000" strokeWidth="2" />
          </g>
          {pieces.map((p) => (
            <path
              key={p.from}
              d={arc(15, 40, p.from, p.to)}
              transform="translate(80 262)"
              className="fill-none stroke-blue"
              strokeDasharray="2 3"
            />
          ))}
          <g transform="translate(400 262)">
            {pieces.map((p, n) => (
              <path
                key={p.from}
                d={arc(15, 40, p.from, p.to)}
                className={`piece ${p.red ? "fill-red" : "fill-blue"}`}
                style={{ "--n": n, "--x": `${p.x}px`, "--y": `${p.y}px` } as React.CSSProperties}
              />
            ))}
          </g>
        </g>
      </svg>
      <button
        type="button"
        onClick={() => setPlays(plays + 1)}
        className="mt-6 cursor-pointer underline decoration-1 underline-offset-4 hover:decoration-2 motion-reduce:hidden"
      >
        Play again
      </button>
    </div>
  )
}
