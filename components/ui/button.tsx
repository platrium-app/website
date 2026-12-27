import type { ComponentProps } from "react"

const looks = {
  primary: "bg-ink text-page [--sweep:var(--color-blue)] [--sweep-text:white]",
  secondary:
    "bg-page text-ink shadow-[inset_0_0_0_1px_var(--color-edge)] [--sweep:var(--color-ink)] [--sweep-text:var(--color-page)]",
  light: "bg-white text-black [--sweep:var(--color-blue)] [--sweep-text:white]",
}

export type Look = keyof typeof looks

const style = (look: Look, className = "") =>
  `sweep inline-flex h-13 cursor-pointer items-center justify-center px-7 font-medium tracking-tight ${looks[look]} ${className}`

export function Button({ look = "primary", className, ...rest }: ComponentProps<"button"> & { look?: Look }) {
  return <button type="button" className={style(look, className)} {...rest} />
}

export function ButtonLink({ look = "primary", className, ...rest }: ComponentProps<"a"> & { look?: Look }) {
  return <a className={style(look, className)} {...rest} />
}
