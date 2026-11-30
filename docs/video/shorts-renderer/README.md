# Shorts renderer

A single-page tool that turns an approved Daily Curiosity card into a Style C Short (9:16, 1080×1920, 30 fps, H.264 MP4). It runs entirely in the browser and makes no network calls. Like the rest of `docs/video/`, it is not part of the website.

Open `index.html` in a desktop Chrome or Edge (it needs WebCodecs). Pick a card, choose the cut, and press Render.

## What it does

- **Cards:** the 25 cards that are live on the site, each checked against its register Draft Hash before it renders. A card approved later can be pasted in as JSON with its hash, and it loads only if the hash matches.
- **Cuts:** long (60–75 s) and short (30–45 s). Captions are the card's own sentences, word for word. Framing words that the card doesn't contain are flagged for the two-reviewer check in `../VIDEO_PROCESS.md`.
- **Figures:** each card's coded visual, or a hand-drawn scene (`src/drawings.js`) for cards without one.
- **Sound (optional):** a voiceover file, a music file or a generated ambient bed. Caption starts can be pinned to the voiceover. With sound, the MP4 carries AAC (or Opus where AAC isn't available). Without it, the render is silent.
- **Output:** the MP4, a zip of still frames, and a list of this session's renders.

## Files

| File | What it is |
|---|---|
| `index.html` | The built page, ready to open. Fonts and the MP4 muxer are inlined. |
| `page.tpl.html` | The page template that `build.py` fills in. |
| `src/engine.js` | Builds the timeline (cover, pages, captions, end card) from a card. |
| `src/drawings.js` | Hand-drawn figure scenes for cards without a coded visual. |
| `src/audio.js` | Ambient music and the voice/music mix. |
| `src/scene.js` | Shared drawing helpers and paper grain. |
| `src/short-full.js`, `src/short.js` | The bespoke shadow-puppetry Short, long and short cuts. |
| `cards/approved-cards.json` | The cards with their Draft Hashes. |
| `build.py` | Rebuilds `index.html` from the files above. |

## Rebuilding

Work in a scratch folder outside the repo for the packages:

```sh
cd /path/to/scratch
npm i @fontsource/playfair-display@5.3.0 @fontsource/source-sans-3@5.3.1 mp4-muxer@5.2.2
python3 /path/to/repo/docs/video/shorts-renderer/build.py node_modules
```

## Licences

- Playfair Display and Source Sans 3 are under the SIL Open Font License 1.1. The licence texts are in `SRC/fonts/`.
- mp4-muxer 5.2.2 is MIT licensed, Copyright (c) 2023 Vanilagy. The notice is kept at the top of the inlined copy.
