> History note from when the site was built. It can be out of date: `README.md` and `js/config.js` are current.

# Decisions (final, from the user)

1. Countdown and unlock: January 10, 2027, 12:00 AM Bangladesh time (UTC+6). (Earlier plan was Nov 10, 2026: superseded.)
2. "Our date" keeps the screenshot content for now (June 9, 2026, Shishu Park). The user will change it later.
3. 3D illustrations are recreated in CSS/SVG. Real photos and assets are placeholders until supplied.
4. Text, names, fonts and visual style come from the user's screenshots.
5. Names: LOKKHI and YOUR BIG BABY. Age 27.
6. Song title is "Him & I" (user wrote "Him and I"). The user will provide the YouTube link later.
7. "Our places": dynamic Chattogram map, 5-10 locations the user adds later in `js/config.js`.
8. Claw machine: fully working, joystick + GRAB, 8 reasons as prizes.
9. Candles: HOLD button only. No microphone.
10. Background music: the user adds `assets/audio/music.mp3` later.
11. Deliverables: full source, ZIP, live preview.
12. Desktop and mobile layouts must match the supplied reference screenshots.
13. Stack: plain HTML/CSS/vanilla JS, free static hosting (Netlify or GitHub Pages).

## Implementation choices made by Claude (change on request)
- The gift button stays locked until the unlock time. `#preview` in the address (or `lockUntilUnlock:false`) opens it.
- Map engine is custom (no Leaflet) with OpenStreetMap tiles (CARTO now needs a key); swap the tile URL in config.
- Missing photos fall back to a soft "ADD PHOTO" placeholder, so nothing breaks.
- The 3D art can be replaced by dropping `assets/3d/<name>.png`.
- Story text is split into 5 desktop spreads and 3 phone pages from the same wording.
- The letter keeps the screenshot wording, including "তোমার তাকে".
- Single committed light theme (cream, rose, lavender); no dark mode.

## M5 decisions (2026-11-22)
- Place card: Option A. One short memory line per place in `note`, about 60 characters max, memory and description merged naturally. No separate description field, no new UI.
- M5_PLAN.md approved. M5 waits for the user's first asset batch; implement only the matching stage, test, update docs, commit, then stop.
