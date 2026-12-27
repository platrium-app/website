import { Deployment } from "@/components/sections/deployment"
import { Editions } from "@/components/sections/editions"
import { Features } from "@/components/sections/features"
import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Upload } from "@/components/sections/upload"

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only z-30 bg-white p-4 focus:not-sr-only focus:absolute">
        Skip to content
      </a>
      <Header />
      <main id="main" className="overflow-x-clip pb-2 sm:pb-3">
        <Hero />
        <Features />
        <Deployment />
        <Editions />
        <Upload />
      </main>
    </>
  )
}
