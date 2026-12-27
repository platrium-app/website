import type { ComponentProps } from "react"

const looks = {
  primary: "bg-accent text-white",
  secondary: "bg-page text-ink shadow-[inset_0_0_0_1px_var(--color-edge)]",
}

export type Look = keyof typeof looks

const style = (look: Look, className = "") =>
  `sweep inline-flex h-13 cursor-pointer items-center justify-center px-7 font-medium tracking-tight ${looks[look]} ${className}`

export function Button({ look = "primary", className, ...rest }: ComponentProps<"button"> & { look?: Look }) {
  return <button type="button" className={style(look, className)} {...rest} />
}

/** Opens in a new tab. */
export function ButtonLink({ look = "primary", className, ...rest }: ComponentProps<"a"> & { look?: Look }) {
  return <a target="_blank" className={style(look, className)} {...rest} />
}
