# Claude Persian RTL

Chrome extension that runs on **claude.ai** and sets `direction: rtl` (plus
right alignment) on any `.standard-markdown` block whose text is **more than
50% Persian** (Arabic-script) letters. Latin-dominant blocks are left as-is.

It re-checks on every DOM change, so streaming responses flip to RTL as they
finish, and blocks that turn out Latin-dominant get reset.

## Install (unpacked)

1. Open `chrome://extensions`
2. Toggle **Developer mode** on (top-right)
3. Click **Load unpacked**
4. Select this folder (`cluadertl`)
5. Reload any open claude.ai tab

## Files

- `manifest.json` — MV3 config, content script scoped to `claude.ai`
- `content.js` — Persian-ratio detection + RTL application

## Tuning

- Change the threshold in `content.js` → `isPersianDominant` (`> 0.5`).
- To apply per-paragraph instead of per-block, run `apply` on each child of
  `.standard-markdown` rather than the block itself.
