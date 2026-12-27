"use client"

import { useState, type ReactNode } from "react"
import { Move, Servers, Tenants } from "@/components/sections/deployment-drawings"
import { Button } from "@/components/ui/button"
import { Crossing } from "@/components/ui/crossing"
import { Logo } from "@/components/ui/logo"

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
    choices: ["Local disk", "Ceph", "Other S3, like SeaweedFS", "Amazon S3"],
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
    choices: ["Badger, built in", "TiKV", "Amazon DynamoDB"],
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
    platform: "Docker Compose" as const,
  },
  {
    name: "On-premises",
    text: "A cluster on your own hardware, with the database and the storage that you already run.",
    chosen: ["PostgreSQL", "Ceph", "Redis or Valkey", "Amazon DynamoDB"],
    users: ["Your organization"],
    programs: ["Platrium Engine", "Platrium Worker"],
    platform: "Kubernetes" as const,
    cluster: true,
  },
  {
    name: "Cloud provider",
    text: "Many organizations on one cluster. Each has its own people, files and sign-in.",
    chosen: ["PostgreSQL", "Ceph", "Redis or Valkey", "Amazon DynamoDB"],
    users: ["Customer A", "Customer B", "Customer C", "Customer D"],
    programs: ["Platrium Engine", "Platrium Worker"],
    platform: "Kubernetes" as const,
    cluster: true,
  },
]

const facts = [
  {
    title: "Multi-tenant from the ground up",
    text: "Everything belongs to an organization. More than one needs the Enterprise Edition.",
    Drawing: Tenants,
  },
  {
    title: "Move storage while people work",
    text: "Every file can be opened during the move, and nothing has to be restarted.",
    Drawing: Move,
  },
  {
    title: "Add or stop servers at any time",
    text: "In a cluster, no server keeps anything that another one needs.",
    Drawing: Servers,
  },
]

/** A row of blocks. All four places are always there, so blocks grow and shrink when their number changes. */
function Row({ blocks, className }: { blocks: ReactNode[]; className: string }) {
  return (
    <ul className="-ml-1.5 flex">
      {[0, 1, 2, 3].map((n) => (
        <li
          key={n}
          aria-hidden={!blocks[n]}
          className={`min-w-0 basis-0 overflow-hidden transition-[flex-grow,opacity] duration-500 ease-in-out motion-reduce:transition-none ${blocks[n] ? "grow" : "grow-0 opacity-0"}`}
        >
          <div className="pl-1.5">
            <div className={`flex items-center justify-center text-center font-medium ${className}`}>{blocks[n]}</div>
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
    <section id="deployment" className="scroll-mt-12 wrap pt-8 pb-20 sm:pt-12 sm:pb-28">
      <h2>Customize your deployment</h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        The same Platrium runs at home, in your server room and at a cloud provider. Pick a start, then exchange any
        part.
      </p>

      <Crossing stacks at={[0, 100 / 3, 200 / 3, 100]} className="mt-16 sm:mt-28">
        <dl className="grid lg:grid-cols-3">
          {facts.map(({ title, text, Drawing }) => (
            <div
              key={title}
              className="group border-edge px-5 py-7 not-first:border-t sm:px-7 sm:py-9 lg:not-first:border-t-0"
            >
              <dt className="font-display text-2xl leading-tight font-medium tracking-tight">
                <Drawing />
                <span className="mt-8 block">{title}</span>
              </dt>
              <dd className="mt-2 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Crossing>

      <div className="mt-20 grid items-center gap-x-1.5 gap-y-6 sm:mt-28 lg:grid-cols-2">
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
              className="px-1! text-sm sm:text-base"
            >
              {s.name}
            </Button>
          ))}
        </div>
        <p
          className="min-h-[3lh] max-w-[34rem] text-lg text-pretty text-muted sm:min-h-[2lh] lg:pl-5"
          aria-live="polite"
        >
          {setup.text}
        </p>
      </div>

      <div className="mt-6 space-y-1.5">
        <Row blocks={setup.users} className="h-14 border border-edge px-2 text-sm sm:text-base" />
        <Row
          blocks={setup.programs}
          className="h-28 border border-edge bg-[url(/shots/panel.webp)] bg-[length:90rem_100%] bg-center px-2 font-display text-xl leading-tight sm:h-36 dark:bg-[url(/shots/panel-dark.webp)] sm:text-3xl"
        />
        <Row
          blocks={[
            <>
              <Logo name={setup.platform} className="mr-2.5 size-6" />
              {setup.platform}
            </>,
          ]}
          className="h-14 border border-edge px-2 text-sm sm:text-base"
        />
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map(({ name, about, choices, alone, planned }, n) => (
            <fieldset key={name} className="min-w-0 border border-edge p-5">
              <legend className="float-left font-display text-2xl font-medium tracking-tight">{name}</legend>
              <p className="clear-both text-sm text-muted">{about}</p>
              <div className="-mx-2 mt-3 grid grid-cols-2 sm:mt-5 sm:grid-cols-1">
                {choices.map((choice) => (
                  <label
                    key={choice}
                    className={`tint group flex min-h-11 cursor-pointer items-center px-2 leading-tight has-checked:bg-ink/10 has-checked:bg-none has-disabled:bg-none has-checked:font-medium has-disabled:cursor-not-allowed has-disabled:text-muted has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${choice === planned ? "" : "has-disabled:line-through"}`}
                  >
                    <input
                      type="radio"
                      name={name}
                      className="peer sr-only"
                      checked={chosen[n] === choice}
                      disabled={choice === planned || (setup.cluster && choice === alone)}
                      onChange={() => setChosen(chosen.with(n, choice))}
                    />
                    {choice}
                    {choice === planned && " (planned)"}
                    <span className="ml-auto size-2.5 shrink-0 bg-accent opacity-0 transition-opacity peer-checked:opacity-100 group-hover:peer-enabled:peer-not-checked:opacity-40" />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
      <p className="mt-4 min-h-[6lh] max-w-[52rem] text-sm text-pretty text-muted sm:min-h-[3lh] lg:min-h-[2lh]">
        {setup.cluster &&
          "The engine answers the apps, the worker does the jobs in the background, and you can run many of each. A cluster also needs Redis or Valkey, and Amazon DynamoDB until TiKV is there. It can’t use what is crossed out."}
      </p>
    </section>
  )
}
