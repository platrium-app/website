import { sections, site } from "@/app/site"
import { Arrow } from "@/components/ui/arrow"
import { ButtonLink } from "@/components/ui/button"
import { Download } from "@/components/ui/download"
import { Ring } from "@/components/ui/ring"

const columns = [
  { title: "Platrium", links: sections },
  {
    title: "Resources",
    links: [
      ["Documentation", site.docs],
      ["GitHub", site.github],
      ["Releases", site.releases],
      ["Report a problem", `${site.github}/issues`],
      ["Community licence", `${site.github}/blob/main/LICENSE`],
      ["Enterprise licence", `${site.github}/blob/main/LICENSE-ENTERPRISE`],
      ["Privacy policy", "/privacy"],
    ],
  },
]

export function Footer() {
  return (
    <footer className="wrap pt-12 sm:pt-20">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2 max-lg:pb-14">
          <h2>
            Your files.
            <br />
            Your servers.
          </h2>
          <div className="mt-10 grid w-fit gap-3 sm:flex">
            <ButtonLink href={site.docs} className="gap-3">
              Get started
              <Arrow />
            </ButtonLink>
            <Download />
          </div>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="font-medium">{title}</p>
            <ul className="mt-4 text-muted">
              {links.map(([name, href]) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("/") ? undefined : "_blank"}
                    className="inline-block py-1.5 underline-offset-4 hover:text-ink hover:underline"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-20 pb-10 text-sm text-muted sm:pt-28">
        <a href="/" className="flex items-center gap-2 font-display text-lg font-medium tracking-tight text-ink">
          <Ring className="size-6" />
          Platrium
        </a>
        <p>© 2026 Atheesh. Open source under the AGPL 3.0.</p>
      </div>
    </footer>
  )
}
