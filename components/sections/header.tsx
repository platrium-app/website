import { site } from "@/app/site"
import { ButtonLink } from "@/components/ui/button"
import { Ring } from "@/components/ui/ring"

export function Header() {
  return (
    <header className="wrap relative z-10 flex h-20 items-center justify-between">
      <a href="/" className="flex items-center gap-2 font-display text-xl font-medium tracking-tight">
        <Ring className="size-7" />
        Platrium
      </a>
      <nav className="flex items-center gap-1 bg-page p-1 text-[0.95rem]">
        <a href={site.docs} className="px-4 py-2 underline-offset-4 hover:underline">
          Docs
        </a>
        <ButtonLink look="secondary" href={site.github} className="h-10! px-5!">
          GitHub
        </ButtonLink>
      </nav>
    </header>
  )
}
