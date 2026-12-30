import type { CSSProperties, ReactNode } from "react"
import { field } from "@/components/ui/ring"

/*
 * All drawings follow one clock, --t, which goes from 0 to 1 and back (`.clock` in globals.css). A `step` is a part of
 * that time: inside it, --e goes from 0 to 1. Without motion the clock stands at 1, so everything has arrived.
 */
const step = (at: number, length: number, style?: CSSProperties) =>
  ({ "--at": at.toFixed(3), "--for": length, ...style }) as CSSProperties
const move = (x: number, y: number): CSSProperties => ({
  translate: `calc(var(--e) * ${x.toFixed(1)}px) calc(var(--e) * ${y.toFixed(1)}px)`,
})
const tint = (color: string): CSSProperties => ({
  fill: `color-mix(in srgb, ${color} calc(var(--e) * 100%), var(--color-edge))`,
})
const redden = tint("var(--color-accent)")
const appear: CSSProperties = { opacity: "var(--e)" }

const SIZE = 12
const STEP = 20
const count = (length: number) => Array.from({ length }, (_, n) => n)

function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="-1 -1 402 262" fill="none" className="clock w-full stroke-edge" aria-hidden="true">
      {children}
    </svg>
  )
}

type LabelProps = { x: number; y: number; middle?: boolean; end?: boolean; children: ReactNode }

function Label({ x, y, middle, end, children }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={middle ? "middle" : end ? "end" : "start"}
      className="fill-muted stroke-none text-[12px] max-sm:text-[14px]"
    >
      {children}
    </text>
  )
}

function Box({ x, y, w, h, className }: { x: number; y: number; w: number; h: number; className?: string }) {
  return <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} className={className} />
}

function Chunk({
  x,
  y,
  className = "fill-edge",
  style,
}: {
  x: number
  y: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <rect
      x={x}
      y={y}
      width={SIZE}
      height={SIZE}
      className={`stroke-none ${style ? "step" : ""} ${className}`}
      style={style}
    />
  )
}

/** An empty place for a chunk. */
const Place = ({ x, y }: { x: number; y: number }) => <Box x={x} y={y} w={SIZE} h={SIZE} />

const SCALE = 0.44
const FIELDS = 16
/** The logo in 16 fields, 8 on each of two tracks. The first two of a track are the red part. */
const fields = count(FIELDS).map((n) => {
  const sector = n % 8
  const track = Math.floor(n / 8)
  const isRed = sector < 2
  const height = ((isRed ? 192 : 177) - 72) / 2
  const angle = (sector * 45 + 22.5 - 90) * (Math.PI / 180)
  const radius = 72 + (track + 0.5) * height
  return {
    isRed,
    d: field(72 + track * height + track, 72 + (track + 1) * height - 1 + track, sector * 45, sector * 45 + 45, [
      sector % 2 ? 1 : 4,
      sector % 2 ? 4 : 1,
    ]),
    x: 295 + radius * Math.cos(angle) * SCALE,
    y: 121 + radius * Math.sin(angle) * SCALE,
  }
})
const isNew = (n: number) => n % 3 === 2
const stored = [
  ...fields.filter(({ isRed }) => !isRed).map((f, n) => ({ ...f, n, top: 22, at: n * 0.03 })),
  ...fields.filter(({ isRed }) => isRed).map((f, n) => ({ ...f, n: n * 3 + 2, top: 148, at: 0.56 + n * 0.06 })),
]

/** Two versions of a file. All of the first one is stored, but only the chunks of the second that are new. */
export function Chunks() {
  const place = (n: number, top: number) => ({ x: 10 + (n % 4) * STEP, y: top + 10 + Math.floor(n / 4) * STEP })
  return (
    <Drawing>
      <Label x={0} y={13}>
        Version 1
      </Label>
      <Label x={0} y={139}>
        Version 2
      </Label>
      <Label x={0} y={239}>
        Only 4 chunks are new
      </Label>
      <Label x={190} y={13}>
        Configured Storage
      </Label>
      <Box x={190} y={22} w={210} h={198} />
      {[22, 148].map((top) => (
        <g key={top}>
          <Box x={0} y={top} w={92} h={72} />
          {count(12).map((n) => (
            <Place key={n} {...place(n, top)} />
          ))}
        </g>
      ))}
      {count(12).map((n) => !isNew(n) && <Chunk key={n} {...place(n, 148)} />)}
      <g transform={`translate(295 121) scale(${SCALE})`} className="stroke-none">
        {stored.map(({ d, isRed, at }) => (
          <g key={d}>
            <path d={d} className="fill-ink/10" />
            <path d={d} className={`step ${isRed ? "fill-red" : "fill-blue"}`} style={step(at + 0.17, 0.03, appear)} />
          </g>
        ))}
      </g>
      {stored.map(({ x, y, n, top, at, isRed }) => {
        const from = place(n, top)
        return (
          <Chunk
            key={at}
            {...from}
            className={isRed ? "fill-red" : "fill-blue"}
            style={step(at, 0.2, { ...move(x - from.x - 6, y - from.y - 6), opacity: "calc((1 - var(--p)) * 8)" })}
          />
        )
      })}
    </Drawing>
  )
}

/** The engine hands out presigned URLs (blue), and the chunks go to the storage on many lanes. */
export function Transfers() {
  return (
    <Drawing>
      <Label x={0} y={250}>
        Your device
      </Label>
      <Label x={400} y={250} end>
        Configured Storage
      </Label>
      <Box x={0} y={120} w={92} h={112} />
      <Box x={308} y={120} w={92} h={112} />
      <Box x={138} y={10} w={124} h={40} />
      <Label x={200} y={34} middle>
        Platrium Engine
      </Label>
      <path d="M138 30.5H46.5V120" strokeDasharray="4 4" />
      {count(3).map((n) => (
        <g key={n} className="step" style={step(n * 0.06, 0.12, move(-88, 0))}>
          <rect
            x="130"
            y="26"
            width="9"
            height="9"
            className="step fill-blue stroke-none"
            style={step(0.12 + n * 0.06, 0.12, { ...move(0, 84), opacity: "calc((1 - var(--p)) * 8)" })}
          />
        </g>
      ))}
      {count(5).map((lane) => (
        <path key={lane} d={`M92 ${136.5 + lane * STEP}H308`} />
      ))}
      {count(20).map((n) => {
        const lane = n % 5
        const turn = Math.floor(n / 5)
        return (
          <Chunk
            key={n}
            x={10 + (3 - turn) * STEP}
            y={130 + lane * STEP}
            style={step(0.18 + turn * 0.14 + [0, 0.06, 0.02, 0.08, 0.04][lane], 0.3, { ...move(308, 0), ...redden })}
          />
        )
      })}
    </Drawing>
  )
}

const apps = ["Web", "iPhone", "Mac", "Android", "Command line"]

/** Every app sends its chunks through the same code. */
export function Sdk() {
  return (
    <Drawing>
      {apps.map((app, n) => (
        <path key={app} d={`M50 ${25 + n * 46}L200 117`} />
      ))}
      <path d="M200 117.5H308" />
      <Box x={308} y={61} w={92} h={112} />
      <Label x={400} y={191} end>
        Configured Storage
      </Label>
      {count(20).map((n) => {
        const y = 25 + (n % 5) * 46
        const at = n * 0.03
        return (
          <g key={n} className="step" style={step(at, 0.2, move(150, 117 - y))}>
            <Chunk
              x={44}
              y={y - 6}
              style={step(at + 0.2, 0.2, {
                ...move(124 + (3 - Math.floor(n / 5)) * STEP, (((n * 2) % 5) - 2) * STEP),
                ...redden,
              })}
            />
          </g>
        )
      })}
      {apps.map((app, n) => (
        <g key={app}>
          <Box x={0} y={10 + n * 46} w={100} h={30} className="fill-page" />
          <Label x={50} y={29 + n * 46} middle>
            {app}
          </Label>
        </g>
      ))}
      <Box x={156} y={77} w={88} h={80} className="fill-page" />
      <Label x={200} y={121} middle>
        Rust SDK
      </Label>
    </Drawing>
  )
}

const watched = [0, 1, 2, 3, 12, 13, 14, 15, 16]
const fetched = (turn: number) => turn * 0.07 + (turn > 3 ? 0.2 : 0)

/** A film of 20 chunks. Somebody watches the start and skips ahead. Only those chunks are fetched, and then stitched. */
export function Streaming() {
  const x = (n: number) => 24 + n * 18
  return (
    <Drawing>
      <Box x={0} y={0} w={400} h={132} />
      <Label x={12} y={19}>
        Holiday.mp4
      </Label>
      <path d="M0 28.5H400" />
      <path d="M191 46V78L217 62Z" className="fill-edge stroke-none" />
      <Box x={0} y={192} w={400} h={68} />
      <Label x={12} y={211}>
        Remote Storage
      </Label>
      <path d="M0 220.5H400" />
      {count(20).map((n) => (
        <g key={n}>
          <Place x={x(n)} y={101} />
          <Chunk x={x(n)} y={234} />
        </g>
      ))}
      {watched.map((n, turn) => (
        <g key={n}>
          <Chunk x={x(n)} y={234} style={step(fetched(turn), 0.16, { ...move(0, -133), ...redden })} />
          {watched[turn - 1] === n - 1 && (
            <rect
              x={x(n) - 7}
              y="101"
              width="8"
              height={SIZE}
              className="step fill-accent stroke-none"
              style={step(fetched(turn) + 0.16, 0.03, appear)}
            />
          )}
        </g>
      ))}
      <g className="step" style={step(0.12, 0.24, move(56, 0))}>
        <g className="step" style={step(0.4, 0.06, move(160, 0))}>
          <g className="step" style={step(0.6, 0.34, move(74, 0))}>
            <path d="M24 93V121" className="stroke-ink stroke-2" />
          </g>
        </g>
      </g>
      <Box x={0} y={147} w={400} h={30} className="fill-page" />
      <Label x={200} y={166} middle>
        Rust SDK in a service worker
      </Label>
    </Drawing>
  )
}

const files = ["Contract.docx", "Floor plan.pdf", "Holiday.mp4", "Budget.xlsx", "Notes.txt"]

/** All files are listed. The chunks of one come when it is opened. */
export function VirtualDrive() {
  return (
    <Drawing>
      <Box x={0} y={0} w={236} h={260} />
      <Label x={12} y={19}>
        Finder
      </Label>
      <path d="M0 28.5H236" />
      <Box x={260} y={0} w={140} h={260} />
      <Label x={330} y={19} middle>
        Configured Storage
      </Label>
      <path d="M260 28.5H400" />
      {files.map((name, row) => {
        const y = 45 + row * 46
        const opens = { 1: 0.02, 3: 0.52 }[row]
        return (
          <g key={name}>
            {opens !== undefined && (
              <rect
                x="1"
                y={y - 13}
                width="234"
                height="38"
                className="step fill-ink/10 stroke-none"
                style={step(opens, 0.05, appear)}
              />
            )}
            <Label x={12} y={y + 10}>
              {name}
            </Label>
            {count(5).map((n) => (
              <g key={n}>
                <Place x={130 + n * STEP} y={y} />
                <Chunk x={284 + n * STEP} y={y} />
                {opens !== undefined && (
                  <Chunk
                    x={284 + n * STEP}
                    y={y}
                    style={step(opens + 0.06 + n * 0.045, 0.2, { ...move(-154, 0), ...redden })}
                  />
                )}
              </g>
            ))}
          </g>
        )
      })}
    </Drawing>
  )
}

const changes = [
  { item: 5, at: 0.06 },
  { item: 2, at: 0.52 },
]

/** Two changes in a drive. Each raises its generation, and every device takes over what is new. */
export function Sync() {
  const items = (left: number, top: number, delay: number) => (
    <>
      <Box x={left} y={top} w={92} h={52} />
      {count(8).map((n) => {
        const change = changes.find(({ item }) => item === n)
        const place = { x: left + 10 + (n % 4) * STEP, y: top + 10 + Math.floor(n / 4) * STEP }
        return <Chunk key={n} {...place} style={change && step(change.at + delay, 0.05, redden)} />
      })}
    </>
  )
  return (
    <Drawing>
      {["Web", "Mac", "iPhone"].map((device, n) => {
        const top = 18 + n * 88
        return (
          <g key={device}>
            <Label x={308} y={top - 7}>
              {device}
            </Label>
            <path d={`M92 132L308 ${top + 26}`} />
            {items(308, top, 0.36)}
            {changes.map(({ at }) => (
              <g key={at} className="step" style={step(at + 0.06, 0.02, appear)}>
                <Chunk
                  x={86}
                  y={126}
                  className="fill-accent"
                  style={step(at + 0.08, 0.3, { ...move(216, top + 26 - 132), opacity: "calc((1 - var(--p)) * 8)" })}
                />
              </g>
            ))}
          </g>
        )
      })}
      <rect x="0" y="106" width="92" height="52" className="fill-page stroke-none" />
      {items(0, 106, 0)}
      <Label x={0} y={176}>
        Generation
      </Label>
      {[41, 42, 43].map((number, n) => (
        <g key={number} className="step" style={n ? step(changes[n - 1].at, 0.01, appear) : undefined}>
          <rect x="75" y="164" width="30" height="16" className="fill-page stroke-none" />
          <text x="76" y="176" className="fill-ink stroke-none text-[12px] font-medium max-sm:text-[14px]">
            {number}
          </text>
        </g>
      ))}
    </Drawing>
  )
}

/** Questions go to the engine and come back answered. A subscription only sends, whenever something happens. */
export function Api() {
  const x = (n: number) => 10 + (3 - n) * STEP
  const answer = (n: number, y: number, at: number, time: number) => (
    <g key={n} className="step" style={step(at, time, move(300, 0))}>
      <Chunk x={x(n)} y={y} style={step(at + time, time, { ...move(-300, 0), ...redden })} />
    </g>
  )
  return (
    <Drawing>
      <Label x={0} y={13}>
        Any app
      </Label>
      <Label x={308} y={13}>
        Engine
      </Label>
      <Box x={0} y={22} w={92} h={238} />
      {["GraphQL", "Subscriptions", "REST"].map((name, lane) => (
        <g key={name}>
          <Label x={200} y={50 + lane * 80} middle>
            {name}
          </Label>
          <path d={`M92 ${61.5 + lane * 80}H308`} />
          {count(4).map((n) => (
            <Place key={n} x={x(n)} y={55 + lane * 80} />
          ))}
        </g>
      ))}
      {count(4).map((n) => answer(n, 55, n * 0.2, 0.17))}
      {count(4).map((n) => (
        <Chunk
          key={n}
          x={x(n) + 300}
          y={135}
          className="fill-accent"
          style={step(0.06 + n * 0.23, 0.2, move(-300, 0))}
        />
      ))}
      {count(4).map((n) => answer(n, 215, n * 0.09, 0.3))}
      <Box x={308} y={22} w={92} h={238} className="fill-page" />
    </Drawing>
  )
}

/** When a server joins. The first two of a row are there from the start. */
const joins = [-0.1, -0.02, 0.12, 0.28, 0.44]

/** Engines and workers join one after the other, and get their share at once. */
export function Scale() {
  const row = (name: string, source: string, top: number, late: number, color: "accent" | "blue") => (
    <g transform={`translate(0 ${top})`}>
      {joins.map((joins, n) => {
        const x = n * 82
        const at = joins + late
        const turns = count(4).map((turn) => at + 0.1 + turn * 0.1)
        return (
          <g key={n}>
            <path d={`M${x + 36.5} 28V64`} strokeDasharray="4 4" />
            {turns.map((at) => (
              <Chunk
                key={at}
                x={x + 30}
                y={8}
                className={color === "blue" ? "fill-blue" : "fill-accent"}
                style={step(at, 0.12, move(0, 76))}
              />
            ))}
            <Box x={x} y={64} w={72} h={50} className="fill-page" />
            <g className="step" style={step(at, 0.05, appear)}>
              <Label x={x + 36} y={85} middle>
                {name}
              </Label>
              {turns.map((at, light) => (
                <rect
                  key={at}
                  x={x + 18 + light * 10}
                  y="96"
                  width="6"
                  height="6"
                  className="step stroke-none"
                  style={step(at + 0.1, 0.03, tint(color === "blue" ? "#06f" : "var(--color-accent)"))}
                />
              ))}
            </g>
          </g>
        )
      })}
      <Box x={0} y={0} w={400} h={28} className="fill-page" />
      <Label x={200} y={18} middle>
        {source}
      </Label>
    </g>
  )
  return (
    <Drawing>
      {row("Engine", "Client Requests", 0, 0, "blue")}
      {row("Worker", "Jobs (Ex. Storage Events, Notifications, etc.)", 146, 0.02, "accent")}
    </Drawing>
  )
}

/** All programs report to one collector, which passes metrics and traces on. */
export function Telemetry() {
  const colors = ["accent", "blue"] as const
  const fill = { accent: "fill-accent", blue: "fill-blue" }
  return (
    <Drawing>
      <Label x={200} y={13} middle>
        OpenTelemetry
      </Label>
      <Label x={354} y={13} middle>
        Ex. Grafana
      </Label>
      {["Conduit", "Engine", "Worker"].map((name, n) => {
        const y = 22 + n * 89
        return (
          <g key={name}>
            <path d={`M92 ${y + 30.5}H154`} />
            {count(6).map((turn) => (
              <Chunk
                key={turn}
                x={70}
                y={y + 24.5}
                className={fill[colors[turn % 2]]}
                style={step(turn * 0.12 + n * 0.04, 0.14, move(100, 0))}
              />
            ))}
            <Box x={0} y={y} w={92} h={60} className="fill-page" />
            <Label x={46} y={y + 34} middle>
              {name}
            </Label>
          </g>
        )
      })}
      {colors.map((color, n) => (
        <g key={color}>
          <path d={`M246 ${76.5 + n * 130}H308`} />
          {count(6).map((turn) => (
            <Chunk
              key={turn}
              x={220}
              y={70.5 + n * 130}
              className={fill[color]}
              style={step(0.16 + turn * 0.12 + n * 0.06, 0.12, move(100, 0))}
            />
          ))}
        </g>
      ))}
      <Box x={154} y={22} w={92} h={238} className="fill-page" />
      <Label x={200} y={145} middle>
        Collector
      </Label>
      <Box x={308} y={22} w={92} h={108} className="fill-page" />
      <Label x={318} y={42}>
        Metrics
      </Label>
      {[22, 34, 28, 48, 40, 60].map((height, n) => (
        <rect
          key={n}
          x={318 + n * 12.4}
          y={120 - height}
          width="10"
          height={height}
          className="step origin-bottom fill-accent stroke-none [transform-box:fill-box]"
          style={step(0.26 + n * 0.12, 0.1, { scale: "1 var(--e)" })}
        />
      ))}
      <Box x={308} y={152} w={92} h={108} className="fill-page" />
      <Label x={318} y={172}>
        Traces
      </Label>
      {[
        [0, 72],
        [6, 46],
        [14, 26],
        [44, 28],
        [52, 14],
      ].map(([x, width], n) => (
        <rect
          key={n}
          x={318 + x}
          y={184 + n * 14}
          width={width}
          height="8"
          className="step origin-left fill-blue stroke-none [transform-box:fill-box]"
          style={step(0.32 + n * 0.13, 0.1, { scale: "var(--e) 1" })}
        />
      ))}
    </Drawing>
  )
}
