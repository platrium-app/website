"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Phone } from "@/components/ui/phone"
import { Shot as Picture, ShotImage } from "@/components/ui/shot"

type Shot = { name: string; width: number; height: number }

/** Without a `shot`, the phones are shown. */
const features: { title: string; text: string; shot?: Shot; phone?: string }[] = [
  {
    title: "Office integration",
    text: "Connect an office editor that speaks WOPI, and people edit documents right in the browser.",
    shot: { name: "web-office", width: 900, height: 760 },
  },
  {
    title: "Native apps",
    text: "Your drives show up in Finder on the Mac, and in the Files app on iPhone, iPad and Android.",
  },
  {
    title: "Shared files & drives",
    text: "Add people and groups, or send a link with an end date. A Shared Drive belongs to everyone in it.",
    shot: { name: "web-share", width: 576, height: 576 },
  },
  {
    title: "Ultrafast search",
    text: "Type a part of the name, on the web or your phone. Narrow it down by type, date, place or owner.",
    shot: { name: "web-search", width: 672, height: 558 },
    phone: "iphone-search",
  },
  {
    title: "Single Sign-On",
    text: "Connect your OpenID provider, and people sign in with the account they have already.",
    shot: { name: "web-login", width: 384, height: 490 },
  },
  {
    title: "Auto version history",
    text: "Every change keeps the version before it. Name the ones that matter, and they stay.",
    shot: { name: "web-versions", width: 448, height: 338 },
  },
]

const RADIUS = 26

/** As large as in the app, or as large as fits into the container. */
function Window({ shot }: { shot: Shot }) {
  const { name, width, height } = shot
  return (
    <Picture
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
  const ref = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  // Goes from one to the next until somebody picks one. With reduced motion it never starts.
  const [auto, setAuto] = useState(true)

  // Starts once the list has reached the middle of the window, and from the beginning every time.
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "0px 0px -50%" })
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])

  return (
    <section id="features" className="wrap py-20 sm:py-28">
      <h2>
        Everything you expect.
        <br />
        None of the baggage.
      </h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        What people love and what companies need. Multi-tenant from the ground up, and built for cloud providers too.
      </p>

      <div className="mt-12 grid gap-x-16 gap-y-8 sm:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div
          className="@container-size relative h-96 overflow-hidden max-lg:-mx-5 sm:h-[34rem] sm:max-lg:mx-0 lg:order-last lg:h-[42rem]"
          aria-hidden="true"
        >
          <ShotImage dark name="wallpaper" alt="" className="absolute inset-0 size-full object-cover" />
          {features.map(({ title, shot, phone }, n) => (
            <div
              key={title}
              className={`absolute inset-0 flex items-center justify-center transition duration-500 ease-out motion-reduce:transition-none ${n === active ? "" : "scale-97 opacity-0"}`}
            >
              {!shot ? (
                <div className="flex items-start gap-[5cqw]">
                  <Phone dark name="iphone-home" alt="" className="w-[min(36cqw,38cqh)]" />
                  <Phone dark android name="android-home" alt="" className="mt-[7cqh] w-[min(36cqw,38cqh)]" />
                </div>
              ) : phone ? (
                <>
                  <div className="absolute top-[7cqh] left-[5cqw]">
                    <Window shot={shot} />
                  </div>
                  <Phone
                    dark
                    name={phone}
                    alt=""
                    className="absolute right-[5cqw] bottom-[5cqh] w-[min(34cqw,34cqh)]"
                  />
                </>
              ) : (
                <Window shot={shot} />
              )}
            </div>
          ))}
        </div>

        <ul ref={ref} className="lg:min-h-[36rem]">
          {features.map(({ title, text }, n) => {
            const open = n === active
            return (
              <li key={title} className="group relative border-t border-edge">
                {open && (
                  <div
                    className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-ink group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] ${!auto ? "" : visible ? "motion-safe:animate-progress" : "motion-safe:scale-x-0"}`}
                    onAnimationEnd={() => setActive((n + 1) % features.length)}
                  />
                )}
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${id}-${n}`}
                    onClick={() => {
                      setActive(n)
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
