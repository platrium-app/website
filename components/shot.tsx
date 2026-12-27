type ShotProps = {
  /** The name of the file in public/shots, without its ending. */
  name: string
  alt: string
  width: number
  height: number
  phone?: boolean
  first?: boolean
  className?: string
}

/** A screenshot in a thin outline of its device. */
export function Shot({ name, alt, width, height, phone, first, className = "" }: ShotProps) {
  return (
    <div
      className={`border border-black bg-white ${phone ? "rounded-[14%/6.6%] p-[2%]" : "rounded-xl p-1"} ${className}`}
    >
      <img
        src={`/shots/${name}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
        decoding="async"
        className={`h-auto w-full ${phone ? "rounded-[12.5%/5.8%]" : "rounded-lg"}`}
      />
    </div>
  )
}

/** Stands where a real screenshot is still missing. */
export function MissingShot({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div
      className={`grid place-items-center border-2 border-dashed border-black/40 bg-white p-6 text-center text-base text-muted ${className}`}
    >
      <p>
        <strong className="block text-black">Placeholder</strong>
        {children}
      </p>
    </div>
  )
}
