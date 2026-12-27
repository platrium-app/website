"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { quarter } from "@/components/ui/ring"
import { Stage } from "@/components/ui/stage"

const COLUMNS = 8
const PIECES = 48
const PIECE_MB = 4
const IN_FLIGHT = 7

type Phase = "waiting" | "sending" | "cut" | "done" | "again"

const facts: { title: string; text: string; phases: Phase[] }[] = [
  {
    title: "Straight to your storage",
    text: "Your server only hands out addresses. The file itself never passes through it.",
    phases: ["waiting", "sending", "done"],
  },
  {
    title: "A broken upload continues",
    text: "Pieces that have arrived aren’t sent again.",
    phases: ["cut"],
  },
  {
    title: "The same piece is stored once",
    text: "Each piece is named after its content, so a second copy takes no extra space.",
    phases: ["again"],
  },
]

/** Where a piece is in the grid, and how it is turned. Four of them make a ring. */
function place(n: number) {
  const column = n % COLUMNS
  const row = Math.floor(n / COLUMNS)
  const turn = row % 2 ? (column % 2 ? 90 : 180) : column % 2 ? 0 : 270
  return { gridColumn: column + 1, gridRow: row + 1, rotate: `${turn}deg` }
}

function Piece({ n, className, style }: { n: number; className: string; style?: CSSProperties }) {
  const { rotate, ...cell } = place(n)
  return (
    <span className={className} style={{ ...cell, ...style }}>
      <svg viewBox="0 0 100 100" className="block size-full" style={{ rotate }}>
        <path d={quarter} />
      </svg>
    </span>
  )
}

const grid = "grid w-(--grid) grid-cols-8"

const outlines = Array.from({ length: PIECES }, (_, n) => (
  <Piece key={`outline-${n}`} n={n} className="aspect-square fill-white/10" />
))

export function Upload() {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("waiting")
  const [sent, setSent] = useState(0)
  const arrived = phase === "sending" ? Math.max(0, sent - IN_FLIGHT) : Math.min(sent, PIECES)

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPhase("sending")
        seen.disconnect()
      },
      { threshold: 0.5 },
    )
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    if (phase !== "sending") return
    if (arrived >= PIECES) return setPhase("done")
    const next = setTimeout(() => setSent(sent + 1), 130)
    return () => clearTimeout(next)
  }, [phase, sent, arrived])

  const cut = () => {
    setSent(arrived)
    setPhase("cut")
  }
  const restart = () => {
    setSent(0)
    setPhase("sending")
  }

  const action = {
    waiting: { label: "Send the file", run: restart },
    sending: { label: "Cut the connection", run: cut },
    cut: { label: "Reconnect", run: () => setPhase("sending") },
    done: { label: "Send the same file again", run: () => setPhase("again") },
    again: { label: "Start over", run: restart },
  }[phase]

  const status = {
    waiting: "Ready to send.",
    sending: "Sending the pieces.",
    cut: `Connection lost. ${arrived} pieces have arrived, and they stay.`,
    done: "Everything has arrived.",
    again: "Your storage has all the pieces already, so nothing was sent.",
  }[phase]

  return (
    <Stage>
      <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 className="max-w-[13ch]">A file travels in pieces</h2>
          <p className="max-w-[26rem] text-lg text-white/65">
            Platrium cuts every file into pieces of {PIECE_MB}&nbsp;MB. Try to break this upload.
          </p>
        </div>

        <div
          ref={ref}
          className="@container relative mt-14 [--grid:min(100cqw,19rem)] [--x:0px] [--y:calc(-0.75*var(--grid)-7rem)] sm:mt-20 md:[--grid:36cqw] md:[--x:calc(var(--grid)-100cqw)] md:[--y:0px]"
        >
          <div className="flex flex-col items-center gap-28 md:flex-row md:justify-between md:gap-0" aria-hidden="true">
            <div className={grid}>{outlines}</div>
            <div className={`${grid} relative z-10`}>
              {outlines}
              {Array.from({ length: PIECES }, (_, n) => (
                <Piece
                  key={n}
                  n={n}
                  className={`aspect-square transition-transform duration-900 ease-in-out motion-reduce:transition-none ${n % 2 && !(Math.floor(n / COLUMNS) % 2) ? "fill-red" : "fill-blue"}`}
                  style={{ transform: n < sent ? "none" : "translate(var(--x), var(--y))" }}
                />
              ))}
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <div
              className={`h-20 w-px border-l-2 border-dashed md:h-px md:w-[20cqw] md:border-t-2 md:border-l-0 ${phase === "cut" ? "border-red" : "border-white/25"}`}
            />
          </div>
          <p className="absolute -top-8 left-0 text-sm text-white/65 max-md:hidden">Your phone</p>
          <p className="absolute -top-8 left-[64cqw] text-sm text-white/65 max-md:hidden">Your storage</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button look="light" onClick={action.run} className="min-w-56">
              {action.label}
            </Button>
            <p role="status" className="text-white/80">
              {status}
            </p>
          </div>
          <dl className="flex gap-10 tabular-nums">
            <div>
              <dt className="text-sm text-white/65">Through your server</dt>
              <dd className="font-display text-2xl tracking-tight">{Math.min(sent, PIECES)} addresses</dd>
            </div>
            <div>
              <dt className="text-sm text-white/65">To your storage</dt>
              <dd className="font-display text-2xl tracking-tight">{arrived * PIECE_MB} MB</dd>
            </div>
          </dl>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {facts.map(({ title, text, phases }) => (
            <li
              key={title}
              className={`border-t-2 pt-5 transition-colors duration-500 ${phases.includes(phase) ? "border-white" : "border-white/20"}`}
            >
              <h3>{title}</h3>
              <p className="mt-1.5 text-white/65">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-[44rem] text-sm text-white/65">
          This is how it works with Amazon S3 and compatible storage. If your files are on the server’s own disk, the
          server sends and receives the pieces itself.
        </p>
      </div>
    </Stage>
  )
}
