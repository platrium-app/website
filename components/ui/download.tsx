"use client"

import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"
import { usePlatform } from "@/components/ui/platform"

/** Offers the client for the system of the visitor. */
export function Download() {
  const platform = usePlatform()
  return (
    <ButtonLink look="secondary" href={site.releases} className="gap-3">
      {platform && <Logo name={platform} className="-ml-1" />}
      Download {platform} client
    </ButtonLink>
  )
}
