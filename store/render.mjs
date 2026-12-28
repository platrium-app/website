// node store/render.mjs [iphone ipad …]: draws the store pictures into app-store/.
import { execFileSync } from "node:child_process"
import { mkdirSync } from "node:fs"
import { fileURLToPath } from "node:url"

const sets = {
  iphone: { width: 1206, height: 2622, slides: 7 },
  ipad: { width: 2752, height: 2064, slides: 7 },
  "duo-open": { width: 2853, height: 2007, slides: 7, page: "duo" },
  "duo-closed": { width: 1398, height: 2034, slides: 7, page: "duo" },
  mac: { width: 2880, height: 1800, slides: 6 },
  windows: { width: 3840, height: 2160, slides: 6 },
  "windows-hero": { width: 3840, height: 2160, page: "hero" },
  header: { width: 3840, height: 1646, page: "header" },
  search: { width: 3840, height: 2560, page: "header" },
  universal: { width: 5244, height: 2950, page: "header" },
}
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const here = fileURLToPath(new URL(".", import.meta.url))

for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(sets)) {
  const { width, height, slides = 1, page = name } = sets[name]
  const out = `${here}../app-store/${name}`
  mkdirSync(out, { recursive: true })
  for (let i = 1; i <= slides; i++) {
    execFileSync(
      chrome,
      [
        "--headless",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--virtual-time-budget=5000",
        `--window-size=${width},${height}`,
        `--screenshot=${out}/${name}-${i}.png`,
        `file://${here}${page}.html?set=${name}&slide=${i}`,
      ],
      { stdio: "ignore" },
    )
    console.log(`${name}-${i}.png`)
  }
}
