import type { Metadata } from "next"
import type { ReactNode } from "react"
import { site } from "@/app/site"
import { Footer } from "@/components/sections/footer"
import { Header } from "@/components/sections/header"

const description = "What the Platrium apps and this website do with your data."

export const metadata: Metadata = {
  title: "Privacy Policy | Platrium",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: "/privacy", siteName: "Platrium", title: "Privacy Policy", description },
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="underline underline-offset-4 hover:no-underline">
    {children}
  </a>
)

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-12 space-y-4">
    <h2 className="text-2xl! tracking-tight!">{title}</h2>
    {children}
  </section>
)

const List = ({ children }: { children: ReactNode }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>

export default function Privacy() {
  const email = <Link href={`mailto:${site.email}`}>{site.email}</Link>
  return (
    <>
      <Header />
      <main id="main" className="wrap pt-12 pb-16 sm:pt-20">
        <div className="max-w-2xl">
          <h1>Privacy Policy</h1>
          <p className="mt-6 text-muted">Last changed on December 28, 2026</p>

          <div className="mt-10 space-y-4 text-lg">
            <p>
              Platrium is a drive that you or your organization host yourselves. We make the software. We don&apos;t run
              your server, and we don&apos;t receive your files, your account or your password.
            </p>
            <p>The apps have no ads, no analytics and no tracking.</p>
          </div>

          <Section title="Who this policy is from">
            <p>
              &ldquo;We&rdquo; are the makers of Platrium: Atheesh, who runs the project and is responsible for the data
              described here. This policy covers the Platrium apps for iPhone, iPad, Mac, Android, Windows and Linux,
              and the website platrium.org. You can reach us at {email}.
            </p>
          </Section>

          <Section title="Your Platrium server">
            <p>
              The apps connect to the server whose address you enter. Whoever runs that server, such as your
              organization or you, decides what happens to the data on it. Ask them for their privacy policy. We have no
              access to it.
            </p>
            <p>To do their work, the apps send this to your server, and to no server of ours:</p>
            <List>
              <li>what you sign in with, such as your email address and password</li>
              <li>the files and folders that you upload, change, share or delete, and what you search for</li>
              <li>the name and type of your device and the version of the app, so that you can see where you&apos;re signed in</li>
              <li>an address for push notifications, if your server uses them</li>
            </List>
            <p>
              As with any connection, the server also sees your IP address. If your organization has its own sign-in
              service, you sign in there, and its privacy policy applies.
            </p>
          </Section>

          <Section title="What stays on your device">
            <p>
              The apps keep your accounts, the sign-in keys for them, lists of your files, and the files that you
              opened or downloaded on your device. They need this to work quickly and without a connection. We
              can&apos;t see any of it.
            </p>
            <p>
              The apps only read the photos and files that you choose, or that you put in your Platrium folders. They
              don&apos;t ask for your location or your contacts.
            </p>
          </Section>

          <Section title="Push notifications">
            <p>
              If your server uses push notifications, it sends them to your device through Apple or Google. They tell the
              app that something changed. They contain no names of files and nothing from inside them. Apple and Google
              handle them under their own privacy policies.
            </p>
          </Section>

          <Section title="App stores">
            <p>
              If you get an app from a store, its operator handles your data under its own privacy policy. Apple, Google
              and Microsoft show us statistics, such as the number of downloads, and may pass on crash reports, depending
              on the settings of your device. We use them only to fix and improve the apps, and don&apos;t use them to
              find out who you are.
            </p>
          </Section>

          <Section title="This website">
            <p>
              This website has no analytics and we set no cookies. Cloudflare delivers it for us, and handles technical
              data such as your IP address to do that and to protect it from attacks. The source code and the downloads
              are on GitHub, which has its own privacy policy.
            </p>
          </Section>

          <Section title="When you write to us">
            <p>
              If you send us an email, we receive your address and what you write. We use it to answer you, and keep it
              only for as long as we need it for that or the law requires. What you post on GitHub is public.
            </p>
          </Section>

          <Section title="Who else receives data">
            <p>
              We don&apos;t sell your data or share it for advertising. The only companies that handle data for us are the
              ones that deliver this website and our email. We require them to protect it at least as well as this policy
              does. We also hand over data if the law makes us.
            </p>
          </Section>

          <Section title="Deleting your data and your rights">
            <List>
              <li>
                <strong className="font-medium">On your device:</strong> sign out of an account and remove the app.
              </li>
              <li>
                <strong className="font-medium">On your server:</strong> delete your files in the app. To have your
                account or other data deleted, ask whoever runs the server. We can&apos;t do it for you.
              </li>
              <li>
                <strong className="font-medium">With us:</strong> write to {email} to see, correct or delete what we have
                about you, such as your emails, or to object to its use. You can withdraw your consent at any time.
              </li>
            </List>
            <p>
              Under the GDPR, we handle emails and technical data because we have a legitimate interest in answering you
              and in running a safe website. You can also complain to the data protection authority where you live.
            </p>
          </Section>

          <Section title="Children">
            <p>The apps aren&apos;t made for children, and we don&apos;t knowingly collect data about them.</p>
          </Section>

          <Section title="Changes">
            <p>If this policy changes, the new version will be on this page, with a new date at the top.</p>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  )
}
