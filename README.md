# LOKKHI's Birthday Website

A private, romantic birthday website for **LOKKHI** (turning 27), from **YOUR BIG BABY**.
Plain HTML, CSS and JavaScript. No build step, no backend, no account needed.

## 1. What is inside
An intro with a live countdown, then 10 scenes:
1. **The letter**: pink envelope; open it to read the Bangla/English letter.
2. **What I love about you**: a working claw machine. Move the stick (drag, or arrow keys), press GRAB (or Space). Each prize caught reveals one of 8 reasons. On phones a Game/List toggle switches views.
3. **Our story**: a book (3 pages on phone, 5 spreads on desktop).
4. **Wishes**: a jar of stars and four sticky notes.
5. **Our moments**: photo booth and photo strips (arrows on phone).
6. **Our places**: your own map of Chattogram with photo pins, a dashed route, drag and zoom. On phone, push up (or tap the arrow) to open it.
7. **A date to keep**: a flip calendar with a live "days since" counter.
8. **Our song**: turntable and a YouTube player.
9. **Blow out the candles**: press and HOLD the button (no microphone). On desktop, hold Space.
10. **Finale**: big 27, message, shortcuts to every scene, "Watch again".

Bottom bar: back / next, scene dots (phone) or scene icons (desktop). Keyboard: Left/Right arrows.
Layout is designed for phones (393x852) and desktop (from 900px wide).

## 2. Technologies
HTML5, CSS3, vanilla JavaScript. Google Fonts (Abril Fatface, Baloo 2, Hind Siliguri, Inter, Nanum Pen Script, Reenie Beanie). A small built-in map engine (no map library) using free CARTO/OpenStreetMap tiles. YouTube IFrame API for the song. All 3D-style pictures are drawn in code (SVG/CSS) and can be replaced by your own images.

## 3. Run locally
Open a terminal in this folder and run one of:
```
python3 -m http.server 8000
# or
npx serve .
```
Then open http://localhost:8000. (Opening `index.html` by double-click mostly works, but the map and YouTube need a web server or a real website address.)

## 4. Countdown and unlock
Edit `js/config.js`:
```js
unlockAt: "2027-01-10T00:00:00+06:00",   // Bangladesh time (UTC+6)
lockUntilUnlock: true,
heroDateLabel: "JANUARY 10",
```
Until that moment "Open my gift" stays locked (it shakes and says how long is left). Change the date in `unlockAt` (keep the `+06:00`). Remember to change `heroDateLabel` as well.
The lock is checked on the visitor's device clock.

## 5. Preview mode (skip the lock)
Add `#preview` to the address, for example `http://localhost:8000/#preview`, to open the gift at any time.
`#preview-5` jumps straight to scene 5 (numbers 0 to 9: 0 letter, 1 claw, 2 story, 3 wishes, 4 moments, 5 places, 6 date, 7 song, 8 candles, 9 finale).
Or set `lockUntilUnlock: false` in `js/config.js` (do not publish like that, the countdown would no longer protect the surprise).

## 6. Photos
Put JPG files in `assets/memories/`. The exact file names used are the ones written in `js/config.js` under `photos` and `places` (they can be `.jpg` or `.jpeg`); `assets/memories/README.txt` lists the slots. Any missing photo shows a soft placeholder. File names can be changed in `js/config.js` under `photos` and `places`. Keep photos under about 500 KB each.

## 7. Background music
Put `music.mp3` into `assets/audio/`. If it is missing the music button hides itself. Name and volume: `music` in `js/config.js`.

## 8. The song (YouTube)
In `js/config.js`, under `song`, set `youtubeId` to the part after `watch?v=` of the video link, e.g. `https://www.youtube.com/watch?v=AbCdEfGhIjK` becomes `youtubeId: "AbCdEfGhIjK"`. Until then "Play" shows "The song link is coming soon" and "Open on YouTube" searches for the song.
Limitation: the embedded player only works when the site is on a real web address (http/https), not from a file, and some videos block embedding. The "Open on YouTube" link is always the fallback.

## 9. Real places on the map
In `js/config.js`, edit the `places` list (5 to 10 places work best), in the order you want the route drawn:
```js
{ name: "Place name", lat: 22.3571, lng: 91.8142, note: "A short line", photo: "assets/memories/place-1.jpg" },
```
Get `lat`/`lng`: in Google Maps right-click the spot and click the two numbers at the top of the menu (first = lat, second = lng). The file currently has 6 real places (more are kept commented out). The Shishu Park coordinates are approximate, replace them with exact ones when you have them. The map zooms to fit all places automatically.
Limitation: map tiles are loaded from the internet (OpenStreetMap, free, no API key, attribution shown). Offline, pins and route still appear on a blank map.
If two places are very close, their pins overlap; tap a pin's visible edge, use the arrows, or zoom in.

## 10. Other text
Story pictures: give a chapter in `story.pages` / `story.phonePages` a `photos` list of 1, 2 or 3 image paths (layout is automatic; example in `js/config.js`).

Everything else (letter, 8 reasons, story, wishes, our date, names) is in `js/config.js`. The 8th reason is a placeholder.
Our date: `ourDate: { iso: "2026-06-09", label: "June 9, 2026", place: "Shishu Park" }`.

## 11. Optional 3D images
Put transparent PNG/WEBP files in `assets/3d/` (cake, jar, booth, map, turntable, gifts, balloons, logo) to replace the built-in drawings. See `assets/3d/README.txt`.

## 12. Free hosting (Netlify Drop, simplest)
1. Finish your edits and photos, then zip the website folder (or use the supplied `lokkhi-birthday.zip`).
2. Go to https://app.netlify.com/drop (free account needed), and drag the unzipped folder (or the zip) onto the page.
3. You get a link like `https://something.netlify.app`. Rename it under Site settings, "Change site name".
4. Open the link and test with `#preview` added, then check on your phone.
Alternative: GitHub Pages. Create a GitHub repo, upload the files, then Settings, Pages, deploy from branch `main` (root). The site will be at `https://<user>.github.io/<repo>/`.
Both are free for a site this small. The countdown protects the surprise only softly (a curious person could use `#preview`), so do not share the link before the date if that matters.

## 13. Files
```
index.html        page shell
css/style.css     all styles
js/config.js      ALL editable content
js/*.js           code (art, core, map, scenes, claw, main)
assets/           your photos, music, optional 3D images
```
