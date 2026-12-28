// What every store picture is made of. All numbers are pixels of the finished picture.
const blue = "#06f",
  navy = "#0052cc",
  sky = "#dfeaff",
  red = "#ed1a38",
  wine = "#c8102e",
  white = "#fff",
  black = "#000"
const screenWidth = { iphone: 1206, ipad: 2752, open: 2853, closed: 1398, mac: 2052, windows: 2204 }

// The ring of the logo.
const ring = (x, y, r, a = blue, b = red, gap = 0.021) => {
  const q = r * 0.36,
    g = r * gap
  return `<path d="M${x - g} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + g}H${x + q}A${q} ${q} 0 1 1 ${x - g} ${y - q}Z" fill="${a}"/>
    <path d="M${x + g} ${y - r}V${y - q}A${q} ${q} 0 0 1 ${x + q} ${y - g}H${x + r}A${r} ${r} 0 0 0 ${x + g} ${y - r}Z" fill="${b}"/>`
}

// Squares on a grid of 201: [column, row, colour].
const squares = (cells, left = 7) =>
  cells.map(([c, r, f]) => `<rect x="${left + c * 201}" y="${20 + r * 201}" width="186" height="186" fill="${f}"/>`).join("")

// A device with a picture from screens/ in it.
const device = (screen, x, y, width, turn = 0, style = "") => {
  const kind = screen.split("-")[0],
    z = width / { iphone: 1000, ipad: 2300, open: 2300, closed: 1000, mac: 2300, windows: 2204 }[kind]
  return `<div class="device ${kind}" style="zoom:${z};left:${x / z}px;top:${y / z}px;transform:rotate(${turn}deg);${style}"><div><img src="screens/${screen}.png"></div></div>`
}

// A piece of a screen, enlarged on top of it. The cut is in pixels of the screen: [x, y, width, height].
const piece = (screen, x, y, width, [cx, cy, cw, ch], radius = 0, turn = 0, kind = "") => {
  const z = width / cw
  return `<div class="piece ${kind}" style="left:${x}px;top:${y}px;width:${width}px;height:${ch * z}px;border-radius:${radius}px;transform:rotate(${turn}deg)">
    <img src="screens/${screen}.png" style="width:${screenWidth[screen.split("-")[0]] * z}px;left:${-cx * z}px;top:${-cy * z}px"></div>`
}

const logo = (x, y, size, gap) =>
  `<div class="logo" style="left:${x}px;top:${y}px;font-size:${size}px"><svg width="${size * 1.45}" height="${size * 1.45}" viewBox="0 0 200 200">${ring(100, 100, 98, blue, red, gap)}</svg>Platrium</div>`

// Puts the slides next to each other. render.mjs asks for one at a time with ?slide=1.
const show = (width, height, title, slides) => {
  const only = new URLSearchParams(location.search).get("slide")
  document.body.innerHTML = slides
    .map(({ back = white, color = black, art = "", text = "", top = title.top, inside }, i) => {
      if (only && only != i + 1) return ""
      return `<div class="slide" style="left:${only ? 0 : i * width}px;width:${width}px;height:${height}px;background:${back}">
        <svg width="${width}" height="${height}">${art}</svg>${inside}
        <h2 style="left:${title.left}px;top:${top}px;font-size:${title.size}px;color:${color}">${text}</h2></div>`
    })
    .join("")
}
