"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Shot } from "@/components/ui/shot"

/** `shot` is a window of the app, and `color` lies behind it. The colours are those of files and folders in the app. */
const features = [
  {
    title: "Share with anyone",
    text: "Add people and groups, or send a link that stops working on the day you choose.",
    color: "bg-blue",
    shot: { name: "web-share", width: 576, height: 576 },
  },
  {
    title: "Go back in time",
    text: "Every change keeps the version before it. Name the ones that matter, and they stay.",
    color: "bg-teal",
    shot: { name: "web-versions", width: 448, height: 338 },
  },
  {
    title: "Find it instantly",
    text: "Press ⌘K and type a part of the name. Narrow it down by type, date, place or owner.",
    color: "bg-green",
    shot: { name: "web-search", width: 672, height: 558 },
  },
  {
    title: "Bring your own login",
    text: "Connect your OpenID provider, and people sign in with the account they have already.",
    color: "bg-purple",
    shot: { name: "web-login", width: 384, height: 490 },
  },
]

const RADIUS = 26

/** How long a feature stays: time to look at the picture, and to read the text at about 200 words a minute. */
const seconds = (text: string) => 2.5 + text.split(" ").length * 0.3

/** As large as in the app, or as large as fits into the container. */
function Window({ shot }: { shot: (typeof features)[number]["shot"] }) {
  const { name, width, height } = shot
  return (
    <Shot
      dark
      name={name}
      alt=""
      width={width}
      height={height}
      style={{
        width: `min(${width}px, 88cqw, ${(88 * width) / height}cqh)`,
        borderRadius: `${(RADIUS / width) * 100}% / ${(RADIUS / height) * 100}%`,
      }}
    />
  )
}

export function Features() {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [[active, previous], setActive] = useState([0, 0])
  const [visible, setVisible] = useState(false)
  // Goes from one to the next until somebody picks one. With reduced motion it never starts.
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])

  return (
    <section className="wrap py-20 sm:py-28">
      <h2>
        Everything you expect.
        <br />
        None of the baggage.
      </h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        What people love and what companies need, on a modern foundation.
      </p>

      <div
        ref={ref}
        className="group mt-12 grid gap-x-16 gap-y-8 sm:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center"
      >
        <div
          className="@container-size relative h-96 isolate overflow-hidden max-lg:-mx-5 sm:h-[34rem] sm:max-lg:mx-0 lg:order-last lg:h-[42rem]"
          aria-hidden="true"
        >
          {features.map(({ title, color, shot }, n) => (
            <div
              key={title}
              className={`absolute inset-0 flex items-center justify-center ${color} ${n === active ? "z-20 motion-safe:animate-wipe" : n === previous ? "z-10" : ""}`}
            >
              <Window shot={shot} />
            </div>
          ))}
        </div>

        <ul className="lg:min-h-[30rem]">
          {features.map(({ title, text }, n) => {
            const open = n === active
            return (
              <li key={title} className="relative border-t border-edge">
                {open && (
                  <div
                    className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-ink group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] ${auto ? "motion-safe:animate-progress" : ""} ${visible ? "" : "[animation-play-state:paused]"}`}
                    style={{ animationDuration: `${seconds(text)}s` }}
                    onAnimationEnd={() => setActive([(n + 1) % features.length, n])}
                  />
                )}
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${n}`}
                    onClick={() => {
                      if (!open) setActive([n, active])
                      setAuto(false)
                    }}
                    className={`-mx-3 w-[calc(100%+1.5rem)] cursor-pointer px-3 py-5 text-left font-display text-[1.75rem] leading-tight font-medium tracking-[-0.03em] -outline-offset-2! transition-colors sm:text-4xl ${open ? "" : "text-muted hover:text-ink"}`}
                  >
                    {title}
                  </button>
                </h3>
                <div
                  id={`${id}-${n}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="min-h-[7rem] max-w-[30rem] pb-7 text-lg text-muted lg:min-h-0">{text}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
