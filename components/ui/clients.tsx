"use client"

import { site } from "@/app/site"
import { Arrow } from "@/components/ui/arrow"
import { Dialog } from "@/components/ui/dialog"
import { Logo } from "@/components/ui/logo"
import { platforms } from "@/components/ui/platform"

/** The list of all clients, for visitors who want one for another system. */
export function Clients() {
  return (
    <Dialog
      title="All clients"
      className="modal"
      triggerClass="inline-flex items-center gap-1.5 text-ink underline underline-offset-4 focus-visible:outline-offset-1"
      trigger={
        <>
          See all clients
          <Arrow className="size-3" />
        </>
      }
    >
      <ul className="divide-y divide-edge">
        {platforms.map((platform) => (
          <li key={platform}>
            <a href={site.releases} target="_blank" className="tint flex h-16 items-center gap-4 px-5 font-medium">
              <Logo name={platform} />
              {platform}
              <span className="ml-auto flex items-center gap-2 text-sm font-normal text-muted">
                Download
                <Arrow className="size-3" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Dialog>
  )
}
