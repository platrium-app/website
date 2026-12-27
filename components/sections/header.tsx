import { site } from "@/app/site"
import { Dialog } from "@/components/ui/dialog"
import { Ring } from "@/components/ui/ring"
import { Star } from "@/components/ui/star"

const sections = [
  ["Features", "#features"],
  ["Deployment", "#deployment"],
  ["Editions", "#editions"],
  ["Uploads", "#uploads"],
]

export function Header() {
  return (
    <header className="bar sticky top-0 z-20">
      <div className="wrap flex h-20 items-center justify-between lg:justify-start">
        <a href="/" className="flex items-center gap-2 font-display text-xl font-medium tracking-tight">
          <Ring className="size-7" />
          Platrium
        </a>
        <nav aria-label="Sections" className="ml-6 hidden text-[0.95rem] lg:flex">
          {sections.map(([name, href]) => (
            <a key={href} href={href} className="px-3 py-2 underline-offset-4 hover:underline">
              {name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 bg-page p-1 text-[0.95rem] lg:ml-auto">
          <a href={site.docs} target="_blank" className="hidden px-4 py-2 underline-offset-4 hover:underline lg:block">
            Docs
          </a>
          <Star className="h-10! px-5! max-sm:hidden" />
          <Dialog
            title="Menu"
            className="sidebar"
            triggerLabel="Open the menu"
            triggerClass="-mr-2 grid size-11 place-items-center lg:hidden"
            trigger={
              <svg viewBox="0 0 24 24" className="size-6 stroke-current stroke-[1.75]" aria-hidden="true">
                <path d="M3 8h18M3 16h18" />
              </svg>
            }
          >
            <nav aria-label="Sections" className="flex flex-col font-display text-2xl font-medium tracking-tight">
              {sections.map(([name, href]) => (
                <a key={href} href={href} className="tint border-b border-edge px-5 py-4">
                  {name}
                </a>
              ))}
              <a href={site.docs} target="_blank" className="tint border-b border-edge px-5 py-4">
                Docs
              </a>
            </nav>
            <Star className="mx-5 mt-auto mb-5" />
          </Dialog>
        </div>
      </div>
    </header>
  )
}
