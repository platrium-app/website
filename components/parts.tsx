"use client"

import { useState } from "react"
import { arc } from "./ring"

const parts = [
  {
    name: "Storage",
    about: "Holds the pieces of your files.",
    choices: ["Local disk", "Amazon S3", "Ceph", "SeaweedFS", "Other S3-compatible"],
    ring: [63, 177],
    move: "translate(7px, 4px)",
    label: { x: 110, y: 140, anchor: "middle" },
  },
  {
    name: "Index",
    about: "Knows which pieces make up a file.",
    choices: ["Badger, built in", "Amazon DynamoDB"],
    soon: "TiKV",
    ring: [183, 297],
    move: "translate(-7px, 4px)",
    label: { x: -110, y: 140, anchor: "middle" },
  },
  {
    name: "Queues",
    about: "Hold the work that runs in the background.",
    choices: ["Built in", "Redis or Valkey", "Amazon SQS"],
    ring: [303, 417],
    move: "translate(0, -8px)",
    label: { x: 0, y: -158, anchor: "middle" },
  },
] as const

/** Three parts of an installation, and a drawing of the ones that are chosen. */
export function Parts() {
  const [chosen, setChosen] = useState<string[]>(parts.map((p) => p.choices[0]))
  const [last, setLast] = useState(0)

  return (
    <div className="grid items-center gap-x-20 gap-y-14 lg:grid-cols-2">
      <div className="divide-y divide-line border-y border-line">
        {parts.map((part, n) => (
          <fieldset key={part.name} className="py-7">
            <legend className="float-left w-full font-display text-2xl font-semibold tracking-tight">
              {part.name}
            </legend>
            <p className="clear-both text-muted">{part.about}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {part.choices.map((choice) => (
                <label
                  key={choice}
                  className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-base hover:border-black has-checked:border-blue has-checked:bg-blue has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
                >
                  <input
                    type="radio"
                    name={part.name}
                    checked={chosen[n] === choice}
                    onChange={() => {
                      setChosen(chosen.with(n, choice))
                      setLast(n)
                    }}
                    className="sr-only"
                  />
                  {choice}
                </label>
              ))}
              {"soon" in part && <span className="px-2 py-1.5 text-base text-muted">{part.soon} (coming soon)</span>}
            </div>
          </fieldset>
        ))}
      </div>
      <svg viewBox="-215 -180 430 355" className="w-full" role="img" aria-label={`Platrium with ${chosen.join(", ")}`}>
        {parts.map((part, n) => (
          <g key={part.name}>
            <path
              d={arc(48, 112, part.ring[0], part.ring[1])}
              className={`part ${n === last ? "fill-red" : "fill-blue"}`}
              style={{ transform: n === last ? part.move : undefined }}
            />
            <text x={part.label.x} y={part.label.y} textAnchor={part.label.anchor} fontSize="14" className="fill-muted">
              {part.name}
              <tspan x={part.label.x} dy="21" fontSize="17" fontWeight="600" className="fill-black">
                {chosen[n].replace(", built in", "")}
              </tspan>
            </text>
          </g>
        ))}
        <text y="5" textAnchor="middle" fontSize="16" fontWeight="600">
          Platrium
        </text>
      </svg>
    </div>
  )
}
