import { Crossing } from "@/components/ui/crossing"

/** `true` is included, `false` isn't, and a text is shown as it is. */
type Value = boolean | string

const rows: [name: string, about: string, community: Value, enterprise: Value][] = [
  ["Files, sharing and versions", "On the web, your phone, your computer and the command line.", true, true],
  ["Office integration", "With an editor that speaks WOPI.", true, true],
  ["Single Sign-On", "With your OpenID Connect provider.", true, true],
  ["Clusters", "With every database, storage and queue.", true, true],
  ["Metrics and traces", "With OpenTelemetry, and dashboards for Grafana.", true, true],
  ["Storage limits for drives", "For all of them, or for a single one.", true, true],
  ["Multi-tenancy", "Several organizations, each with its own people, files and sign-in.", false, true],
  ["Storage limits for organizations", "For everything that one of them stores.", false, true],
  ["SCIM provisioning", "Your identity provider adds and removes people and groups.", false, true],
  ["Audit logs with SIEM export", "Who did what, and when, sent over OpenTelemetry.", false, true],
  ["SAML sign-in", "For identity providers without OpenID Connect.", false, "Planned"],
  ["Licence", "", "AGPL 3.0", "Subscription"],
]

function Cell({ value }: { value: Value }) {
  return (
    <td className="px-1 text-center text-xs text-muted sm:text-base">
      {typeof value === "string" ? (
        value
      ) : (
        <>
          <span className="sr-only">{value ? "Included" : "Not included"}</span>
          <span className={`mx-auto block ${value ? "size-3 bg-accent" : "h-px w-3 bg-muted"}`} />
        </>
      )}
    </td>
  )
}

export function Editions() {
  return (
    <section id="editions" className="wrap pt-20 pb-28 sm:pt-28 sm:pb-40">
      <h2>
        Real open source.
        <br />
        No caveats.
      </h2>
      <p className="mt-6 max-w-[36rem] text-lg text-pretty text-muted sm:text-xl">
        The whole product is in the Community edition, free for everyone. Enterprise adds what large organizations and
        cloud providers need.
      </p>

      <Crossing at={[0, 50, 75, 100]} className="mt-16 sm:mt-28">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-1/2" />
            <col className="w-1/4" />
            <col className="w-1/4" />
          </colgroup>
          <thead className="font-display text-sm tracking-tight sm:text-2xl">
            <tr className="h-24 sm:h-32">
              <th scope="col">
                <span className="sr-only">Feature</span>
              </th>
              <th scope="col" className="text-center font-medium">
                Community
                <span className="mt-1 block font-sans text-xs leading-snug font-normal tracking-normal text-ink/75 sm:text-base">
                  Fully open source
                </span>
              </th>
              <th
                scope="col"
                className="bg-[url(/shots/tracks.webp)] bg-cover text-center font-medium dark:bg-[url(/shots/tracks-dark.webp)]"
              >
                Enterprise
                <span className="mt-1 block font-sans text-xs leading-snug font-normal tracking-normal text-ink/75 sm:text-base">
                  Builds on Community
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, about, community, enterprise]) => (
              <tr key={name} className="h-16 border-t border-edge transition-colors hover:bg-ink/5 sm:h-20">
                <th scope="row" className="py-3 pr-3 pl-3 font-normal sm:pl-7">
                  <span className="block leading-snug font-medium sm:text-lg">{name}</span>
                  <span className="block text-muted max-sm:hidden">{about}</span>
                </th>
                <Cell value={community} />
                <Cell value={enterprise} />
              </tr>
            ))}
          </tbody>
        </table>
      </Crossing>
    </section>
  )
}
