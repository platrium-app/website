import type { ComponentProps } from "react"

/** A real screenshot that floats above the page. `name` is its file in public/shots, without the ending. */
export function Shot({
  name,
  className = "",
  ...rest
}: { name: string; alt: string } & Omit<ComponentProps<"img">, "src">) {
  return (
    <img
      src={`/shots/${name}.webp`}
      loading="lazy"
      decoding="async"
      className={`h-auto shadow-float ${className}`}
      {...rest}
    />
  )
}
