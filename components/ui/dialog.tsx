"use client"

import { useRef, type MouseEvent, type ReactNode } from "react"

type Props = {
  title: string
  /** What the button that opens it shows. */
  trigger: ReactNode
  triggerClass?: string
  triggerLabel?: string
  className: "sidebar" | "modal"
  children: ReactNode
}

/** A click on a link or next to the dialog closes it, and so does Escape. */
export function Dialog({ title, trigger, triggerClass = "", triggerLabel, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = (event: MouseEvent) => {
    const target = event.target as Element
    if (target === ref.current || target.closest("a")) ref.current?.close()
  }
  return (
    <>
      <button
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className={`cursor-pointer ${triggerClass}`}
      >
        {trigger}
      </button>
      <dialog ref={ref} aria-label={title} onClick={close} className={className}>
        <div className="flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-edge pr-3 pl-5">
            <p className="font-display text-xl font-medium tracking-tight">{title}</p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
              className="grid size-11 cursor-pointer place-items-center"
            >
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
