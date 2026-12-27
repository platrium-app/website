import type { CSSProperties } from "react"
import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { Ring } from "@/components/ui/ring"
import { Shot } from "@/components/ui/shot"

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section className="relative -mt-20 overflow-hidden pt-20">
      <div className="ring-turn absolute top-136 -right-40 size-120 lg:-top-16 lg:right-[-8vw] lg:size-[58vw] lg:max-h-[60rem] lg:max-w-[60rem] 2xl:right-[calc(50vw-2rem-min(58vw,60rem))]">
        <Ring join className="size-full" />
      </div>
      <div className="wrap relative">
        <div className="max-w-[46rem] pt-14 sm:pt-20 lg:max-w-[54vw] 2xl:max-w-[50rem]">
          <h1>
            File storage.
            <br />
            No bloat.
            <br />
            Period.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-pretty text-muted sm:text-xl sm:leading-relaxed lg:max-w-[27rem]">
            Sharing, versions, office documents and native apps. Open source, from one small server to a Kubernetes
            cluster.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={site.github}>View on GitHub</ButtonLink>
            <ButtonLink look="secondary" href={site.docs}>
              Read the docs
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">In development. There is no release yet.</p>
        </div>
        <div className="relative mt-16 pb-14 sm:pb-24 lg:mt-20">
          <Shot
            name="web-folder"
            alt="The folder Boathouse in the web app, with the menu of a floor plan open"
            width={2400}
            height={1500}
            loading="eager"
            fetchPriority="high"
            className="arrive w-[165%] max-w-none rounded-2xl sm:w-full lg:w-[86%]"
            style={delay(0.45)}
          />
          <Shot
            name="web-share"
            alt="Sharing the folder: Nora is its admin, Tom and Ines can edit"
            width={1152}
            height={1152}
            loading="eager"
            className="arrive absolute right-0 bottom-4 w-[58%] rounded-[4.6%] sm:bottom-10 sm:w-[36%] lg:w-[31%]"
            style={delay(0.8)}
          />
        </div>
      </div>
    </section>
  )
}
