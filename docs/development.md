# Development

How this repo is laid out, how to check a change, and how the page is published. For anyone who edits the page, the share image or the tools.

## Layout

| Path | What it is |
|---|---|
| `site/index.html` | The page: markup and copy. Static, no build step |
| `site/style.css` | All styles, in the order of the page from top to bottom |
| `site/main.js` | All behaviour: the opening tapes, the colour flood, the commercial controls, the reading line |
| `site/assets/` | Cut-out photos, the can, scene stills, the web version of the commercial |
| `site/og.jpg` | The share image (1200 x 630) |
| `source/og.html` | The source of the share image |
| `source/stills/` | The stills the cut-outs in `site/assets/` were keyed from |
| `commercial/invisible-ink.mp4` | The finished commercial, full quality (1080 x 1920, 26.5 seconds) |
| `docs/images/` | The screenshots of the page and the silent preview of the commercial shown in `README.md` |
| `tools/` | Scripts for checking and rebuilding |
| `.claude/rules/` | Rules for the words and the look of the page |

Only `site/` is published.

## Requirements

| Tool | Used for |
|---|---|
| [Node.js](https://nodejs.org) | Every script in `tools/` |
| Google Chrome | Screenshots and the share image. [playwright-core](https://playwright.dev) drives the installed browser |
| [FFmpeg](https://ffmpeg.org) | `npm run web-video` and `npm run readme-video` |
| [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | `npm run deploy`. Run through `npx`, so it is not installed in this repo |

```
npm install
```

## Commands

| Command | What it does |
|---|---|
| `npm run shots` | Screenshots of the page at 390 x 844 and 1440 x 900, six scroll positions each, into `out/` |
| `npm run shots:opening` | Frames of the opening tapes and the colour flood, into `out/` |
| `npm run og` | Renders `source/og.html` into `site/og.jpg` |
| `npm run readme-shots` | Takes the five phone screenshots that `README.md` shows, into `docs/images/` |
| `npm run readme-video` | Encodes the silent preview of the commercial that `README.md` shows, into `docs/images/commercial.webp` |
| `npm run web-video` | Re-encodes `site/assets/cm.mp4` (720 x 1280, CRF 27) from `commercial/invisible-ink.mp4` |
| `npm run deploy` | Uploads `site/` to the published page |

`out/` is not committed.

## Checking the page

Open `site/index.html` in a browser. The page loads its fonts from [Google Fonts](https://fonts.google.com), so it needs a network connection to look right.

| URL hash | What it does |
|---|---|
| `#awake` | Skips the opening tapes and shows the coloured page |
| `#still` | Keeps the white page |

The page moves the same way on every device. It does not read `prefers-reduced-motion`.

## Assets made by hand

| File | How it was made |
|---|---|
| `site/assets/walk-invisible.webp`, `walk-seen.webp`, `can.webp` | Keyed out of the violet ground of the stills in `source/stills/` with FFmpeg `colorkey` |
| `site/assets/cm-poster.jpg` | A frame of the commercial, picked by hand |
| `site/assets/sip.webp`, `scene-1.webp` to `scene-4.webp` | Frames and stills from the making of the commercial. Their sources are not in this repo |

## Deploy

The page is published at <https://invisible-ink-30q.pages.dev/> as a [Cloudflare Pages](https://pages.cloudflare.com) project named `invisible-ink`. The `site/` folder is uploaded as it is, so there is nothing to build.

- Run `npx wrangler login` once on a new machine
- Run `npm run deploy` to upload `site/` to production

The project is a direct-upload project, so a push to `main` does not publish anything. `og:url` and `og:image` in `site/index.html` hold the absolute address, because share cards do not resolve a relative path. Change both when the address changes.
