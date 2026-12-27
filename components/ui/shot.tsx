import type { ComponentProps } from "react"

export type Picture = { name: string; alt: string; dark?: boolean }

/** A real screenshot from public/shots. With `dark`, dark mode shows the file that ends in "-dark" instead. */
export function ShotImage({ name, dark, ...rest }: Picture & Omit<ComponentProps<"img">, "src">) {
  return (
    <picture>
      {dark && <source srcSet={`/shots/${name}-dark.webp`} media="(prefers-color-scheme: dark)" />}
      <img src={`/shots/${name}.webp`} loading="lazy" decoding="async" {...rest} />
    </picture>
  )
}

/** A screenshot that floats above the page. */
export function Shot({ className = "", ...rest }: ComponentProps<typeof ShotImage>) {
  return <ShotImage className={`h-auto shadow-float ${className}`} {...rest} />
}
