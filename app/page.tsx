import type { ReactNode } from "react"
import { Parts } from "@/components/parts"
import { Logo } from "@/components/ring"
import { MissingShot, Shot } from "@/components/shot"
import { Upload } from "@/components/upload"
import { site } from "./site"

const everyday = [
  [
    "Sharing",
    "With people, groups, your whole organization or anyone with the link. Access can end on a date you pick.",
  ],
  ["Versions", "Saving a file keeps the one before. Go back to it, or give it a name so it stays."],
  ["Trash", "Deleted files can be restored for 30 days, or as long as you decide."],
  ["Search", "Finds files and folders by name, everywhere you have access."],
  ["Previews", "PDFs, pictures, video and sound open right in the browser."],
  ["Office documents", "Connect an editor that speaks WOPI, and documents open and save in Platrium."],
  ["Sign-in", "Passwords, or the OpenID Connect provider you already use."],
  ["Command line", "Copy, list and share files from scripts and servers."],
]

const enterprise = [
  ["Several organizations", "Each has its own people, files and sign-in address."],
  ["Storage limits per organization", "Decide how much each of them may store in total."],
  ["Set up in one step", "Add an organization together with its first administrator."],
]

const planned = ["User provisioning with SCIM", "Audit log", "Export to a SIEM"]

function Section({ title, intro, children }: { title: string; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="wrap py-20 sm:py-32">
      <h2 className="max-w-[16ch]">{title}</h2>
      <p className="mt-6 max-w-[58ch] text-xl leading-relaxed text-muted">{intro}</p>
      {children}
    </section>
  )
}

function Caption({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figcaption className="mt-6 max-w-[36ch]">
      <h3>{title}</h3>
      <p className="mt-2 text-muted">{children}</p>
    </figcaption>
  )
}

function Box({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <li className={`grid min-h-14 place-items-center rounded-md px-1 py-3 text-center text-sm sm:text-base ${className}`}>
      {children}
    </li>
  )
}

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only z-10 bg-white p-4 focus:not-sr-only focus:absolute">
        Skip to content
      </a>
      <header className="wrap flex items-center justify-between py-6">
        <a href="/" className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight">
          <Logo className="size-8" />
          Platrium
        </a>
        <nav className="flex gap-6 text-base sm:gap-8">
          <a href={site.docs} className="hover:underline">
            Docs
          </a>
          <a href={site.github} className="hover:underline">
            GitHub
          </a>
        </nav>
      </header>

      <main id="main">
        <div className="wrap pt-14 pb-16 sm:pt-24 sm:pb-20">
          <h1 className="max-w-[10ch]">Your files, on your own servers.</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-[52ch] text-xl leading-relaxed">
              Platrium is an open source file platform for the web, iPhone, iPad, Mac and Android. Your files show up in
              the file app your device already has.
            </p>
            <div>
              <div className="flex flex-wrap gap-3">
                <a href={site.github} className="rounded-full bg-blue px-6 py-3 font-medium text-white hover:bg-black">
                  View on GitHub
                </a>
                <a href={site.docs} className="rounded-full border border-black px-6 py-3 font-medium hover:bg-pale">
                  Read the docs
                </a>
              </div>
              <p className="mt-4 text-base text-muted">In development. There is no release yet.</p>
            </div>
          </div>
        </div>

        <div className="panel overflow-hidden">
          <div className="wrap relative pt-16 sm:pt-28">
            <Shot
              first
              name="web-folder"
              alt="A folder in the web app, with drawings, a budget and a floor plan"
              width={2000}
              height={1250}
              className="-mb-px w-[150%] rounded-b-none sm:w-[84%]"
            />
            <MissingShot className="absolute right-5 bottom-0 aspect-[1/2] w-[38%] sm:right-10 sm:w-[19%]">
              iPhone, same folder
            </MissingShot>
          </div>
        </div>

        <Section
          title="In the file app you already use"
          intro="Platrium has its own apps, but you can leave them closed. Your drives sit next to everything else on your device, and any app can open files from them. A file is downloaded when you open it."
        >
          <div className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-[3fr_6fr_3fr]">
            <figure>
              <MissingShot className="aspect-[1/2]">Files on iPhone</MissingShot>
              <Caption title="Files on iPhone and iPad">Open, save, rename and move, without the Platrium app.</Caption>
            </figure>
            <figure className="sm:order-last sm:col-span-2 lg:order-none lg:col-span-1">
              <MissingShot className="aspect-[4/3]">The Finder on a Mac</MissingShot>
              <Caption title="The Finder on a Mac">
                Your drives are in the sidebar. Files take up space on your Mac only once you open them.
              </Caption>
            </figure>
            <figure>
              <MissingShot className="aspect-[1/2]">The file picker on Android</MissingShot>
              <Caption title="The file picker on Android">
                Attach a file from Platrium in any app that asks for one.
              </Caption>
            </figure>
          </div>
        </Section>

        <div className="panel">
          <Section
            title="How files travel"
            intro="The server hands out the address. The data goes straight to your storage."
          >
            <div className="mt-14 grid items-start gap-x-24 gap-y-14 lg:grid-cols-[6fr_5fr]">
              <Upload />
              <div>
                <dl className="space-y-9">
                  <div>
                    <dt className="font-display text-2xl font-semibold tracking-tight">
                      The same piece is stored once
                    </dt>
                    <dd className="mt-2 text-muted">
                      Files are split into pieces of 4 MB, and each piece is named after its content. If two files share
                      a piece, it takes up space once.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-semibold tracking-tight">A broken upload continues</dt>
                    <dd className="mt-2 text-muted">Pieces that have arrived aren’t sent again.</dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-semibold tracking-tight">Every piece is checked</dt>
                    <dd className="mt-2 text-muted">A piece that doesn’t match its name isn’t stored.</dd>
                  </div>
                </dl>
                <p className="mt-10 border-t border-black/20 pt-6 text-base text-muted">
                  This is how it works with Amazon S3 and storage that is compatible with it. If your files are on the
                  server’s own disk, the server sends and receives the pieces itself.
                </p>
              </div>
            </div>
          </Section>
        </div>

        <Section
          title="From one computer to many"
          intro="Start with one server. If it gets too small, run more of the same."
        >
          <div className="mt-16 grid gap-x-20 gap-y-16 lg:grid-cols-[4fr_7fr]">
            <figure className="row-span-2 grid grid-rows-subgrid gap-y-0">
              <ul className="grid grid-cols-2 gap-2 self-end">
                <Box className="col-span-2 min-h-30 bg-blue font-medium text-white">Platrium</Box>
                <Box className="border border-black">Database</Box>
                <Box className="border border-black">Disk</Box>
              </ul>
              <Caption title="One server">
                Platrium is a single program. Next to it you need a database and a disk.
              </Caption>
            </figure>
            <figure className="row-span-2 grid grid-rows-subgrid gap-y-0">
              <ul className="grid grid-cols-4 gap-2">
                <Box className="col-span-4 border border-black">Load balancer</Box>
                {[1, 2, 3, 4].map((n) => (
                  <Box key={n} className="min-h-30 bg-blue font-medium text-white">
                    Engine
                  </Box>
                ))}
                {[1, 2, 3, 4].map((n) => (
                  <Box key={n} className="border-2 border-blue font-medium">
                    Worker
                  </Box>
                ))}
                {["Database", "Index", "Queues", "Storage"].map((name) => (
                  <Box key={name} className="border border-black">
                    {name}
                  </Box>
                ))}
              </ul>
              <Caption title="A cluster">
                Engines answer the apps and workers do the jobs in the background. Add, replace or stop any of them
                while the others go on.
              </Caption>
            </figure>
          </div>
        </Section>

        <Section
          title="Choose the parts"
          intro="Made for your own hardware first. What is built in is enough for one server, and each part can be exchanged."
        >
          <div className="mt-14">
            <Parts />
          </div>
        </Section>

        <div className="panel overflow-hidden">
          <Section title="Made for every day" intro="What you expect from a place for your files.">
            <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {everyday.map(([name, text]) => (
                <div key={name}>
                  <dt className="font-display text-xl font-semibold tracking-tight">{name}</dt>
                  <dd className="mt-1.5 text-base text-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <Shot
              name="web-preview"
              alt="A floor plan, opened as a PDF in the web app"
              width={2000}
              height={1250}
              className="mt-16 -mb-20 w-[150%] rounded-b-none sm:-mb-32 sm:w-full"
            />
          </Section>
        </div>

        <Section
          title="For more than one organization"
          intro="The Enterprise Edition is for those who run Platrium for others. It needs a subscription."
        >
          <div className="mt-14 grid gap-x-20 gap-y-14 lg:grid-cols-[7fr_4fr]">
            <dl className="divide-y divide-line border-y border-line">
              {enterprise.map(([name, text]) => (
                <div key={name} className="grid gap-x-10 gap-y-1 py-6 sm:grid-cols-2">
                  <dt className="font-display text-xl font-semibold tracking-tight">{name}</dt>
                  <dd className="text-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h3>Planned</h3>
              <ul className="mt-4 space-y-2 text-muted">
                {planned.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer className="bg-black text-white">
        <div className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-[7fr_4fr]">
          <div>
            <h2 className="max-w-[15ch]">Read&nbsp;it, run&nbsp;it, change&nbsp;it</h2>
            <p className="mt-6 max-w-[52ch] text-xl leading-relaxed">
              Platrium is open source under the AGPL 3.0. The enterprise features and the official app builds have a
              licence of their own.
            </p>
          </div>
          <ul className="space-y-3 text-xl lg:self-end">
            {[
              ["Code on GitHub", site.github],
              ["Documentation", site.docs],
              ["Open source licence", `${site.github}/blob/main/LICENSE`],
              ["Enterprise licence", `${site.github}/blob/main/LICENSE-ENTERPRISE`],
            ].map(([name, href]) => (
              <li key={name}>
                <a href={href} className="underline decoration-1 underline-offset-6 outline-white! hover:decoration-2">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}
