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
- **Sound (optional):** a voiceover file; music, by default the built-in harp waltz at the start and end only (the owner's pick, 31 Dec 2026), or a music file or a generated ambient bed; and paper sounds. Caption starts can be pinned to the voiceover by hand, or all at once from a voice timing file (see "Narration" below). The music dips about 8 dB under the voice, and the finished track is set to about −14 LUFS with peaks under −1 dBFS. With sound, the MP4 carries AAC (or Opus where AAC isn't available). Without it, the render is silent.
- **Paper sounds (optional):** a paper rustle at each page turn and at the end card, and, if wanted, a quiet pencil scratch while each figure's strokes draw on with a light tick as each label writes in (`src/sfx.js`). The owner found the pencil at full level distracting under the voice (31 Dec 2026), so the choices are none, page turns only, or page turns with the pencil 12 dB down. The owner picked page turns only (31 Dec 2026), and the page starts on it. They are made in code from the Short's own timeline, so there is nothing to license, and the same Short always sounds the same. A deep dive gets the rustle at each page turn, including the recall spread and the end card (owner, 1 Jan 2027), but no pencil. Not yet for the puppet scenes.
- **Output:** the MP4, a zip of still frames, and a list of this session's renders.

## The hook test: cover lines and new hooks

The owner's plan (24 Dec 2026): after studying a similar Shorts channel, give each Short more feeling, either through a real person from the card or by tying the fact to the viewer. Five Shorts test it first, to compare with the plain Shorts before any others change: the receipts that burned Parliament, the first meter, the Tube map, wet sand under your foot and the smell of rain (`src/leads.js`).

- **Cover line:** a 3–6 word line fills the first page in large ink from the first frame, its {key phrase} underlined in gold, and fades out by 1.4 s while the cover question writes in at the top as usual (owner's pick, 24 Dec, after a dark-cover version looked odd). The thumbnail is the dark category cover with the line large and the question small.
- **New hook:** its sentences replace the card's own hook as the first captions (from 1.6 s); the rest is the card's own text, word for word. A lead can also leave out a card sentence that the hook already says (`skip`, used by the rain Short).
- Every fact comes from the card's own text and sources, but the words are new framing, so the cover line and each hook sentence are on the check list for the two-reviewer gate.
- Untick "Cover line and new hook" (or `--no-lead` in `tools/render.cjs`) for the plain Short. Other cards don't have one, and their Shorts don't change.

## Narration (Kokoro, free)

The owner's plan (20 Dec 2026): a free voice first, Kokoro-82M through kokoro-onnx, run locally. His pick (31 Dec 2026) is the af_heart voice at speed 0.9, the defaults in `tools/narrate.py`. Kokoro and its voices are under the Apache 2.0 licence, so the audio can be used commercially. The voice reads exactly the Short's own lines: the cover question (without its braces) and then every caption sentence, word for word. A sentence that isn't in the card's own text (a hook-test hook) is marked `framing` by `voice.cjs lines`; per `../VIDEO_PROCESS.md`, nothing new is voiced until both reviewers PASS it.

```sh
node tools/voice.cjs lines petrichor --no-lead > lines.json            # what to read, and any new framing
pip install kokoro-onnx soundfile                                       # once; plus kokoro-v1.0.onnx and voices-v1.0.bin
python3 tools/narrate.py lines.json clips/ --model kokoro-v1.0.onnx --voices voices-v1.0.bin --voice af_heart --speed 0.9
node tools/voice.cjs place petrichor clips/ --no-lead --out out/        # out/petrichor-plain-long-voice.wav and -voice-timing.json
node tools/render.cjs petrichor --no-lead --voice out/petrichor-plain-long-voice.wav --timing out/petrichor-plain-long-voice-timing.json
```

`narrate.py` says the same words the captions show, and only helps how they are said: years the usual way (1964 "nineteen sixty-four", 1901 "nineteen oh one", 2005 "two thousand five", 2015 "twenty fifteen", the 1830s "the eighteen thirties"), "to" in a range like 60–80% or a ratio like 1:20, "one N-th" for 1/N, degrees Fahrenheit and Celsius for °F and °C, and the pronunciations in `tools/pronounce.json` for words the reader gets wrong (petrichor, geosmin, Fresnel, Seurat, Antikythera…, checked against every card's lines). Add a word there when a new card brings one; `--show` prints how each line will be said without making audio.

The puppet Short (shadow-puppetry) has no sentence ids to pin a voice to, so `voice.cjs` refuses it unless you add `--template` to narrate its template Short; pass `--template` to `tools/render.cjs` too, and the timing file records it.

Brand lines (owner, 31 Dec 2026): a Short opens straight on the question, with the "DAILY CURIOSITY" mark already at the top of every page, and the voice ends with the sign-off "That's today's Daily Curiosity." as the last page turns to the address card. A deep dive (`--cut deep`) opens with "This is Daily Curiosity. Today's curiosity is:" before the question. These are spoken only, never captioned, and make no claim; `--no-brand` leaves them out.

A timing is made for one card, cut, hook-test setting and opening: for the 3-second cover opening, pass `--open cover` to both `voice.cjs` steps. `render.cjs` and the page refuse a timing made for a different opening, since every caption would be out of step with the voice.

`place` lays the sentences end to end (0.45 s between sentences, 1.2 s where the page turns, so the turn falls between them, and 2.5 s before a deep dive's recall reveal, time to think), pins each caption to the moment its sentence starts, and checks the clips are this Short's lines. In the page, load the WAV as the voiceover and the JSON under "Voice timing file"; the captions, the gold spoken word and the Short's length then follow the voice. The af_heart voice speaks about 175 words a minute at speed 1.0 and about 160 at 0.9; with the pauses, the rain Short at 0.9 comes to about 145 overall, inside the 140–150 that `../VIDEO_PROCESS.md` asks for.

## The deep dive (16:9)

Pick **Deep dive** under Length. The plan (owner, 24 Dec 2026): every card gets a Short, and a deep dive follows only for a card whose Short does well. The deep dive tells the card's story; the sources (and later the book links and related cards) stay on the card's page, so the video ends by pointing there.

- **Layout:** an open notebook spread. The figure is on the left page (the same drawn scenes as the Shorts, each scaled up to fill the page below its title; while a figure draws in, it glides at that size to keep what's drawn so far centred, and settles centred when finished), and the card's paragraph builds on the right page one sentence at a time: the current sentence in full ink, earlier ones lighter. With a voiceover loaded, the spoken word turns the category colour.
- **Order:** the category, cover question and tease while Figure 1 draws in (5 s, with the richer opening where a card has one); the title and hook; each "The idea" paragraph; each "Look closer" paragraph; "Remember this?" with the recall prompt, a pause and the reveal; then the card's address with the line "The sources and more cards are on the site." The section names are the site's own headings. Every sentence is the card's own text, word for word.
- **Figures:** one per paragraph. A paragraph the Shorts never reach can have a scene drawn for the deep dive only (`E.registerExtra` in `src/drawings.js`; tree rings has two, for its second and third "Look closer" paragraphs). These are never used by a Short, so no Short's default sentences or figures change. A paragraph with no drawing never gets the Shorts' stand-in box that repeats the question or the title, or the decorative category motif (owner, 1 Jan 2027): the figure before it stays on screen with its title, and figure numbers count drawings, so the next drawing takes the next number. The rain card has a deep-dive figure for its last paragraph (which drops release the most aerosols). On the page, a figure can still be set to the category motif, or to keep the figure before it.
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
| `src/music.js` | The built-in music, the harp waltz: an original harp and music-box phrase in 3/4 made in code (no licence needed). Its opening plays until the first sentence and then finishes its phrase while it fades over 4 s; its closing phrase starts just before the last sentence ends and lands on the home chord under the sign-off and address card. It sits 8 LU under the voice. |
| `src/audio.js` | Ambient music, the voice/music mix, and the master: music dipped under the voice, about −14 LUFS, peaks under −1 dBFS. |
| `src/sfx.js` | Paper and pencil sounds, made in code from the Short's timeline. |
| `src/scene.js` | Shared drawing helpers and paper grain. |
| `src/short-full.js`, `src/short.js` | The bespoke shadow-puppetry Short, long and short cuts. |
| `cards/approved-cards.json` | The cards with their Draft Hashes. |
| `build.py` | Rebuilds `index.html` from the files above (`--check` tells you if the committed copy is out of date). |
| `tools/render.cjs` | Renders a Short and its stills without a browser (node canvas and ffmpeg). |
| `tools/voice.cjs` | Narration: the lines to read (`lines`), then the voice track and caption timing from the clips (`place`). |
| `tools/narrate.py` | Reads the lines with Kokoro, one WAV per line, with years and other numbers said the usual way. |
| `tools/pronounce.json` | How the narration says names and terms that Kokoro's reader gets wrong. |
| `tools/safe-area-test.cjs` | Makes the phone test clip for the Shorts player's safe area. |
| `tools/sync-cards.cjs` | Checks the cards against the live text in `SRC/content.js`, and adds a newly approved card. |
| `tools/frame-check.cjs` | Checks every frame of a finished MP4 for dark, blank or still stretches and sudden jumps, plus its specs and loudness. |
| `tests/renderer.test.cjs` | Card hashes, site match, word-for-word captions, voiceover timing, layout, and the rebuild check. |
| `tests/sound.test.cjs` | The harp waltz (the same every time, silent between its opening and ending, 8 LU under the voice), paper sounds and their modes, the master mix's loudness and music dip, and the narration lines and timing. |
| `tests/test_narrate.py` | How years, ranges and listed words are said (`python3 -m unittest`). |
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

`tools/render.cjs` draws the same frames as the page on a node canvas and encodes them with ffmpeg (H.264, 1080×1920 or 1920×1080 for a deep dive, 30 fps). It is silent unless given a voice (`--voice` and `--timing`, which also bring the page-turn sounds; `--sfx-mode quiet` adds the quiet pencil and `--no-sfx` leaves them out) or `--sfx` alone. With a voice it also plays the harp waltz (`--music none` leaves it out); the ambient bed and a music file of your own are mixed only in the page. The node canvas draws every Source Sans 3 weight with one face, so body text there looks a little heavier than in Chrome. It needs ffmpeg on the PATH.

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
- The paper and pencil sounds are generated by `src/sfx.js`, written for this project; no recordings are used.
- Kokoro-82M (the narration voice, run by `tools/narrate.py`) and its voice files are under the Apache License 2.0. kokoro-onnx is MIT licensed. Neither is bundled here.
- mp4-muxer 5.2.2 is MIT licensed, Copyright (c) 2023 Vanilagy. The notice is kept at the top of the inlined copy.
- `tools/frame-check.cjs` is adapted from `short_qa.py` in [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts), MIT licensed, Copyright (c) 2026 Mr omi. The notice is kept at the top of the file.
