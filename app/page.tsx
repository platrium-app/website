import { Deployment } from "@/components/sections/deployment"
import { Editions } from "@/components/sections/editions"
import { Features } from "@/components/sections/features"
import { Footer } from "@/components/sections/footer"
import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Technology } from "@/components/sections/technology"

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only z-30 bg-white p-4 focus:not-sr-only focus:absolute">
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Features />
        <Deployment />
        <Editions />
        <Technology />
      </main>
      <Footer />
    </>
  )
}
