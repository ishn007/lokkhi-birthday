> History note from when the site was built. It can be out of date: `README.md` and `js/config.js` are current.

# Next steps

M1-M5 DONE (M5.1 places, M5.2 intro/letter photos, M5.3 story, M5.4 letter/reasons/date check, M5.5 YouTube + music, M5.6 final audit + ZIP). Improvement phase: Task 1 (mobile story pictures) DONE; Task 2 (1-3 pictures per story chapter, incl. phone pager fix) DONE and approved; Task 3 (5 story chapters on phone) DONE; Task 4 (places map tiles, no API key needed) DONE and approved; Task 5 (hidden Bali Arcade pin) DONE; waiting for approval before the next task. A new ZIP has NOT been built since M5.6. Possible follow-ups (need approval): fix the hidden Bali Arcade pin at the first map view; place photos (place-N); final Our date + Shishu Park note; Bangla letter review; 8th reason; hosting and the online checks in HOSTING_CHECKLIST.md.

Smallest practical milestones. Each ends with a stop for the user. No new features: only verify, fix, package.

## M1: Play-test what exists: DONE, no code changes were needed
One Playwright script drives the existing build and reports pass/fail:
1. Letter: click seal opens, chevron/X close, text scrolls.
2. Claw: move with keys, GRAB, catch all 8 prizes, list shows 8 reasons, completion state.
3. Story: all pages turn (mobile 3, desktop 5).
4. Candles: hold Space, all five flames go out, "wish is on its way" appears, relight works.
5. Moments strip paging (mobile), map select/zoom/drag, song placeholder toast, finale "Watch again".
Output: a short pass/fail list. Fix only crashes or dead controls.

## M2: Desktop layout fixes: DONE (all five fixed; pin overlap with sample data noted)
- Claw scene: left reasons panel must fit the screen and clear the dock.
- Moments: strips and title must fit above the dock.
- Places: fit the pins below the header overlay.
- Finale and intro: scale up to match the reference proportions.

## M3: Mobile re-check: DONE (2 fixes: candle-finish ghost click, YouTube link tap area)
Original plan:
The phone before/after for the five M2 scenes is already in the M2 report. Remaining: re-screenshot ALL phone scenes (not only the five),
then re-screenshot mobile intro (digits), moments, finale, candles after the post-screenshot fixes. Fix only visible mismatches.

## M4: Package and preview: DONE (README, asset folders, ZIP, local-server check, suites; no public deploy by request)
Original plan:
- Write `README.md` (how to edit `js/config.js`, add photos, song, music, places; deploy to Netlify or GitHub Pages).
- Add short README files in `assets/memories`, `assets/audio`, `assets/3d`.
- Build `lokkhi-birthday.zip`.
- Publish a live preview (a preview copy with the lock off). Note: YouTube and map tiles will not work inside the Claude preview; they work on Netlify/GitHub Pages.

## M5: When the user supplies assets (full plan: docs/M5_PLAN.md, APPROVED; waiting for the first asset batch, not started) (later, small edits to config only)
Photos, YouTube ID, `music.mp3`, 5-10 Chattogram places with coordinates, new "Our date", the 8th reason, optional 3D PNGs.

## Open items (not blocking)
- The 8th "What I love" line is a placeholder.
- Sample place coordinates are approximate.
- Task 5 DONE: hidden Bali Arcade pin fixed. No Task 6 is defined yet.
