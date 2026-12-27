import type { ComponentProps } from "react"

const looks = {
  primary: "bg-ink text-page hover:bg-blue hover:text-white",
  secondary:
    "bg-page text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]",
  light: "bg-white text-black hover:bg-white/85",
}

export type Look = keyof typeof looks

const style = (look: Look, className = "") =>
  `inline-flex h-11 cursor-pointer items-center justify-center rounded-xl px-5 text-[0.95rem] font-medium transition active:scale-[0.97] ${looks[look]} ${className}`

export function Button({ look = "primary", className, ...rest }: ComponentProps<"button"> & { look?: Look }) {
  return <button type="button" className={style(look, className)} {...rest} />
}

export function ButtonLink({ look = "primary", className, ...rest }: ComponentProps<"a"> & { look?: Look }) {
  return <a className={style(look, className)} {...rest} />
}
