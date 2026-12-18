# Dheera's Upanayanam 2026

A cinematic photo gallery of Dheera's Upanayanam: 2,365 photos in two chapters, The Ceremony (913) and Candid (1,452).

Live on GitHub Pages: https://dangerousd-itsme.github.io/dheeras-upanayanam-2026/

Features: Ken Burns hero reel with letterbox reveal and film grain, chapter tabs, infinite grid with size toggle and shuffle, fullscreen lightbox with swipe and keyboard, and "Play the film" slideshow mode.

Photos stay in Google Drive (shared as "Anyone with the link") and load directly from Google's image servers at web sizes.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Built site served by GitHub Pages |
| `src/index.html` | Site source |
| `src/template.js` | Cloudflare Worker source (optional) |
| `data/photos.json` | Photo list from Drive: file id, filename, folder |
| `build.py` | Builds `index.html` and `cloudflare/worker.js` |
| `cloudflare/` | Worker version with edge caching, deploy with `npx wrangler deploy` from that folder |

Edit `src/` or `data/`, then run `python3 build.py` and commit.

Made by Dheera Jayachitra, Founder and CEO of studiosdpe.com and studio4.one
