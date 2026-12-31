# Shorts renderer

A single-page tool that turns an approved Daily Curiosity card into a Style C Short (9:16, 1080×1920, 30 fps, H.264 MP4), or into the card's deep dive, the longer 16:9 companion video (1920×1080). It runs entirely in the browser and makes no network calls. Like the rest of `docs/video/`, it is not part of the website.

Open `index.html` in a desktop Chrome or Edge (it needs WebCodecs). Pick a card, choose the cut, and press Render.

## What it does

- **Cards:** 44 of the cards that are live on the site, each checked against its register Draft Hash before it renders. A card approved later can be pasted in as JSON with its hash, and it loads only if the hash matches.
- **Cuts:** long (60–75 s) and short (30–45 s). Captions are the card's own sentences, word for word. Framing words that the card doesn't contain are flagged for the two-reviewer check in `../VIDEO_PROCESS.md`.
- **Opening:** the first figure is on screen from 0:00, with the cover question writing in as its title. The cover is still made, as the thumbnail still (the first file in the stills zip). "Open on the cover for 3 seconds" brings back the old opening.
- **Richer look (on by default):** soft paper texture, faint fibres, a slow drifting light and a light vignette on every frame, under the captions. A card with a detailed opening (`src/opening.js`, now only tree rings) draws a richer version of its first figure from the first frame, with an ink wash, then shrinks it into the plain figure at about 3 s; its first figure starts that much later, and captions, timing and length don't change. Cards without one keep the usual opening, and the cover opening never uses it. Untick "Richer look" (or `--plain` in `tools/render.cjs`) for the plain look. The bespoke shadow-puppetry scenes don't use it.
- **Captions:** a few words at a time (the default) or whole sentences, in a box from 62% of the height, kept clear of the Shorts buttons on the right. With a voiceover loaded, the word being spoken turns gold.
- **Figures:** each card's coded visual, or a hand-drawn scene (`src/drawings.js`) for cards without one. A gold retrace keeps something moving at least every 4 seconds.
- **Sound (optional):** a voiceover file, a music file or a generated ambient bed. Caption starts can be pinned to the voiceover. With sound, the MP4 carries AAC (or Opus where AAC isn't available). Without it, the render is silent.
- **Output:** the MP4, a zip of still frames, and a list of this session's renders.

## The hook test: cover lines and new hooks

The owner's plan (24 Dec 2026): after studying a similar Shorts channel, give each Short more feeling, either through a real person from the card or by tying the fact to the viewer. Five Shorts test it first, to compare with the plain Shorts before any others change: the receipts that burned Parliament, the first meter, the Tube map, wet sand under your foot and the smell of rain (`src/leads.js`).

- **Cover line:** a 3–6 word line fills the first page in large ink from the first frame, its {key phrase} underlined in gold, and fades out by 1.4 s while the cover question writes in at the top as usual (owner's pick, 24 Dec, after a dark-cover version looked odd). The thumbnail is the dark category cover with the line large and the question small.
- **New hook:** its sentences replace the card's own hook as the first captions (from 1.6 s); the rest is the card's own text, word for word. A lead can also leave out a card sentence that the hook already says (`skip`, used by the rain Short).
- Every fact comes from the card's own text and sources, but the words are new framing, so the cover line and each hook sentence are on the check list for the two-reviewer gate.
- Untick "Cover line and new hook" (or `--no-lead` in `tools/render.cjs`) for the plain Short. Other cards don't have one, and their Shorts don't change.

## The deep dive (16:9)

Pick **Deep dive** under Length. The plan (owner, 24 Dec 2026): every card gets a Short, and a deep dive follows only for a card whose Short does well. The deep dive tells the card's story; the sources (and later the book links and related cards) stay on the card's page, so the video ends by pointing there.

- **Layout:** an open notebook spread. The figure is on the left page (the same drawn scenes as the Shorts, each scaled up to fill the page below its title; while a figure draws in, it glides at that size to keep what's drawn so far centred, and settles centred when finished), and the card's paragraph builds on the right page one sentence at a time: the current sentence in full ink, earlier ones lighter. With a voiceover loaded, the spoken word turns the category colour.
- **Order:** the category, cover question and tease while Figure 1 draws in (5 s, with the richer opening where a card has one); the title and hook; each "The idea" paragraph; each "Look closer" paragraph; "Remember this?" with the recall prompt, a pause and the reveal; then the card's address with the line "The sources and more cards are on the site." The section names are the site's own headings. Every sentence is the card's own text, word for word.
- **Figures:** one per paragraph. A paragraph the Shorts never reach can have a scene drawn for the deep dive only (`E.registerExtra` in `src/drawings.js`; tree rings has two, for its second and third "Look closer" paragraphs). These are never used by a Short, so no Short's default sentences or figures change.
- **Length:** reading speed (about 156 words a minute), so a card of about 330 words runs about 2.5 minutes. A voiceover can pin each sentence's start, the recall prompt and the reveal included, under "Time the captions to a voiceover".
- **Captions file:** "Save the captions (.srt)" writes the question and every sentence, timed like the video, for the YouTube upload.
- **Thumbnail:** the first still is the site's cover in 16:9: the category, the question with its key phrase underlined, and the tease.
- Headless: `node tools/render.cjs tree-ring-calendar --cut deep --stills` writes `tree-ring-calendar-deep-dive-<N>s.mp4`, its `.srt` and the stills.

## Files

| File | What it is |
|---|---|
| `index.html` | The built page, ready to open. Fonts and the MP4 muxer are inlined. |
| `page.tpl.html` | The page template that `build.py` fills in. |
| `src/engine.js` | Builds the timeline (cover, pages, captions, end card) from a card. |
| `src/drawings.js` | Hand-drawn figure scenes for cards without a coded visual. |
| `src/opening.js` | The richer look: paper texture and light for every card, and detailed openings for the cards that have one. |
| `src/leads.js` | Cover lines and new hooks for the five Shorts in the hook test. |
| `src/long.js` | The deep dive: the 16:9 notebook spread, its timeline (sentences, recall, end card), thumbnail and captions file. |
| `src/audio.js` | Ambient music and the voice/music mix. |
| `src/scene.js` | Shared drawing helpers and paper grain. |
| `src/short-full.js`, `src/short.js` | The bespoke shadow-puppetry Short, long and short cuts. |
| `cards/approved-cards.json` | The cards with their Draft Hashes. |
| `build.py` | Rebuilds `index.html` from the files above (`--check` tells you if the committed copy is out of date). |
| `tools/render.cjs` | Renders a Short and its stills without a browser (node canvas and ffmpeg). |
| `tools/safe-area-test.cjs` | Makes the phone test clip for the Shorts player's safe area. |
| `tools/sync-cards.cjs` | Checks the cards against the live text in `SRC/content.js`, and adds a newly approved card. |
| `tools/frame-check.cjs` | Checks every frame of a finished MP4 for dark, blank or still stretches and sudden jumps, plus its specs and loudness. |
| `tests/renderer.test.cjs` | Card hashes, site match, word-for-word captions, voiceover timing, layout, and the rebuild check. |
| `tests/frame-check.test.cjs` | The frame check on made-up frames (needs nothing installed). |

## Rebuilding and checking

The packages live in `tools/` (ignored by git). Install them once:

```sh
cd docs/video/shorts-renderer/tools && npm ci && cd ..
python3 build.py            # rebuild index.html after changing src/, cards/ or page.tpl.html
python3 build.py --check    # exits 1 if index.html is out of date
node --test tests/renderer.test.cjs
```

The card, caption and voiceover checks run without the packages; the layout and rebuild checks are skipped without them.

## Rendering without a browser

`tools/render.cjs` draws the same frames as the page on a node canvas and encodes them with ffmpeg (H.264, 1080×1920 or 1920×1080 for a deep dive, 30 fps, silent; sound is mixed only in the page). The node canvas draws every Source Sans 3 weight with one face, so body text there looks a little heavier than in Chrome. It needs ffmpeg on the PATH.

```sh
node tools/render.cjs heat-pump                       # the long cut, written to out/
node tools/render.cjs heat-pump --cut short --stills  # the short cut, plus the thumbnail and stills as PNGs
node tools/render.cjs heat-pump --captions sentences --open cover --no-video --stills
node tools/render.cjs tree-ring-calendar --cut short --plain   # without the richer look
node tools/render.cjs petrichor --no-lead                      # the plain Short, without the hook test's cover line and new hook
node tools/render.cjs shadow-puppetry --template      # the template Short instead of the puppet scenes
node tools/render.cjs tree-ring-calendar --cut deep --stills   # the card's 16:9 deep dive, its captions file and stills
```

## Checking a finished video

`tools/frame-check.cjs` looks at every frame of a rendered MP4, from either renderer, and needs only ffmpeg and ffprobe. Run it on each Short before it goes up.

```sh
node tools/frame-check.cjs out/heat-pump-short-70s.mp4                 # one video; exit code 1 if it finds a problem
node tools/frame-check.cjs out/*.mp4 --out out/checks --sheets         # several, with a report and 2-second contact sheets each
```

- **Problems:** wrong specs (not H.264, yuv420p, 30 fps, 1080×1920 or 1920×1080), an almost black frame, half a second or more of a flat frame, a Short where nothing moves for 4 seconds or more (the drifting light doesn't count), and a true peak above −1 dBTP.
- **Worth a look:** a single frame that changes much more than the frames around it outside the caption box, loudness away from −14 LUFS, a Short outside 30–75 s, and long holds in a deep dive (its recall pause and end card hold on purpose). `--planned 200-204` leaves out an intended cut.
- Caption swaps and page turns are normal and are not reported.

## A detailed opening for another card

Add an entry to `HEROES` in `src/opening.js`, keyed by the card id: `{ page, end, lastStep, figStart, flag, draw(ctx, t, C, FS, stepEnds) }`, where `page` is the drawn scene it hands over to (usually `core0`), `stepEnds` gives when each step of that scene finishes (keep each part of the opening until the step that replaces it is drawn; `lastStep` is the last such step) and `flag` says what the drawing shows, for the review check list. The engine uses it only when the Short's first page is that drawn scene, so a changed first figure or a cut that starts later keeps the usual opening. `draw` works in the same 540×960 design space as `src/drawings.js` (before the figure layer's 0.86 scale) and should end exactly where the card's first figure begins, so the hand-over is seamless. Keep it between the question and the captions (the tests check y 150–586), draw something on the first frame, and add no words. The texture and the helpers (`washBloom`, `wobbly`, `inkOn`) are shared. Each drawing is roughly 100 lines and is hand work per card; it shows only what the card's approved text and first figure already show.

## A newly approved card

`node tools/sync-cards.cjs` reports any card whose site text no longer matches. To add a card that is live on the site, give its register Draft Hash: `node tools/sync-cards.cjs --add card-id=HASH`. It is added only if the site text hashes to that value. Then rebuild `index.html`.

## Licences

- Playfair Display and Source Sans 3 are under the SIL Open Font License 1.1. The licence texts are in `SRC/fonts/`.
- mp4-muxer 5.2.2 is MIT licensed, Copyright (c) 2023 Vanilagy. The notice is kept at the top of the inlined copy.
- `tools/frame-check.cjs` is adapted from `short_qa.py` in [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts), MIT licensed, Copyright (c) 2026 Mr omi. The notice is kept at the top of the file.
