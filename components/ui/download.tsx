"use client"

import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { platforms, usePlatform } from "@/components/ui/platform"

/** Offers the client for the system of the visitor. */
export function Download() {
  const platform = usePlatform()
  return (
    <ButtonLink look="secondary" href={site.releases} className="gap-3">
      {platform && (
        <svg viewBox="0 0 24 24" className="-ml-1 size-5 fill-current" aria-hidden="true">
          <path d={platforms[platform]} />
        </svg>
      )}
      Download {platform} client
    </ButtonLink>
  )
}
