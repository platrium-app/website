"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { site } from "@/app/site"
import {
  Api,
  Chunks,
  Scale,
  Sdk,
  Streaming,
  Sync,
  Telemetry,
  Transfers,
  VirtualDrive,
} from "@/components/sections/tech-drawings"
import { Arrow } from "@/components/ui/arrow"

const topics = [
  {
    name: "Deduplication",
    title: "The same chunk is stored once",
    text: "Platrium cuts every file into chunks of 4 MB and names each one by the SHA-256 hash of its content. That is content-addressable storage.",
    points: [
      ["Less storage", "Copies take no extra space, and a new version only takes space for the chunks that are new."],
      ["Fewer uploads", "What your storage has already isn’t sent again, whoever uploads it."],
      ["Checked on arrival", "A chunk is refused if its bytes don’t match its name."],
    ],
    docs: "architecture/storage-engine/chunks",
    Drawing: Chunks,
  },
  {
    name: "Virtual Files",
    title: "All your files, none of the space",
    text: "Finder and the Files app list everything in your drives. The content of a file comes when you open it, chunk by chunk.",
    points: [
      ["Part of the system", "It uses Apple’s File Provider, so there is no kernel extension."],
      ["On Android as well", "Your drives are in the file picker, for every app."],
      ["Works through bad Wi-Fi", "Changes wait on your device until the server has them."],
    ],
    docs: "architecture/darwin/fsextension",
    Drawing: VirtualDrive,
  },
  {
    name: "Transfers",
    title: "Straight to storage, many at once",
    text: "The engine only hands out presigned URLs. With those, your device sends the chunks to remote storage like S3 by itself, many side by side, and your server isn’t in the way.",
    points: [
      ["3.4 GB in 9 seconds", "And the same file again in under 3, because no chunk had to be sent."],
      ["30 MB of memory", "The SDK reads a few chunks at a time, never the whole file."],
      ["A broken upload continues", "Chunks that have arrived stay, and only the rest is sent."],
    ],
    note: "Measured on a MacBook Pro with the server on the same machine. If files are on the server’s own disk, the engine moves the chunks itself.",
    docs: "sdk-internals/net/processing-uploads",
    Drawing: Transfers,
  },
  {
    name: "One SDK",
    title: "Written once, in Rust",
    text: "The code that cuts, checks and moves files is the same in every app. The web runs it as WebAssembly, and the iPhone, Mac and Android apps run it natively.",
    points: [
      ["Fast everywhere", "What makes one app faster makes all of them faster."],
      ["Whole folders", "Thousands of files go as one transfer, a few at a time."],
      ["For your tools too", "The command line is built on it, and yours can be as well."],
    ],
    docs: "sdk",
    Drawing: Sdk,
  },
  {
    name: "Streaming",
    title: "Stitched together in your browser",
    text: "The SDK runs inside a service worker. It fetches chunks directly from remote storage like S3 and stitches them into one stream, so the browser sees a normal file.",
    points: [
      ["No proxy", "No server of yours sits between the browser and the storage."],
      ["Skip ahead", "Jump to the middle of a film, and only the chunks from there are fetched."],
      ["Real downloads", "Files go to the disk while they arrive, not into memory first."],
    ],
    docs: "architecture/web-interface/downloads-service-worker",
    Drawing: Streaming,
  },
  {
    name: "File Syncing",
    title: "One generation per drive",
    text: "Every change raises the generation of its drive, a number that is also saved with whatever changed. An app only asks for what is newer than the generation it knows.",
    points: [
      ["No log to read", "A file that was saved 500 times is still one entry."],
      ["No gaps", "Changes in a drive are saved one after the other, so none is missed."],
      ["Live", "Open apps hear about a change right away, closed ones by push notification."],
    ],
    docs: "architecture/storage-engine/change-feed",
    Drawing: Sync,
  },
  {
    name: "Robust APIs",
    title: "The same API our apps use",
    text: "Files, sharing and people are one GraphQL API. REST does the heavy part, uploads and downloads, and the SDK takes care of that for you.",
    points: [
      ["Ask for what you need", "One request gets a folder with its files, owners and permissions."],
      ["Subscriptions", "The engine says when something changes, so no app has to keep asking."],
      [
        "Typed on both ends",
        "The REST API is written in TypeSpec. The Go server and the Rust client are generated from it.",
      ],
    ],
    docs: "api/graphql",
    Drawing: Api,
  },
  {
    name: "Infinite Scale",
    title: "Add a server, get more done",
    text: "Engines answer the apps, and workers do the jobs in the background. None of them keeps anything that another one needs, so you can run as many as you like.",
    points: [
      ["Stop any of them", "Another worker takes over the jobs, and apps carry on with their uploads."],
      ["Permissions in 0.26 ms", "Without a cache, so taking access away works at once."],
      ["Small as well", "At home, the engine and the worker are a single program."],
    ],
    note: "One full check, measured on PostgreSQL with a million files and folders.",
    docs: "architecture/clusters",
    Drawing: Scale,
  },
  {
    name: "Observability",
    title: "See what your servers are doing",
    text: "The engine, the workers and Conduit report metrics and traces over OpenTelemetry. Send them to the tools you have already, such as Grafana with Prometheus or Mimir.",
    points: [
      ["Dashboards included", "For uploads, storage, jobs, databases and Conduit, with alerts for Prometheus."],
      ["Follow a request", "One trace goes from Conduit to the engine, and on to the worker."],
      ["Nothing private", "Names of files and people, tokens and addresses are never in it."],
    ],
    docs: "architecture/telemetry",
    Drawing: Telemetry,
  },
]

export function Technology() {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  // Goes on to the next topic when a drawing has played forward and back, until somebody picks one.
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "-30% 0px" })
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])

  const pick = (n: number) => {
    setActive(n)
    setAuto(false)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const last = topics.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    pick(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <section id="technology" className="wrap scroll-mt-12 pt-8 pb-20 sm:pt-12 sm:pb-28">
      <h2>
        For those who read
        <br />
        the source code.
      </h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        Built with Go, Rust, GraphQL, React, Swift and Kotlin. This is what keeps it fast, and your storage small.
      </p>

      <div className="mt-12 border border-edge sm:mt-16">
        <div ref={ref} className={visible ? "" : "**:[animation-play-state:paused]!"}>
          <div
            role="tablist"
            aria-label="Technology"
            onKeyDown={onKeyDown}
            className="grid grid-cols-3 gap-px border-b border-edge bg-edge lg:grid-cols-9"
          >
            {topics.map(({ name }, n) => (
              <button
                key={name}
                type="button"
                role="tab"
                id={`${id}-tab-${n}`}
                aria-controls={`${id}-${n}`}
                aria-selected={n === active}
                tabIndex={n === active ? 0 : -1}
                onClick={() => pick(n)}
                className={`relative h-14 cursor-pointer bg-page text-[0.8125rem] font-medium -outline-offset-2! transition-colors sm:h-16 sm:text-base lg:text-sm xl:text-base ${n === active ? "" : "text-muted hover:text-ink"}`}
              >
                {name}
                {n === active && (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent ${auto ? "motion-safe:animate-topic" : ""}`}
                    onAnimationEnd={() => setActive((n + 1) % topics.length)}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid">
            {topics.map(({ name, title, text, points, note, docs, Drawing }, n) => (
              <div
                key={name}
                role="tabpanel"
                id={`${id}-${n}`}
                aria-labelledby={`${id}-tab-${n}`}
                inert={n !== active}
                className={`grid [grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none max-lg:content-start lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${n === active ? "" : "opacity-0"}`}
              >
                <div className="flex items-center justify-center border-edge px-3 py-10 max-lg:border-b sm:p-12 lg:order-last lg:border-l">
                  <div className="aspect-[402/262] w-full max-w-[38rem]">{n === active && <Drawing />}</div>
                </div>
                <div className="px-5 py-8 sm:p-10">
                  <h3 className="text-[1.75rem]! leading-tight! tracking-[-0.03em]! sm:text-4xl!">{title}</h3>
                  <p className="mt-4 text-lg text-pretty text-muted">{text}</p>
                  <dl className="mt-8 divide-y divide-edge border-y border-edge">
                    {points.map(([point, about]) => (
                      <div key={point} className="py-4">
                        <dt className="font-medium">{point}</dt>
                        <dd className="text-pretty text-muted">{about}</dd>
                      </div>
                    ))}
                  </dl>
                  {note && <p className="mt-4 text-sm text-pretty text-muted">{note}</p>}
                  <a
                    href={`${site.docs}/${docs}`}
                    target="_blank"
                    className="mt-6 inline-flex items-center gap-2 font-medium underline underline-offset-4"
                  >
                    Read how it works
                    <Arrow className="size-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
