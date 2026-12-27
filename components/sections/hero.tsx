import type { CSSProperties } from "react"
import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { Download } from "@/components/ui/download"
import { Phone } from "@/components/ui/phone"
import { Ring } from "@/components/ui/ring"
import { Shot } from "@/components/ui/shot"

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section className="relative -mt-20 overflow-hidden pt-20">
      <div className="ring-turn absolute top-144 sm:top-128 -right-40 size-120 lg:-top-16 lg:right-[-8vw] lg:size-[58vw] lg:max-h-[60rem] lg:max-w-[60rem] 2xl:right-[calc(50vw-2rem-min(58vw,60rem))]">
        <Ring join className="size-full" />
      </div>
      <div className="wrap relative">
        <div className="max-w-[46rem] pt-14 sm:pt-20 lg:max-w-[54vw] 2xl:max-w-[50rem]">
          <h1>
            Self-hosted drive,
            <br />
            rebuilt for speed.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-pretty text-muted sm:text-xl sm:leading-relaxed lg:max-w-[min(36rem,46vw)]">
            Store, sync and share files on your own servers, without the bloat. Open source, enterprise ready, and runs
            on anything from a Raspberry Pi to a Kubernetes cluster.
          </p>
          <div className="mt-8 grid w-fit gap-3 sm:flex">
            <ButtonLink href={site.docs} className="gap-3">
              Get started
              <svg viewBox="0 0 16 16" fill="none" className="size-4 stroke-current stroke-[1.75]" aria-hidden="true">
                <path d="M3 13 13 3M5 3h8v8" />
              </svg>
            </ButtonLink>
            <Download />
          </div>
          <p className="mt-4 text-sm text-muted">In development. There is no release yet.</p>
        </div>
        <div className="relative mt-14 pb-14 sm:pb-24 lg:mt-16">
          <Shot
            name="web-folder"
            dark
            alt="The folder Boathouse in the web app, with the menu of a floor plan open"
            width={2400}
            height={1500}
            loading="eager"
            fetchPriority="high"
            className="arrive w-[165%] max-w-none rounded-2xl sm:w-full lg:w-[86%]"
            style={delay(0.45)}
          />
          <Phone
            name="iphone-home"
            dark
            alt="The iPhone app with recent files and the shared drives"
            className="arrive absolute right-0 bottom-4 w-[42%] sm:bottom-10 sm:w-[25%] lg:w-[23%]"
            style={delay(0.8)}
          />
        </div>
      </div>
    </section>
  )
}
