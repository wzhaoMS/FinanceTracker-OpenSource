# Holdr brand guide

Holdr is a private, local-first finance hub for U.S. households: investing, gold and silver, everyday card spending and
card benefits, on your own computer, with a read-only MCP server so AI agents can read the same data. This page
covers the name, the logo files in [`docs/assets/brand/`](assets/brand/), colors, type, and the rules for screenshots.

- [Name and copy](#name-and-copy)
- [Logo files](#logo-files)
- [Clear space and minimum size](#clear-space-and-minimum-size)
- [Color](#color)
- [Type](#type)
- [Do and don't](#do-and-dont)
- [Alt text](#alt-text)
- [Using the assets](#using-the-assets)
- [Screenshots](#screenshots)
- [Re-rendering the PNGs](#re-rendering-the-pngs)
- [Trademarks and advice](#trademarks-and-advice)

## Name and copy

- **Holdr** is the product name (and the project codename for now). One word, capital H, no vowel before the r.
  Not HOLDR, HoldR, Holdr.app or "Holder".
- Use lowercase `holdr` only where code needs it: commands, package and server names, paths.
- The repository is still named FinanceTracker; the product it ships is Holdr.
- **Tagline:** Humans click. Agents read.
- **Subline:** A private, local-first finance hub for U.S. households.
- Keep both exactly as written: sentence case, with their periods, no emoji. "Humans click." is the web app;
  "Agents read." is the read-only MCP server and API.

## Logo files

The mark is the **Holdr Vault**: chamfered squircle vault cheeks framing a 45° ascending emerald beam, drawn as flat
vector geometry with no gradients or filters. The wordmark is "Holdr" set in **Geist 650** (SIL Open Font License 1.1)
and converted to vector paths, not live text: don't retype "Holdr" in another typeface to imitate it.

"-light" files are for light backgrounds (dark lettering); "-dark" files are for dark backgrounds.

| File | What it is | Use it for |
|---|---|---|
| `lockup-light.svg`, `lockup-dark.svg` | Holdr Vault emblem and Geist 650 wordmark side by side | The default logo: headers, app UI (`HoldrLogotype`), docs sites, slides |
| `mark.svg` | Holdr Vault rounded tile mark, 64 × 64 | Avatars, docs, anywhere 24 px or larger |
| `favicon.svg` | Holdr Vault rounded tile drawn on a 32-unit grid, zero gradients | Browser tabs and anything under 24 px |
| `mark-mono.svg` | One color (`currentColor`), standalone Holdr Vault cheeks and beam | Single-color use: print, embossing, inline icons. As an `<img>` it renders black; inline it or set `color` to recolor it |
| `wordmark-light.svg`, `wordmark-dark.svg` | The Geist 650 wordmark alone | Only where the mark already appears nearby |
| `app-icon.svg` | The Holdr Vault mark on a full-bleed `#0B1220` square (no rounded corners) | Platforms that apply their own mask: iOS home screen, Android maskable icons |
| `banner-light.svg`, `banner-dark.svg` | 1280 × 320 card: Holdr Vault tile, Geist 650 wordmark and tagline | The README hero, swapped by color scheme |
| `live-chart-light.svg`, `live-chart-dark.svg` | 1200 × 420 animated SVG: synthetic demo portfolio chart with pulsing live beacon | The README live chart preview, swapped by color scheme (honors `prefers-reduced-motion`) |
| `social-preview.svg` | 1280 × 640 card: Holdr Vault lockup, tagline, subline, four feature chips, a demo chart and a read-only MCP reply | Source of `social-preview.png` |
| `social-preview.png` | 1280 × 640, opaque, under 1 MB | GitHub social preview and link unfurls |
| `favicon-32.png` | Rendered from `favicon.svg` | PNG fallback for browsers without SVG favicons |
| `favicon-192.png` | Rendered from `mark.svg` | Web app manifest and Android home screen |
| `apple-touch-icon-180.png` | Rendered from `app-icon.svg` | iOS home screen (`apple-touch-icon`) |

All SVGs are hand-optimized: no editor metadata, no embedded images, a `<title>` for assistive technology, and IDs
prefixed per file so several can be inlined on one page.

## Clear space and minimum size

- **Clear space:** keep a quarter of the mark's height empty on every side of the mark or the lockup (16 units in the
  64-unit mark). Nothing else (text, edges, other logos) goes inside it. The banners carry their own clear space.
- **Minimum size:** mark 16 px (use `favicon.svg` below 24 px), lockup 24 px tall, wordmark 14 px tall.
- **Banner:** show it at 600 px wide or more where you can; below that the tagline gets small, so keep the tagline in
  the alt text and in the text under the banner.

## Color

Light-theme colors (Archival Linen) are for white or `#F6F5F1` backgrounds; dark-theme colors (Obsidian) are for pitch
black (`#000000`) or GitHub dark (`#0D1117`). Contrast ratios are WCAG 2.x, against `#FFFFFF` (light) and `#000000`
(dark).

| Role | Light theme | Dark theme | Use |
|---|---|---|---|
| Vault beam (`--logo-beam`) | `#0F766E`, 5.47:1 | `#34D399`, 11.44:1 | The Holdr Vault mark's ascending 45° beam and "Agents read." |
| Gain / Live | `#047857`, 5.48:1 (`#00A805` chart) | `#00C805`, 9.21:1 (`#00E013` live dot) | Market gains, portfolio chart lines, and live pulse indicators |
| Bullion | `#A16207`, 4.92:1 | `#F5CE62`, 13.73:1 | Gold and silver accents, focus rings, read-only badges |
| Canvas | `#F6F5F1` / `#FFFFFF` | `#000000` / `#0B0B0D` | Archival Linen light canvas; pitch-black OLED and obsidian dark cards |
| Primary text | `#14171A`, 17.87:1 | `#FFFFFF`, 21.00:1 | Headings, KPI figures, vault cheeks, neutral interactive chrome |
| Secondary text | `#525B65`, 6.95:1 | `#9A9EA6`, 7.82:1 | Secondary text, labels, "Humans click." in the banners |
| Loss | `#B91C1C`, 6.47:1 | `#FF5000`, 5.95:1 | Losses and errors only, never decoration |

Every text pair above passes WCAG AA for body text. Don't swap themes: `#F5CE62` on white is 1.49:1 and `#34D399` on
white is 1.92:1.

The tile mark's own colors are flat and fixed: `#0B1220` Ink tile with a crisp white rim (`rgba(255, 255, 255, 0.14)`)
so the silhouette reads cleanly against dark GitHub and OLED backgrounds, `#F8FAFC` vault cheeks, and `#34D399`
ascending beam. In the unboxed lockup (`lockup-light.svg`, `lockup-dark.svg`, and `HoldrLogotype` in the web app), the
vault cheeks and wordmark take `currentColor` (`#0B1220` light / `#F8FAFC` dark) while the beam takes `--logo-beam`
(`#0F766E` light / `#34D399` dark), keeping interactive UI chrome neutral.

The web app's interface uses these Obsidian dark and Archival Linen light tokens in `apps/web/src/styles.css` and
`apps/web/src/modes.css`.

## Type

- **Geist** for interface and marketing text, **Geist Mono** for numbers and code. Both are by the Geist Project
  Authors (Vercel) under the SIL Open Font License 1.1, and the web app already self-hosts them
  (`@fontsource-variable/geist`, `@fontsource-variable/geist-mono`).
- The wordmark is **Geist 650** converted to vector paths, and the banners' tagline is **Geist Regular** converted to
  outlines, so they look identical on every machine.
- `social-preview.svg` and `live-chart-*.svg` keep live `<text>` with a fallback font stack; `render.mjs` loads Geist
  from `node_modules` when it rasterizes `social-preview.png`.

## Do and don't

Do:

- Use the files as they are and scale them proportionally.
- Pick the variant for the background: "-light" on light, "-dark" on dark, or swap them with `<picture>` (below).
- Use `mark-mono.svg` when there's only one color, or when the background is close to the beam's emerald.

Don't:

- Recolor the vault cheeks or the ascending beam, add gradients, glows or extra shadows, rotate, skew or stretch
  anything.
- Rebuild the wordmark in another font, change its spacing, or set it in a color other than Ink/Primary or Paper/White
  (or one color for mono use).
- Put the full-color tile mark on a busy photo, crop its corners, or put it in another frame.
- Use a dark-theme color on a light background (or the reverse); see the ratios above.
- Use the logo to suggest that a fork, a service or another product is Holdr or is endorsed by it. Forks should have
  their own name and icon.

## Alt text

Keep alt text between 40 and 150 characters and lead with what it is ("Logo of…", "Screenshot of…", "Live blinking…").

| Asset | Alt text |
|---|---|
| Banner (both themes) | Logo of Holdr: a dark vault tile with chamfered cheeks and an ascending emerald beam, with the tagline “Humans click. Agents read.” |
| Live chart (both themes) | Live blinking demo portfolio chart for Holdr showing synthetic household value $842,310.42 (+12.39% over 1Y) with a pulsing live indicator. |
| Lockup | Logo of Holdr: chamfered vault cheeks framing an ascending emerald beam, followed by the word Holdr. |
| Mark, favicon, app icon | Logo of Holdr: a dark rounded tile with chamfered vault cheeks framing an ascending emerald beam. |
| Wordmark | Logo of Holdr: the word Holdr in Geist 650 geometric lettering. |
| Social preview | Logo of Holdr with the tagline “Humans click. Agents read.”, a demo net worth chart and a read-only MCP reply. |
| Screenshot (example) | Screenshot of the Holdr portfolio page in dark mode with demo accounts, holdings, gains and a performance chart. |
| Screenshot (example) | Screenshot of Holdr's card benefits page in dark mode, listing demo statement credits as reimbursed or unused. |

## Using the assets

**README hero.** GitHub picks the source that matches the reader's color scheme:

```html
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/banner-light.svg">
    <img alt="Logo of Holdr: a dark vault tile with chamfered cheeks and an ascending emerald beam, with the tagline “Humans click. Agents read.”" src="docs/assets/brand/banner-light.svg">
  </picture>
</p>
```

**README live blinking chart.** Declarative CSS `@keyframes` animate the live beacon and endpoint pulse rings inside
GitHub's `<img>` renderer with zero JavaScript, pausing under `prefers-reduced-motion: reduce`:

```html
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/live-chart-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/live-chart-light.svg">
    <img alt="Live blinking demo portfolio chart for Holdr showing synthetic household value $842,310.42 (+12.39% over 1Y) with a pulsing live indicator." src="docs/assets/brand/live-chart-light.svg">
  </picture>
</p>
```

Leave out `width` and `height`: GitHub scales the 1280 × 320 banner down to the page width.

**Favicons.** In a web page's `<head>`, with the files copied next to it (copy them; the privacy scan rejects
symbolic links):

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
```

Holdr's web app keeps identical copies in `apps/web/src/assets/brand/`, which Vite publishes as hashed release files;
update them together with these.

**GitHub social preview.** A repository admin uploads `docs/assets/brand/social-preview.png` under Settings → General →
Social preview. It is 1280 × 640 (GitHub's recommended size), opaque and under 1 MB, and keeps 64 px margins, so a
1.91:1 crop loses nothing.

## Screenshots

The README shows four screenshots of the demo, one per page: `docs/assets/screenshots/portfolio.png`, `gold.png`,
`spending.png` and `benefits.png`.

- **Demo data only.** Take every screenshot from the demo (`npm run demo`), never from your own data. No real names,
  account or card numbers (not even the last four digits), addresses, host names, file paths or e-mail addresses.
- **Dark theme, 1600 × 1000 pixels**, all at the same viewport and cropped to the app: no browser chrome, cursor,
  notifications, spinners or half-loaded charts.
- **PNG (or WebP) without metadata:** no text, EXIF, XMP, ICC profile or time chunks. The privacy scan refuses an image
  with any of them, and any image over 1 MB; aim for about 450 KB or less.
- **Location:** `docs/assets/screenshots/`, with lowercase, hyphenated names (`<page>.png`).
- **In the README:** an `<img>` with `width="100%"`, so that it fills its table cell, and alt text that starts with
  "Screenshot of…" and says it is dark mode, 40 to 150 characters ([Alt text](#alt-text)).
- **Before committing:** look at each one at 100 %, and run `npm run privacy:scan`.

Light and dark pairs of the same framing (`<page>-light.png` and `<page>-dark.png`, swapped with `<picture>` like the
banner) are possible future work; until then each page has one dark screenshot.

## Re-rendering the PNGs

The PNGs are generated from the SVGs by [`assets/brand/render.mjs`](assets/brand/render.mjs) with the repository's
own Playwright Chromium (the one the web app's end-to-end tests use). From the repository root, on Windows or macOS:

```sh
npm install                                                  # once: Playwright and the Geist fonts
node node_modules/@playwright/test/cli.js install chromium    # once per machine, if Chromium is missing
node docs/assets/brand/render.mjs                            # writes the four PNGs
node docs/assets/brand/render.mjs --check                    # fails if a PNG no longer matches its SVG
```

The output is deterministic: a fixed viewport and scale, the sRGB color profile, fonts from `node_modules`, no
network, and PNGs re-encoded without metadata. Text can rasterize slightly differently on another operating system,
so `--check` compares pixels, and only the social preview has text.

To change the art itself, edit the SVGs (all coordinates are absolute) and re-render:

- In `social-preview.svg`, text is live: edit it in place. Each chip's label has a `textLength` that keeps it inside
  its pill in other renderers; when you change a label, update that value and the pill's `width`, or remove the
  attribute.
- The banners' tagline is outlined Geist Regular, 34 px, letter spacing −0.3 px, its left edge on the wordmark's left
  edge. To change it, set the new text in those settings in a vector editor, convert it to outlines, and replace the
  two tagline paths.

## Trademarks and advice

Holdr is an independent open-source project. Card issuers, banks, brokerages, retailers and data providers named in
this repository are trademarks of their respective owners; Holdr is not affiliated with, endorsed by or sponsored by
any of them. Holdr and its documentation are not financial, investment, tax or legal advice.
