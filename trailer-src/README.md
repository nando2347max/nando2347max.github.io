# Highway Skaters trailer: working files

Everything needed to change and rebuild the trailer that opens the game
(`apps/assets/highway-skaters-trailer.mp4`). The shots are filmed from the real game
(`apps/skate.html`) in a headless browser, so any change to the game also shows up in the trailer
the next time you build it.

## What you need
- Python 3 with `pillow`, `numpy`, `soundfile`
- Node.js with `playwright` (`npm i playwright && npx playwright install chromium`)
- `ffmpeg`

## Build
```
./build.sh              # everything (about 20–30 min)
./build.sh A06 C10      # only re-film those shots, then rebuild the video
```
The finished video is copied straight into `apps/assets/`. Commit and push to put it online.

## Where to change things
| What | File |
|---|---|
| Which shots, in what order, and where the cuts fall on the music | `cut2.json` (`IDS` = shot order, `C` = cut times in song seconds, `need` = frames per shot) |
| What each shot films: place in the level (`at`), character, camera position (`cam.o`), camera target (`cam.l`), lens (`fov`), slow motion, tricks | `h/shots.js` |
| Name labels (LOUIE, BONES …) and the MAX / ZOË stills | `compose2.py` (`TAGS`, `NAMES`) |
| Yellow title card words and timing, the logo | `card2.py` (`W1`, `T_HW`, `T_SK`, `T_LOGO`) |
| End card (PLAY NOW / NANDODEGROOT.COM) | `endcard2.py` |
| Rolling-skate sound level | `build.sh` (`volume=0.4`) |
| Music | `oepie.mp3`, starts at 9 s |
| The 3D board under the logo | `board3d_logo.png` (re-render with `node h/brender.js`) |
| The sign artwork | `sign_src.png` (also used in the game menu as `apps/assets/highway-skaters-sign.webp`) |

Shot names: A01–A12 = opening race, B01/B02 = MAX / ZOË stills, C02–C06 = tube, tunnel of fire,
chicken, haunted hotel, C07–C10 = Bones, Frankenstein, Roffa Rider, Jester Girl, C11–C16 = the
finale and the rainbow road.

Note: this folder is part of your website repo, so it is public like the rest of the site.
