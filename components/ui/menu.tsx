"use client"

import { useRef, type MouseEvent, type ReactNode } from "react"

const button = "grid size-11 cursor-pointer place-items-center"

/** A sidebar for small windows. A click on a link or next to the sidebar closes it, and so does Escape. */
export function Menu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = (event: MouseEvent) => {
    const target = event.target as Element
    if (target === ref.current || target.closest("a")) ref.current?.close()
  }
  return (
    <>
      <button
        type="button"
        aria-label="Open the menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className={`${button} -mr-2 lg:hidden`}
      >
        <svg viewBox="0 0 24 24" className="size-6 stroke-current stroke-[1.75]" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>
      <dialog ref={ref} aria-label="Menu" onClick={close} className="sidebar">
        <div className="flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-end border-b border-edge px-3 sm:px-8">
            <button type="button" aria-label="Close the menu" onClick={() => ref.current?.close()} className={button}>
              <svg viewBox="0 0 24 24" className="size-6 stroke-current stroke-[1.75]" aria-hidden="true">
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  )
}
