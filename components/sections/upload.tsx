"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { field, Ring, ringBox } from "@/components/ui/ring"
import { Stage } from "@/components/ui/stage"

const COLUMNS = 8
const ROWS = 6
const CHUNKS = COLUMNS * ROWS
const CHUNK_MB = 4
const TRACKS = 4
const SECTORS = CHUNKS / TRACKS

/** A chunk leaves every STEP milliseconds and takes FLIGHT, so many are on their way at once. */
const STEP = 45
const FLIGHT = 650
const IN_FLIGHT = Math.ceil(FLIGHT / STEP)

type Phase = "waiting" | "sending" | "cut" | "done" | "again"

const facts: { title: string; text: string; phases: Phase[] }[] = [
  {
    title: "Straight to your storage",
    text: "Many chunks travel at once. Your server only hands out addresses, the file itself never passes through it.",
    phases: ["waiting", "sending", "done"],
  },
  {
    title: "A broken upload continues",
    text: "Chunks that have arrived aren’t sent again.",
    phases: ["cut"],
  },
  {
    title: "The same chunk is stored once",
    text: "Each chunk is named after its content, so a second copy takes no extra space.",
    phases: ["again"],
  },
]

/** Each chunk is a square of the picture and a field on the platter. They leave from all over the picture. */
const chunks = Array.from({ length: CHUNKS }, (_, n) => {
  const cell = (n * 7) % CHUNKS
  const track = n % TRACKS
  const sector = Math.floor(n / TRACKS)
  const inRed = sector < SECTORS / 4
  const outer = inRed ? 192 : 177
  const height = (outer - 72) / TRACKS
  const from = (sector * 360) / SECTORS
  const to = ((sector + 1) * 360) / SECTORS
  const middle = ((from + to) / 2 - 90) * (Math.PI / 180)
  const radius = 72 + (track + 0.5) * height
  return {
    column: cell % COLUMNS,
    row: Math.floor(cell / COLUMNS),
    inRed,
    d: field(
      72 + track * height + (track ? 1 : 0),
      72 + (track + 1) * height - (track < TRACKS - 1 ? 1 : 0),
      from,
      to,
      [sector % 3 === 0 ? 4 : 1, sector % 3 === 2 ? 4 : 1],
    ),
    // Where the middle of the field is on the platter, from 0 to 1.
    x: ((radius * Math.cos(middle) + 196) / 392).toFixed(4),
    y: ((radius * Math.sin(middle) + 196) / 392).toFixed(4),
  }
})

/** The part of the picture, which covers all squares, that one square shows. */
const picture = (column: number, row: number): CSSProperties => ({
  backgroundImage: "url(/shots/boathouse.webp)",
  backgroundSize: "auto calc(var(--w) * 0.75)",
  backgroundPosition: `calc(var(--w) * ${-0.0625 - column / COLUMNS}) calc(var(--w) * ${-row / COLUMNS})`,
})

export function Upload() {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("waiting")
  const [sent, setSent] = useState(0)
  const arrived = phase === "sending" ? Math.max(0, sent - IN_FLIGHT) : Math.min(sent, CHUNKS)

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
    if (arrived >= CHUNKS) return setPhase("done")
    const next = setTimeout(() => setSent(sent + 1), STEP)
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
    sending: "Sending the chunks.",
    cut: `Connection lost. ${arrived} chunks have arrived, and they stay.`,
    done: "Everything has arrived.",
    again: "Your storage has all the chunks already, so nothing was sent.",
  }[phase]

  const complete = phase === "done" || phase === "again"

  return (
    <Stage>
      <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h2 className="max-w-[13ch]">A file travels in chunks</h2>
          <p className="max-w-[26rem] text-lg text-white/65">
            Platrium cuts every file into chunks of {CHUNK_MB}&nbsp;MB. Try to break this upload.
          </p>
        </div>

        <div ref={ref} className="@container mt-14 sm:mt-20" aria-hidden="true">
          {/* --w is the width of the picture, --t its top, --p the size of the platter, and --px and --py its place. */}
          <div className="relative h-[calc(var(--py)+var(--p))] [--p:84cqw] [--px:8cqw] [--py:calc(75cqw+4rem)] [--t:0px] [--w:100cqw] md:[--p:40cqw] md:[--px:60cqw] md:[--py:0px] md:[--t:3.25cqw] md:[--w:44cqw]">
            {chunks.map((chunk, n) => {
              const place: CSSProperties = {
                left: `calc(var(--w) * ${chunk.column / COLUMNS})`,
                top: `calc(var(--t) + var(--w) * ${chunk.row / COLUMNS})`,
                ...picture(chunk.column, chunk.row),
              }
              const size = "absolute size-[calc(var(--w)/8-2px)] rounded-[3px]"
              return (
                <div key={n}>
                  <div className={`${size} opacity-20`} style={place} />
                  <div
                    className={`${size} z-10 motion-reduce:transition-none`}
                    style={{
                      ...place,
                      transition: `transform ${FLIGHT}ms cubic-bezier(0.5, 0, 0.3, 1), opacity 120ms ${n < sent ? FLIGHT - 120 : 0}ms`,
                      ...(n < sent && {
                        opacity: 0,
                        transform: `translate(calc(var(--px) + var(--p) * ${chunk.x} - var(--w) * ${(chunk.column + 0.5) / COLUMNS}), calc(var(--py) - var(--t) + var(--p) * ${chunk.y} - var(--w) * ${(chunk.row + 0.5) / COLUMNS})) scale(0.45)`,
                      }),
                    }}
                  />
                </div>
              )
            })}
            <div className="absolute top-(--py) left-(--px) size-(--p)">
              <svg viewBox={ringBox} className="size-full">
                {chunks.map((chunk, n) => (
                  <g key={n}>
                    <path d={chunk.d} className="fill-white/10" />
                    <path
                      d={chunk.d}
                      className={`${chunk.inRed ? "fill-red" : "fill-blue"} motion-reduce:transition-none`}
                      style={{
                        opacity: n < sent ? 1 : 0,
                        transition: `opacity 150ms ${n < sent ? FLIGHT - 150 : 0}ms`,
                      }}
                    />
                  </g>
                ))}
              </svg>
              <div className={`absolute inset-0 transition-opacity duration-500 ${complete ? "" : "opacity-0"}`}>
                <Ring className="size-full" />
              </div>
            </div>
          </div>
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
              <dd className="font-display text-2xl tracking-tight">{Math.min(sent, CHUNKS)} addresses</dd>
            </div>
            <div>
              <dt className="text-sm text-white/65">To your storage</dt>
              <dd className="font-display text-2xl tracking-tight">{arrived * CHUNK_MB} MB</dd>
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
          server sends and receives the chunks itself.
        </p>
      </div>
    </Stage>
  )
}
