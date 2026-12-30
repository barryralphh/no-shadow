# No Shadow

Vertical (1080x1920, 30 fps) blocky Roblox-style animated short, about 2:12, rendered on GitHub Actions.

## Resume here (any new agent or person)
1. `git pull`, then read this file.
2. Check the latest commit, **branches**, Actions runs and releases. Never start a render while one is running.
3. Finish **Doing**, then take the first item in **To do**.
4. Move items between the lists in the same commit as your change, and add a line to the log.

## Setup rules
- Public repo, GitHub Actions, **20 parallel runners** for `render`.
- `preview` runs on any push that touches the film, on any branch. Test shot fixes on a branch first.

## Plan
### Done
- [x] Story, script and timing (`lines.json`), shots (`src/film.js`), voices and sound (`audio.py`)
- [x] `preview` and `render` workflows (20 runners)
- [x] Narrator changed: am_fenrir to am_michael
- [x] Camera fixes for mock, steal, beg, fight, stand, crawl (first pass)
- [x] Reviewed all four preview-3 sheets

### Doing
- [ ] First full `render` of main at a7ba6b0 (Actions run 52798859885); check the release MP4
- [ ] Branch `fix-shots`: warriors turning (~60-63s), shadow steal (~81s), kneeling hard to see (~112s); check its preview, then merge

### To do
- [ ] Watch the full MP4 with sound; log timestamps of problems
- [ ] Warriors charge (~57s) is framed very close; widen if it reads badly in motion
- [ ] Add the owner's sample screenshots to `refs/` and match their look (not in the repo yet)
- [ ] Re-run `render` after merging fixes

### Log
- 2026-12-30: preview-3 reviewed, handoff rules updated, `fix-shots` opened. Latest film commit on main: a7ba6b0.

## Files
`lines.json` script and pauses; `src/film.js` shots; `src/lib.js` character rig; `audio.py` Kokoro voices and music; `render.mjs` frame renderer.
Contact sheets from `preview` are published as pre-releases.

## Story
Everyone in this world is born with a shadow. And your shadow protects you from danger. The stronger you are, the stronger your shadow becomes. But when Rex was born, there was something terribly wrong. He had no shadow. Other children laughed at him, and even the strongest warriors believed he would never survive outside the village. But his mother never treated him differently. Every night, she would sit beside his bed and tell him the same thing. One day, you'll understand why you're different. Years passed, and Rex still had no shadow. Then, one evening, the entire kingdom went dark. A mysterious man named Noon had arrived. He possessed the ability to steal people's shadows, and turn them into his own army. The kingdom's strongest warriors attacked him, but their shadows suddenly turned against them. One by one, the warriors fell. And soon, Noon reached Rex's village. Rex tried to escape with his mother, but Noon noticed something strange. There was no shadow following Rex. Ha ha ha. Worthless. Then he reached out, and stole Rex's mother's shadow. For the first time in his life, Rex saw his mother collapse. Give it back. Please! But Noon simply smiled. Without her shadow, she'll never protect you again. Rex stood up. And suddenly, every stolen shadow in the kingdom stopped moving. Noon looked around, as thousands of shadows began turning towards Rex. Then they all dropped to their knees. Noon tried to command them, but they wouldn't listen. Get up! I command you! His own shadow began crawling away from him. Rex finally understood what his mother had been trying to tell him. He wasn't born without a shadow. He was born without needing one. Because every shadow in the kingdom belonged to him. And now, they had come home.
