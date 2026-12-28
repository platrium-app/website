---
name: store-pictures
description: Make or change the App Store and Microsoft Store pictures of Platrium (iPhone, iPad, iPhone Duo, Mac, Windows, header, search results). Use for new screenshots, new captions, new sizes or a new device.
---

# Store pictures

There is no framework. Each set is a web page in `store/`, and headless Chrome takes a picture of every slide at the exact size.

```bash
npm install                       # for the font
node store/render.mjs             # everything, into app-store/ (not committed)
node store/render.mjs ipad header # only these
```

| File | What it is |
| --- | --- |
| `store/kit.js`, `store/kit.css` | The parts: `ring`, `squares`, `device`, `piece`, `logo`, `show` |
| `store/iphone.html`, `store/ipad.html`, `store/mac.html`, `store/windows.html` | One entry per slide: text, background, art, devices |
| `store/duo.html` | iPhone Duo, both displays. `?set=duo-open` or `duo-closed` |
| `store/header.html` | Header, search results and the universal image. Add `#safe` to the address to see the safe area |
| `store/screens/` | Real pictures of the app, `<device>-<screen>.png` |
| `store/finished/` | Small copies of the published pictures. Look at these first, and update them when a set changes |
| `store/accounts.sh` | Example servers in the account list of a simulator |

Open a page in a browser to see all its slides next to each other. Opening `store/header.html` needs `?set=header`, `search` or `universal`.

## Look

- Colours, ring and squares are the ones of the website. The font is Schibsted Grotesk.
- One short sentence per slide, two or three lines, about one thing the app does today.
- The first three slides matter most: they show in search results.
- `piece` cuts a part out of a screen and shows it larger on top. Put it over the same part of the screen, or it shows twice.
- Keep a ring whole on one slide. The App Store leaves space between slides, so halves never line up. (The iPhone set still has rings across two slides. It is published that way.)
- No text over art or devices. Light and dark mode is not a selling point.

## Take the screens

1. Run an engine with its own database, port and example data. Never use real accounts. The example is "Alder Studio" with nora@alder.example, the drives Projects, Office, Marketing and Photos, and coloured folders. Spread the dates out, or everything shows the same day.
2. Make new simulators, so nobody's own ones change, and set the status bar:
   ```bash
   xcrun simctl status_bar <id> override --time 9:41 --batteryState discharging --batteryLevel 100 --cellularBars 4 --wifiBars 3
   xcrun simctl io <id> screenshot store/screens/iphone-home.png
   ```
3. Build the app, sign in, open each screen and take it. Pull sheets fully open, they look cleaner.
4. iPad: turn it to landscape and drag the edge of the sidebar as wide as it goes, again after every launch. In Files, use the column view.
5. Accounts: `store/accounts.sh <id> on`, take the picture, then `off`. The example accounts stay in the Files app: hide them there with Edit Sidebar.
6. Start the app from the Home Screen, or the status bar shows a "Files" back button.
7. Delete the simulators afterwards.

### iPhone Duo

Needs the iOS 27.1 simulator or newer. Take every screen twice, fully closed and fully open, never half open:

```bash
xcrun simctl io <id> screenshot --display=1 --mask=ignored store/screens/closed-home.png # closed
xcrun simctl io <id> screenshot --display=3 --mask=ignored store/screens/open-home.png   # open
```

Without `--display` it fails. The camera is missing in these pictures, `kit.css` draws it. In Files, close the sidebar when open and scroll the columns to the start.

A real device works over a cable too:

```bash
xcrun devicectl device info displays -d <id>
xcrun devicectl device capture screenshot -d <id> --display-unique-id <display> --destination store/screens/open-home.png
```

### Mac

Take the window on a Retina screen, 1026 x 604 points, so every picture is 2052 x 1208. Use light mode and the example account, and keep the window in front, or its buttons are grey. Take only the window, without its shadow; `kit.css` rounds the corners.

- Finder: open the drive in column view, hide the sidebar (it lists your own places), and pick a downloaded picture so the preview shows.
- If Finder can't open the drive, macOS may be starting the extension of a deleted build. `pluginkit -m -A -D -v | grep -i platrium` and the log of `fileproviderd` show which one. Remove it with `lsregister -u <app>`.
- `accounts.sh` is not for a real Mac: the example accounts would show up in Finder. That is why the Mac set has no accounts slide.

### Windows

Any Windows 11 PC works, also over Remote Desktop: turn on "Optimize for Retina displays" there, or the pictures are soft. Use light mode. Every app window is 2204 x 1502 pixels, cut exactly at its edge; `kit.css` rounds the corners.

- The PC must reach the example engine over https, and `APP_URL` must be that same address, or signing in fails. A named Cloudflare tunnel works. Take it down afterwards.
- File Explorer: press "Open folder" in the app, open the drive from the navigation pane so the address starts with "Platrium", and scroll the pane until only the example drive shows. Scale the picture to 2204 wide.

## Sizes

| Set | Pixels |
| --- | --- |
| iPhone 6.3" | 1206 x 2622 |
| iPad 13" | 2752 x 2064 |
| iPhone Duo, closed and open | 1398 x 2034 and 2853 x 2007 |
| Mac | 2880 x 1800 |
| Windows | 3840 x 2160 |
| Header | 3840 x 1646 |
| Search results | 3840 x 2560 |
| Universal | 5244 x 2950 |

PNG without transparency, up to 10 per device. The Microsoft Store takes 1366 x 768 up to 3840 x 2160, below 50 MB. Check the current rules: [screenshots](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications), [header and search](https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications), [Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/screenshots-and-images).
