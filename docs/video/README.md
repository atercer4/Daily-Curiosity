# Daily Curiosity video production

Files for the YouTube companion channel. They are not part of the website.

- `VIDEO_PROCESS.md`: the locked Style C process (v1.0, 27 Nov 2026), covering the look, formats, sound, the 12 steps and the review gate.
- `render.html`: the Style C renderer template. `window.render(t)` draws the frame for time `t`.
- `render.js`: frame capture with Playwright/Chromium at 30 fps.
- `shorts-renderer/`: a browser page that renders any approved card as a Style C Short (MP4 and stills), with a headless render command and tests. See its README. This is the renderer for Shorts.

`render.html` and `render.js` are kept for the landscape explainer, which is deferred, and because section 5 of `VIDEO_PROCESS.md` still describes them. The Shorts renderer doesn't use them.

The captions in `render.html` are placeholder copy from the style test. They have not been fact-checked, so never publish them.

## Running the renderer

Work in a scratch folder outside the repo, because `render.html` loads fonts from a local `node_modules`:

```sh
cp docs/video/render.html docs/video/render.js /path/to/scratch/
cd /path/to/scratch
npm i playwright @fontsource/playfair-display @fontsource/source-sans-3
npx playwright install chromium
node render.js C snap      # still frames
node render.js C           # every frame, written to frames_C/
ffmpeg -framerate 30 -i frames_C/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart out.mp4
```

The fonts are the same OFL files the site self-hosts. Nothing loads from a CDN. The template uses Playfair Display 700, which `SRC/fonts` does not include, so it uses the @fontsource packages.
