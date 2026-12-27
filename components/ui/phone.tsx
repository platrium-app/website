import type { CSSProperties } from "react"
import { ShotImage, type Picture } from "@/components/ui/shot"

type Props = Picture & { android?: boolean; className?: string; style?: CSSProperties }

/** A real screenshot of a phone in a plain frame. Give it a width, everything else scales with it. */
export function Phone({ android, className = "", style, ...picture }: Props) {
  return (
    <div className={`@container ${className}`} style={style}>
      <div className={`relative bg-black p-[2.6cqw] shadow-float ${android ? "rounded-[11cqw]" : "rounded-[16cqw]"}`}>
        <ShotImage
          width={804}
          height={android ? 1787 : 1748}
          loading="eager"
          className={`h-auto w-full ${android ? "rounded-[8.4cqw]" : "rounded-[13.4cqw]"}`}
          {...picture}
        />
        <div
          className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-black ${android ? "top-[4.9cqw] size-[5cqw]" : "top-[5.8cqw] h-[8.6cqw] w-[29cqw]"}`}
        />
      </div>
    </div>
  )
}
