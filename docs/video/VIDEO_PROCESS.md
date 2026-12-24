# Daily Curiosity — Video production process v1.0 (locked 27 Nov 2026)

Decided by Aaron (owner), 27 Nov 2026: **Style C, "bold + ink draw-on"**, picked from a three-way style test (A = current site style, B = bolder, C = bolder + draw-on). This doc is the repeatable process for every video on the YouTube companion channel. Master copy: Claude project doc "claude/daily-curiosity-video-process.md" (also in Drive, 01_Project_Bible). Renderer template: `render.html` and `render.js` in this folder.

## 0. Owner quick start (what to say each time)

**Start a video:** open a new chat in the Claude project and paste:

*New Daily Curiosity video: [card-id] (or "suggest 3 topics"). Follow claude/daily-curiosity-video-process.md. Formats: Short + explainer. Attached: the renderer files (render.html, render.js).*

Then there are only four owner touchpoints:

1. **Look check (step 4).** Claude sends a silent animatic and stills. Reply "look approved", or say what to change.
2. **Fact-check gate (step 5).** Claude prepares the script and storyboard for review. Make sure ChatGPT's review runs, or trigger it live. Wait for both PASS verdicts.
3. **Voice (step 6).** Claude sends the locked script with beat marks. Generate the narration in Suno on a paid plan, keeping the same voice and music as before. Attach the audio files and say: *"Here's the Suno voice + music for [card-id]. Plan: [plan]. Retime and finish."*
4. **Final check and upload (steps 10–11).** Watch both MP4s on your phone, then upload using the title, description, sources and thumbnail Claude provides. Tick YouTube's AI-disclosure box if it applies.

Tip: keep a "DC Video" folder with render.html, render.js, the Suno voice and music settings, and the sting, so every chat starts from the same files.

## 1. Look: Style C (locked)

Built on Design System 1.0 (Direction F). The site's rules all apply: original line art only and no AI images, category covers, Playfair Display + Source Sans 3, ivory/ink palette.

Video-specific rules, sized for a 540×960 design canvas rendered at 2× (1080×1920):

- **Line weight:** main strokes 4px, detail strokes about 3px, grain and hatching about 1.4px. That's roughly 2.5× the site's weight, so it reads on a phone.
- **Labels:** small caps in Source Sans 600, 14px, tracked 0.12em, in the category accent; then a Playfair italic line at 24px. Keep labels at least 24px from the frame edge.
- **Captions:** always on (most Shorts are watched muted). Source Sans 600, 27px, ivory on an ink box (#1F1E1A at 90%), centred, 120px above the bottom. One sentence at a time, matching the locked script word for word.
- **Signature motion, used in every episode:** lines draw themselves on, stroke by stroke; cuts and marks are "carved", growing from the edge; labels write in from left to right; the cover question appears word by word with a slight rise, then a gold underline draws; scenes change with a page-turn (the old page slides off with a soft shadow). No fades for drawings; fades only for captions.
- **Texture:** faint paper grain at about 22% opacity, multiplied over everything.
- **Cover:** a dark category cover with the question in Playfair italic (about 44px), a gold kicker, and the "Daily Curiosity" wordmark. This frame is also the thumbnail.
- **Page frame:** a masthead with "DAILY CURIOSITY" and "FIELD NOTES · [CATEGORY]" over a hairline rule, plus "Fig. n — [title]" in Playfair italic.

## 2. Formats

- **Short:** 9:16, 1080×1920, 30 fps, 60–75 s, about 150–180 words.
- **Explainer:** 16:9, 1920×1080, 30 fps, about 2–3 min, about 280–420 words. Same drawings, relaid out for landscape.
- **Hook test (24 Dec 2026, owner):** five Shorts open on a short cover line (3–6 words, also the thumbnail) and a new hook built around a real person from the card or the viewer, in place of the card's hook. They are compared with the plain Shorts before any other Short changes. Cover lines and hooks are NEW framing words for the two-reviewer gate (`shorts-renderer/src/leads.js`).
- **Deep dive (24 Dec 2026, owner):** the Explainer above, now built by the Shorts renderer's "Deep dive" option (`shorts-renderer/src/long.js`). Every card gets a Short; a deep dive follows only for a card whose Short does well. The deep dive tells the card's story (question, tease, hook, The idea, Look closer, Remember this?) and ends on the card's address with a line pointing to the site; the sources stay on the card's page. The first test is tree rings.

## 3. Sound (owner uses Suno, 27 Nov)

- **Tool: Suno.** The owner used Suno for the pilot's voice and music and liked the result (27 Nov). Conditions: generate on a paid Suno plan, because free-plan output is not licensed for commercial or monetized use; keep a record of each generation (date, plan, prompt, track link) in the episode archive; re-check Suno's terms before monetizing, because they changed in 2026 after the Warner Music deal; don't register Suno tracks in Content ID or assume they're protected, because purely AI-generated audio likely isn't copyrightable and similar tracks may exist; if YouTube's Content ID flags a track, dispute it with the generation record.
- **Narrator:** keep the same voice, pace and sign-off every episode. Pace about 140–150 wpm (Shorts a little faster), with short pauses where a drawing completes. The narration must match the locked script word for word; check each take against it.
- **Music style:** quiet, warm and acoustic (soft piano, pizzicato or music box), instrumental only under narration. Reuse the same track or motif family every episode for brand consistency. Fallback if Suno's terms become a problem: YouTube Audio Library, Epidemic Sound or Artlist.
- **Sting:** a recurring 2–3 s motif on the cover question and the sign-off.
- **Sound effects:** pen scratch while lines draw, page turn on scene changes. Generated in code, so there's no licensing.
- **Mix:** music ducked under the voice, final loudness about −14 LUFS integrated, no clipping.
- **Disclosure:** check YouTube's current altered/synthetic-content wording at upload, since the voice is AI-generated.

## 4. Step by step

1. **Pick the topic.** Only from cards that are live and dual-approved in the register. Videos never introduce a topic that the site hasn't already approved.
2. **Write the script.** Take it from the approved card text, as close to verbatim as possible. Mark every new or condensed sentence (sign-off, Short condensations, transitions) as NEW, because each one needs review. Split the script into numbered beats.
3. **Storyboard.** One row per beat: narration, caption text, drawing, every label, and motion (draw-on / carve / write-in / page-turn). Add "Not to scale" where it applies.
4. **Silent animatic.** Render the storyboard in Style C at rough timing, plus 4–6 still frames. The owner checks the look.
5. **Two-reviewer gate.** This is the same evidence standard as cards, run by an independent Claude reviewer and by ChatGPT. Both reviewers check the exact script and storyboard (with the stills), with a claim-table row for every narrated sentence, every caption, every label, and what each drawing shows. Nothing new gets voiced until both PASS on the same hash.
6. **Voice.** The owner generates the narration in Suno from the locked script and delivers the audio file.
7. **Retime.** Claude aligns the beats to the audio, keeping draw-ons finishing in the pauses, and syncs the captions to the spoken words. Claude also checks the spoken words against the locked script; the captions must still match it exactly.
8. **Music and sound effects.** Add the Suno track and sting and the pen/page sounds; duck the music, and master to −14 LUFS.
9. **Render both formats** with the frame-by-frame renderer (section 5).
10. **QA before handing over:** watch on a phone; no text clipped at the edges; captions match the script word for word; audio levels and no clipping; the sources end card matches the card's sources; correct category colour.
11. **Publish package.** Title, description with full sources, thumbnail (the cover frame), and the disclosure decision. The owner uploads. Accounts and social need the owner's addendum to STANDING_DIRECTION §7 before any agent works on the channel.
12. **Archive.** Save the script, storyboard, scene files, audio, Suno generation records and final MP4s to Drive or the repo, so episodes can be rebuilt.

## 5. Renderer (technical)

- One HTML page draws every scene as SVG + HTML for a time value t (window.render(t)). Fonts are self-hosted (from the @fontsource packages). Nothing is loaded from a CDN.
- render.js (Playwright/Chromium) steps t at 30 fps and screenshots each frame: 540×960 CSS at deviceScaleFactor 2 for Shorts, 960×540 at 2 for landscape. ffmpeg encodes H.264 (yuv420p, CRF 18, faststart) and joins scenes with concat.
- Motion helpers: P(t,a,b) for progress and cubic ease-in-out; draw-on via pathLength=1 + dash offset; carving via scale from the edge; write-in via clip-path: inset().
- The saved style-test page is the starting template; its captions are placeholder copy that hasn't been fact-checked.

## 6. Shorts safe area (YouTube player overlay)

On a phone, the Shorts player covers the bottom of the frame with the title, channel and description, and the right edge with the like, comment, share and remix buttons. Text there can't be read.

**What the Shorts renderer does now (5 Dec 2026, pending this test):**

- Captions sit in a box from 61.7% to at most 72.2% of the height (y 592–693 of 960), one or two lines, and end 16% short of the right edge (x 52–452 of 540).
- Figures and labels stay between 15.6% and 61% of the height (y 150–586), inside x 28–512.
- The end card puts the card's address at the top (about 18–33% of the height), with the sources below it.

These differ from section 1, which was written for a caption 120px above the bottom. They come from the renderer improvement brief (4 Dec 2026), not from a measurement yet.

**Measured safe area:** not measured yet. Record it here from the owner's phone test below, or from a published source with its link and date. Don't fill it in from guesses.

| Device and app version | Date | Lowest uncovered band (from the top) | Rightmost uncovered column | Measured by |
|---|---|---|---|---|
| | | | | |

**How to run the phone test (owner):**

1. Make the clip: `node shorts-renderer/tools/safe-area-test.cjs` (or use the copy from the renderer task). It is 20 seconds of numbered bands every 5% of the height, numbered columns every 5% of the width on the right, and the renderer's real caption box, figure area and end-card address drawn in place.
2. Upload it to the channel as **Unlisted**, with a plain title like "safe area test".
3. On the phone, open its link in the YouTube app so it plays in the Shorts player. Wait until the title and buttons show, then take a screenshot.
4. Note the lowest band number you can still read in full above the title and description, and the rightmost column number left of the buttons. Check that the caption box and end-card address are clear.
5. Send the screenshot. The numbers go in the table above, and the renderer's caption band moves if they need to. Then delete the test video or leave it unlisted.

## Open

- Confirm which Suno plan generated the pilot audio (it must be a paid plan for monetized use).
- Sting: a short Suno motif for the cover and sign-off, reused every episode.
- Confirm the Suno voice can be kept identical across episodes.
- STANDING_DIRECTION §7 channel addendum.
- Upgrade the 15 Nov exchequer-tallies pilot (owner has the files) to Style C, then put it through the gate.