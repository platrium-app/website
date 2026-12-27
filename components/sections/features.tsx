"use client"

import { useId, useState } from "react"
import { Ring } from "@/components/ui/ring"
import { Shot } from "@/components/ui/shot"

/** The width and height are those of the window in the app. */
const features = [
  {
    title: "Share with anyone",
    text: "Add people and groups, or send a link that stops working on the day you choose.",
    shot: {
      name: "web-share",
      alt: "Sharing a folder: Nora is its admin, Tom and Ines can edit",
      width: 576,
      height: 576,
    },
  },
  {
    title: "Go back in time",
    text: "Every change keeps the version before it. Name the ones that matter, and they stay. Deleted files wait in the trash for 30 days.",
    shot: {
      name: "web-versions",
      alt: "Four versions of a floor plan, one of them called Sent to the builder",
      width: 448,
      height: 338,
    },
  },
  {
    title: "Find it instantly",
    text: "Press ⌘K and type a part of the name. Narrow it down by type, date, place or owner.",
    shot: { name: "web-search", alt: "Searching for plan finds three files", width: 672, height: 558 },
  },
  {
    title: "Bring your own login",
    text: "Connect your OpenID provider, and people sign in with the account they have already.",
    shot: {
      name: "web-login",
      alt: "The sign-in page with a button for the company’s own login",
      width: 384,
      height: 490,
    },
  },
]

const RADIUS = 26

function Window({ shot }: { shot: (typeof features)[number]["shot"] }) {
  const { width, height } = shot
  return (
    <Shot
      dark
      {...shot}
      className="max-w-full"
      style={{ width, borderRadius: `${(RADIUS / width) * 100}% / ${(RADIUS / height) * 100}%` }}
    />
  )
}

export function Features() {
  const id = useId()
  const [active, setActive] = useState(0)

  return (
    <section className="wrap py-20 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <h2>
          Everything you expect.
          <br />
          None of the baggage.
        </h2>
        <p className="max-w-[24rem] text-lg text-muted">
          What people love and what companies need, on a modern foundation.
        </p>
      </div>

      <div className="mt-14 grid gap-x-16 sm:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ul className="self-center">
          {features.map(({ title, text, shot }, n) => {
            const open = n === active
            return (
              <li key={title} className="border-t border-edge last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${n}`}
                    onClick={() => setActive(n)}
                    className={`-mx-3 w-[calc(100%+1.5rem)] cursor-pointer px-3 py-5 -outline-offset-2! text-left font-display text-[1.75rem] leading-tight font-medium tracking-[-0.03em] transition-colors sm:text-4xl ${open ? "" : "text-muted hover:text-ink"}`}
                  >
                    {title}
                  </button>
                </h3>
                <div
                  id={`${id}-${n}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="-mx-5 overflow-hidden px-5">
                    <p className="max-w-[30rem] pb-7 text-lg text-muted">{text}</p>
                    <div className="flex justify-center pt-1 pb-12 lg:hidden">
                      <Window shot={shot} />
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* The logo turns to another place for each feature, like a disk that looks for a file. */}
        <div className="relative hidden h-[42rem] overflow-hidden bg-panel lg:block" aria-hidden="true">
          <div
            className="absolute top-1/2 left-1/2 aspect-square w-[120%] -translate-1/2 transition-[rotate] duration-900 ease-snap motion-reduce:transition-none"
            style={{ rotate: `${(active * 360) / features.length}deg` }}
          >
            <Ring className="size-full" />
          </div>
          {features.map(({ title, shot }, n) => (
            <div
              key={title}
              className={`absolute inset-0 flex items-center justify-center p-10 transition duration-400 motion-reduce:transition-none ${n === active ? "delay-100" : "scale-95 opacity-0"}`}
            >
              <Window shot={shot} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
