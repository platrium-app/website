import { useSyncExternalStore } from "react"

/** The systems with a client. */
export const platforms = ["macOS", "iOS", "Android", "Windows", "Linux"] as const

export type Platform = (typeof platforms)[number]

function detect(): Platform | undefined {
  const agent = navigator.userAgent
  // An iPad says that it is a Mac, but only iOS and iPadOS know this style.
  if (/iPhone|iPad/.test(agent) || CSS.supports("-webkit-touch-callout", "none")) return "iOS"
  if (/Android/.test(agent)) return "Android"
  if (/Mac/.test(agent)) return "macOS"
  if (/Windows/.test(agent)) return "Windows"
  if (/Linux|X11/.test(agent)) return "Linux"
}

const never = () => () => {}

/** The system of the visitor. Undefined if it is another one, and in the HTML that everybody gets first. */
export const usePlatform = () => useSyncExternalStore(never, detect, () => undefined)
