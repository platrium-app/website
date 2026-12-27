import type { NextConfig } from "next"

// Everything is static for now. Remove "output" when the site needs a server, such as for subscriptions.
const config: NextConfig = { output: "export" }

export default config
