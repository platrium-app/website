"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

/** `alone` lists what only one server can use, so a cluster can't have it. */
const parts = [
  {
    name: "Database",
    about: "People and permissions",
    choices: ["SQLite", "PostgreSQL", "MySQL", "MariaDB"],
    alone: "SQLite",
  },
  {
    name: "Storage",
    about: "The content of your files",
    choices: ["Local disk", "Amazon S3", "Ceph", "SeaweedFS", "Other S3-compatible"],
  },
  {
    name: "Queues",
    about: "Work in the background",
    choices: ["Built in", "Redis or Valkey", "Amazon SQS"],
    alone: "Built in",
  },
  {
    name: "File index",
    about: "The chunks of each file",
    choices: ["Badger, built in", "Amazon DynamoDB"],
    alone: "Badger, built in",
    planned: "TiKV",
  },
]

const setups = [
  {
    name: "Home lab",
    text: "One program with everything built in, on a computer as small as a Raspberry Pi.",
    chosen: ["SQLite", "Local disk", "Built in", "Badger, built in"],
    users: ["You and your family"],
    programs: ["Platrium"],
  },
  {
    name: "On-premises",
    text: "Your own server, with the database and the storage that you already run.",
    chosen: ["PostgreSQL", "Ceph", "Redis or Valkey", "Badger, built in"],
    users: ["Your organization"],
    programs: ["Platrium"],
  },
  {
    name: "Cloud provider",
    text: "Many organizations on one cluster. Each has its own people, files and sign-in.",
    chosen: ["PostgreSQL", "Amazon S3", "Amazon SQS", "Amazon DynamoDB"],
    users: ["Org A", "Org B", "Org C", "Org D"],
    programs: ["Engine", "Engine", "Worker", "Worker"],
    cluster: true,
  },
]

const facts = [
  [
    "Multi-tenant from the ground up",
    "Everything belongs to an organization. More than one needs the Enterprise Edition.",
  ],
  ["Move storage while people work", "Every file can be opened during the move, and nothing has to be restarted."],
  ["Add or stop servers at any time", "In a cluster, no server keeps anything that another one needs."],
]

/** A row of blocks. All four places are always there, so blocks grow and shrink when their number changes. */
function Row({ blocks, className }: { blocks: string[]; className: string }) {
  return (
    <ul className="flex">
      {[0, 1, 2, 3].map((n) => (
        <li
          key={n}
          aria-hidden={!blocks[n]}
          className={`min-w-0 basis-0 overflow-hidden transition-[flex-grow,opacity] duration-500 ease-in-out motion-reduce:transition-none ${blocks[n] ? "grow" : "grow-0 opacity-0"}`}
        >
          <div
            className={`grid place-items-center truncate font-medium ${n > 0 && blocks[n] ? "ml-1.5" : ""} ${className}`}
          >
            {blocks[n] ?? ""}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Deployment() {
  const [setup, setSetup] = useState(setups[0])
  const [chosen, setChosen] = useState(setup.chosen)

  return (
    <section className="wrap pt-8 pb-20 sm:pt-12 sm:pb-28">
      <h2>Customize your deployment</h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        The same Platrium runs at home, in your server room and at a cloud provider. Pick a start, then exchange any
        part.
      </p>

      <div className="mt-12 grid items-end gap-x-16 gap-y-6 sm:mt-16 lg:grid-cols-[auto_1fr]">
        <div className="grid grid-cols-3" role="group" aria-label="Start with">
          {setups.map((s) => (
            <Button
              key={s.name}
              look={s === setup ? "primary" : "secondary"}
              aria-pressed={s === setup}
              onClick={() => {
                setSetup(s)
                setChosen(s.chosen)
              }}
              className="px-2! text-sm sm:px-7! sm:text-base"
            >
              {s.name}
            </Button>
          ))}
        </div>
        <p className="min-h-[3lh] max-w-[34rem] text-lg text-pretty text-muted sm:min-h-[2lh]" aria-live="polite">
          {setup.text}
        </p>
      </div>

      <div className="mt-8 space-y-1.5">
        <Row blocks={setup.users} className="h-14 border border-edge px-2 text-sm sm:text-base" />
        <Row blocks={setup.programs} className="h-28 bg-ink px-2 font-display text-lg text-page sm:h-36 sm:text-3xl" />
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map(({ name, about, choices, alone, planned }, n) => (
            <fieldset key={name} className="min-w-0 border border-edge p-5">
              <legend className="float-left font-display text-2xl font-medium tracking-tight">{name}</legend>
              <p className="clear-both text-sm text-muted">{about}</p>
              <div className="-mx-2 mt-3 grid grid-cols-2 sm:mt-5 sm:grid-cols-1">
                {choices.map((choice) => (
                  <label
                    key={choice}
                    className="flex min-h-11 cursor-pointer items-center gap-3 px-2 has-checked:bg-ink has-checked:font-medium has-checked:text-page has-disabled:cursor-not-allowed has-disabled:text-muted has-disabled:line-through has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                  >
                    <input
                      type="radio"
                      name={name}
                      className="sr-only"
                      checked={chosen[n] === choice}
                      disabled={setup.cluster && choice === alone}
                      onChange={() => setChosen(chosen.with(n, choice))}
                    />
                    {choice}
                  </label>
                ))}
                {planned && <p className="flex min-h-11 items-center px-2 text-muted">{planned} (planned)</p>}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
      <p className="mt-4 min-h-[4lh] text-sm text-muted sm:min-h-[2lh] lg:min-h-[1lh]">
        {setup.cluster &&
          "Engines answer the apps, workers do the jobs in the background. A cluster also needs Redis or Valkey, and can’t use what is crossed out."}
      </p>

      <dl className="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-3">
        {facts.map(([title, text]) => (
          <div key={title}>
            <dt className="font-display text-xl font-medium tracking-tight">{title}</dt>
            <dd className="mt-2 text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
