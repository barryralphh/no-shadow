# No Shadow

Vertical (1080x1920, 30 fps) blocky Roblox-style animated short, about 2:12, rendered on GitHub Actions.

## Resume here (any new agent or person)
1. Read this file.
2. Check the latest commit and the latest Actions runs and releases, so nobody repeats or overwrites work.
3. Take the first item under **Doing**, then **To do**.
4. Update these lists in the same commit as your change.

## Plan
### Done
- [x] Script and timing (`lines.json`), shots (`src/film.js`), voices and sound (`audio.py`)
- [x] `preview` and `render` workflows (render uses 20 parallel runners)
- [x] preview-1 rendered and reviewed
- [x] Fixed camera angles for the blank/clipped/blocked shots (mock, steal, beg, fight, stand, crawl)
- [x] Narrator changed: am_fenrir to am_michael

### Doing
- [ ] Check the new preview sheets against the fixed shots (about 0:52-1:00 and 1:08-1:55)

### To do
- [ ] Run **render** (Actions > render > Run workflow) for the final MP4
- [ ] Watch the full MP4 with sound; note timestamps of problems and fix
- [ ] Compare with the reference screenshots (not yet in this repo; add them to `refs/`)

## Files
`lines.json` script and pauses; `src/film.js` shots; `src/lib.js` character rig; `audio.py` Kokoro voices and music; `render.mjs` frame renderer.
Push runs **preview** (contact sheets published as a pre-release).

## Story
Everyone in this world is born with a shadow. And your shadow protects you from danger. The stronger you are, the stronger your shadow becomes. But when Rex was born, there was something terribly wrong. He had no shadow. Other children laughed at him, and even the strongest warriors believed he would never survive outside the village. But his mother never treated him differently. Every night, she would sit beside his bed and tell him the same thing. One day, you'll understand why you're different. Years passed, and Rex still had no shadow. Then, one evening, the entire kingdom went dark. A mysterious man named Noon had arrived. He possessed the ability to steal people's shadows, and turn them into his own army. The kingdom's strongest warriors attacked him, but their shadows suddenly turned against them. One by one, the warriors fell. And soon, Noon reached Rex's village. Rex tried to escape with his mother, but Noon noticed something strange. There was no shadow following Rex. Ha ha ha. Worthless. Then he reached out, and stole Rex's mother's shadow. For the first time in his life, Rex saw his mother collapse. Give it back. Please! But Noon simply smiled. Without her shadow, she'll never protect you again. Rex stood up. And suddenly, every stolen shadow in the kingdom stopped moving. Noon looked around, as thousands of shadows began turning towards Rex. Then they all dropped to their knees. Noon tried to command them, but they wouldn't listen. Get up! I command you! His own shadow began crawling away from him. Rex finally understood what his mother had been trying to tell him. He wasn't born without a shadow. He was born without needing one. Because every shadow in the kingdom belonged to him. And now, they had come home.
