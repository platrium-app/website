import type { CSSProperties } from "react"
import { ShotImage, type Picture } from "@/components/ui/shot"

/** A real iPhone screenshot in a plain frame. Give it a width, everything else scales with it. */
export function Phone({ className = "", style, ...picture }: Picture & { className?: string; style?: CSSProperties }) {
  return (
    <div className={`@container ${className}`} style={style}>
      <div className="relative rounded-[16cqw] bg-black p-[2.6cqw] shadow-float">
        <ShotImage width={804} height={1748} loading="eager" className="h-auto w-full rounded-[13.4cqw]" {...picture} />
        <div className="absolute top-[5.8cqw] left-1/2 h-[8.6cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}
