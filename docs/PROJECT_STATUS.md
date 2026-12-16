> History note from when the site was built. It can be out of date: `README.md` and `js/config.js` are current.

# Project status (2026-11-23, M5 complete: M5.1 to M5.6 done)

Code: 9 files, about 1,740 lines. Syntax check passes on every JS file. Zero console errors in the Playwright load test (mobile and desktop, all 11 screens visited).
**M1 play-test done** (script drives a real Chromium page, phone 393x852 and desktop 1280x720): 31/31 checks pass on phone, 30/31 on desktop. The one failure is a layout bug (Moments strips overlap the dock), scheduled for M2. No crashes, no dead buttons, no JS errors.
The ZIP, README and live preview have not been produced (M4).

### M1 results (executed, not assumed)
- Countdown ticks every second; days value matches the exact time to Jan 10, 2027 00:00 +06:00. Before that date the gift button stays locked (toast "Not yet… opens in 48 days 14 hours"). With a faked clock at 23:59:50 on Jan 9 it stays locked; at 00:00:01 on Jan 10 it opens the letter. `#preview` also opens it.
- Letter: seal click, chevron, X and card click open/close it; text scrolls; phone swipe-up opens it.
- Claw: joystick drag moves the claw; a miss shows "So close! Try again" and catches nothing; all 8 prizes were caught with GRAB button and Space key, each revealed one reason, counter reached 8/8, GRAB then disables; phone auto-switches to the list; "Show every reason" and App.restart reset/reveal correctly.
- Story: phone 3 pages, desktop 5 pages; next/prev/arrow keys work; last page shows "To be continued".
- Wishes: 4 notes, tap sparkle runs without error.
- Moments: phone strip next/prev works; desktop shows both strips (8 photos). The strip photos have no click behaviour (none was ever specified or built).
- Places: zoom +/- works; mouse drag pans by exactly the dragged distance; clicking a pin selects it and updates the name; desktop prev/next arrows work; phone sheet opens (460px to 648px).
- Date: 166 days (5 months 13 days) matches the computed value.
- Song: with no YouTube ID, Play shows "The song link is coming soon" and spins the record; "Open on YouTube" links to a search for "Him & I Halsey & G-Eazy".
- Candles: partial hold puts out 2 of 5 flames and the cake leans; releasing stops; full hold puts out all 5 and shows "Your wish is on its way!"; "Light them again" resets; Space-hold works on desktop; "Open the celebration" goes to the finale.
- Finale: 8 shortcut tiles jump to scenes; Next is disabled on the last scene; "Watch again" returns to the letter.
- Dock: next/prev and (desktop) icon buttons work. Music button correctly hides when `music.mp3` is absent.

### Not verifiable in the sandbox (no internet / no real files)
YouTube playback, background music audio, real fonts, real map tiles. These need a real browser.

## Improvement phase, Task 1: mobile story pictures (tag pre-T1 is the rollback point)
Cause: js/scenes.js render() only drew the picture column (.page-l) on desktop (`if (d)`), and the phone pages (CFG.story.phonePages) had no photo field, so the phone showed text plus a small sticker only.
Change: (1) js/config.js: each phone page got `photo: N` pointing at the existing story photo list (phone page 1 = story-1.2 flower, page 2 = story-2.2 coffees and hands, page 3 = story-2.1 couple; these are the same pairings as the desktop pages with the same text; story-1.1 (desktop page 5 "Looking at me") is not shown on phone because phone page 3 covers desktop pages 3-5 and multi-image chapters are a later task). (2) js/scenes.js: on phone the picture is drawn after the page text and before the "To be continued" line; turning a page scrolls the scene back to the top. (3) css/style.css: new .pg-photo-m rules (phone only; polaroid frame with tape, about 193 px wide, natural aspect ratio, no cropping). No wording, chapter count/order, stickers or desktop code changed.
Tests: phone 393x852: all 3 chapters show their photo (real photo, not placeholder), natural 3:4 ratio kept (displayed 0.765 vs 0.75, the small difference is a thin cream border), no horizontal overflow, no JS/console errors, no 404 except the known place-4. Pager clears the bottom bar when scrolled down (754 vs 774). Desktop 1280x720: book HTML and geometry (book, page, pager rectangles) are byte-for-byte identical to before for all 5 spreads. Suites: phone 34 pass / 1 known limitation (hidden Bali Arcade pin), desktop 35 / 1, touch 13/13, lock/preview 24/24.
Trade-off to know: the phone story pages are now taller than the screen (1088, 958 and 1054 px against 852), so the scene scrolls; the picture is below the first screen and the page arrows (turn the page) sit below the picture, reached by scrolling. Dock Next/Back still moves between scenes. The layout audit's "key control inside the screen" check therefore flags #pgNext/#pgPrev on the 3 story states; this is now intended. A smaller picture or a sticky page pager could remove the scrolling if the user prefers (not done, not requested).
No new ZIP was built for this task (the ZIP from M5.6 does not include this change).

### Task 1 follow-up: pictures were not visible (tag pre-T1b is the rollback point)
Discrepancy found: (1) the user tested the ZIP from M5.6, which was built BEFORE Task 1 (no new ZIP had been made, as instructed), so it has no phone story pictures at all (its scenes.js has no pg-photo-m code). (2) Even in the Task 1 build (e71c7a9) the picture sat below the text, below the first screen (page 2 and 3 photos were not on screen at all without scrolling), so my earlier "all three display pictures" was true for the DOM and scrolling, but not for what a reader sees first. Lesson: check the first screen, not only existence.
Fix: on phone the picture is now a small taped-free polaroid floated to the right at the top of the text (112 px wide, natural 3:4 ratio kept), so the text wraps around it. It is in the first screen on all 3 pages (image at y=218 to 356, bar starts at 774), the page no longer scrolls (scroll height 852 = screen), the page arrows stay above the bar (pager bottom 751 / 646 / 748 vs bar 774). Checked: image loaded, not a placeholder, visibility visible, opacity 1, it is the top element at its centre (nothing on top of it), no horizontal overflow, no JS errors. A 124 px picture was tried and rejected (page 1 pager touched the bar). Desktop story DOM and geometry: identical to before Task 1 on all 5 spreads. Suites: phone 34 pass / 1 known limitation, desktop 35 / 1, touch 13/13, lock-preview 24/24, phone layout audit clean (story pages need no scroll again).
ZIP for testing this exact build: lokkhi-birthday-task1.zip, contains BUILD.txt with the commit.

## M5.6 Final audit, tests and ZIP: DONE (tag pre-M5.6 is the rollback point)
Changes: (1) unlockAt restored to 2027-01-10T00:00:00+06:00 (lockUntilUnlock true). (2) README.md: two stale sentences updated (places, photo names). (3) HOSTING_CHECKLIST.md added. (4) tests/ folder added (dev only, not in the ZIP). No UI, design, map, YouTube, music, content or temporary-content changes. Still TEMPORARY, untouched: Our date June 9 2026 Shishu Park + its map note, Bangla letter transcription, 8th reason placeholder.
Lock / preview (tests/lock_preview.py, phone and desktop): 24/24 pass. Normal visit shows the live countdown and the gift stays locked (toast "Not yet... opens in 47 days 14 hours"); with a faked clock, 23:59:50 on Jan 9 stays locked and 00:00:01 on Jan 10 opens; #preview opens the gift and #preview-N jumps to scene N; #preview does not change SITE.unlockAt or the lock flag; going back to the plain address (same browser) is locked again, and nothing is stored (localStorage, sessionStorage, cookies all empty); a clean browser is locked.
Re-baselined tests (tests/suite.py, from the old M1 script; only where behaviour is intentional): countdown/lock tests need no change (the real date is back); places pin test now uses the 6 configured places and checks each pin by a real click; places arrows follow the config order; song test checks the bare ID, the link, the offline fallback toast, and the player with a stubbed YouTube API; music test checks the real file loads, the button is visible and toggles (it replaced "button hidden when no mp3"). Nothing was deleted to pass.
Results on the fresh-extracted ZIP copy (served on its own port): phone suite 34 pass / 1 fail, desktop 35 / 1, lock-preview 24/24, touch 13/13, phone layout audit clean (19 states, no overflow, no JS errors), desktop 1280x720 scan of all 11 screens clean (no overflow, nothing hidden behind the bar except the closed letter's peeking card, which is by design), 0 JS or console errors on both sizes.
The 1 failing check is a KNOWN LIMITATION, not hidden: at the first map view Bali Arcade (pin 5) sits fully under Kitchen Asia (pin 4) (about 150 m apart), so it cannot be clicked directly. It is reachable: desktop Next arrow visits all 6 in order, and zooming in then clicking works; phone has only the Previous arrow, which wraps and visits all 6 (Shishu Park, Terracotta, Bali Arcade, ...), and drag/zoom also work. The coordinates were not changed (user restriction); a code fix (e.g. offsetting overlapping pins) needs approval.
Asset audit (tests/asset_audit.py): all referenced files exist except assets/memories/place-4.jpg (all 6 places point at it; placeholders show by design until the user supplies place photos). Optional assets/3d/*.png|webp are not present (expected, produce harmless 404s in the browser network log; drawings are used). Unused files: 5 stale older copies from the first upload (booth-1.jpg, booth-2.jpg, booth-6.jpg, booth-7.jpg, hero-1.jpg; the site uses the .jpeg versions) are kept in the repo and left out of the ZIP. Only file over 500 KB: the music, 5.32 MB. Total in the ZIP: 9.0 MB, 32 files.
ZIP: /home/claude/deliver/lokkhi-birthday.zip (9.3 MB, top folder lokkhi-birthday/ containing index.html, README.md, HOSTING_CHECKLIST.md, css/, js/, assets/ with the 3 asset READMEs). Excludes .git, docs/, CLAUDE.md, tests/, screenshots. Extracted fresh and tested (js/css byte-identical to the project).
NOT verified (offline sandbox): real YouTube playback and embedding, real Google Fonts (Bangla/handwriting), real map tiles, audible music, iPhone/Safari behaviour, the hosted site. See HOSTING_CHECKLIST.md section D.

## M5 progress (user's edited ZIP is the new baseline; tags pre-M5 / pre-M5.2 mark the rollback points)
- Baseline commit: user's ZIP copied over the project (assets + js/config.js). Their config has: unlockAt TEMPORARILY Nov 21 2026 (testing; restore 2027-01-10T00:00:00+06:00 in M5.6), youtubeId holds a full URL (pending fix in M5.5, ID iTjdfI4It-Y, to verify), music file atlasaudio-romantic-piano.mp3, 6 active places (rest commented out; waiting for his FINAL list, M5.1), desktop story text rewritten.
- M5.2 DONE (intro/letter photos): hero-1..4.jpeg and letter.jpg load and are cropped well (checked at 393x852 and 1280x720; phone shows hero-1, desktop all 4; hero-4 is landscape but crops fine). No JS errors. No code changes in this stage.
- Still 404 (expected): place-4.jpg (every place points at it, so place photos show placeholders; user will supply). Optional assets/3d images absent.
- Suites after baseline: phone 26/31, desktop 25/31, touch 13/13. The failures are all caused by the user's own test edits, not by code: countdown/lock tests (date is in the past), music button test (music file now exists, so button correctly shows), song test (youtubeId set, so it tries YouTube), places tests (places list changed; tests assume first sample places). Tests will be re-baselined at M5.6 when the real values are final.
- Pending decisions: story phone split approved exactly (3 pages; Option A: Bonolota sentence left out of phone text; phone text-only; story photos desktop only), to apply in M5.3. story-1.1/1.2 images are 3.3 MB: resize before final.

### M5.1 Places: DONE (tag pre-M5.1 is the rollback point)
- 6 final places, user's order and coordinates unchanged (Shishu Park 22.3571, 91.8142 kept, user says it may not be exact). The other 12 stay commented out in js/config.js. Only the `note` field of the 6 changed (config only, no code):
  1 Shishu Park: "Our date, June 9, 2026." (follows the temporary Our date; change both together)
  2 Rio Coffee Corner: "Our very first date, and my very first flower."
  3 Barcode Cafe: "Our second date, 9th March 2026. First time holding hands."
  4-6 Kitchen Asia, Bali Arcade, Terracotta: note "" (card shows the name only, no placeholder text).
- Checked at 393x852 and 1280x720: 6 pins, all 6 selectable and each shows the right name/line; the 3 blank places show a name-only card; card clears the bottom bar; no JS errors. The Barcode line wraps to 2 lines on phone and still fits.
- Place photos: still placeholders (place-4.jpg missing, user will supply).
- Suites: phone 26/31, desktop 25/31 (same as before M5.1), touch 13/13, layout audit clean. Remaining failures are test assumptions that the user's own edits invalidated (past unlock date, music file present, YouTube value set, old sample places in two places tests). Not caused by M5.1; tests get re-baselined in M5.6.

### M5.3 Story: DONE (tag pre-M5.3 is the rollback point)
- Phone story: 3 text-only pages with the user's approved wording. Page 1 = desktop page 1 text, page 2 = desktop page 2 text (copied verbatim by script, user's own apostrophes kept), page 3 = "Maybe we don't have a perfect story..." through "a lifetime of us" + "To be continued... ♥". The Bonolota Express sentence is NOT in the phone text (Option A). Drawn stickers (gift, balloons, cake) kept as before. Desktop story wording untouched (verified identical).
- Photos: story-1.1.jpg and story-1.2.jpg resized from 3000x4000 (3.3 MB) to 1200x1600 (about 440 KB and 360 KB), aspect kept, quality 88. Other story photos unchanged.
- Desktop photo arrangement (as the user set it, NOT moved): spread 1 = story-1.1 (night street scene), spread 4 = story-2.1 (couple at a cafe wall), spread 5 "Looking at me" = story-2.2 (two coffees and held hands). Spreads 2 and 3 show drawn art (balloons, cake), no photo. story-1.2.jpg (hand holding yellow and red flowers) is NOT used anywhere.
- OPEN QUESTION for the user (arrangement): file names suggest story-1.x belong to page 1 and story-2.x to page 2; the flower photo matches page 1 text (the flower) and the coffee/hands photo matches page 2 text (Barcode, holding hands), but they are not placed there. Needs the user's decision; nothing moved.
- One small CSS change (desktop only, css/style.css line 530 .page-r padding 40/48/56/44 -> 28/40/44/44): the user's longer page-1 text made the desktop book 38px taller, so the page pager overlapped the bottom bar by 9px at 1280x720. After: pager ends at y=627, bar starts at 642 (clear) at 1280x720 and 1366x768. Still overlaps on page 1 only in very short windows (1100x650: 627 vs 572). Phone not affected (rule is inside the desktop block).
- Tests: phone story paging and last-page text pass (3 pages); desktop story paging passes (5 pages); phone 26/31, desktop 25/31, touch 13/13, audit clean, no JS errors. Remaining failures unchanged (the user's test edits: past unlock date, music file present, YouTube value set, old sample places), to be re-baselined in M5.6.

### M5.3b Story photo arrangement (user's request; tag pre-M5.3b is the rollback point)
- Desktop spread 1 now shows story-1.2.jpg (flower), replacing the night street photo. Config: photos.story[0].
- Desktop spread 2 now shows story-2.2.jpeg (two coffees, held hands) in the same photo frame as spread 1 (balloons drawing removed from this spread). The layout supports it with no design disruption (checked on screenshot). Spread 3 (cake drawing) and spread 4 (story-2.1.jpeg) unchanged. story-1.1.jpg is now unused.
- SIDE EFFECT to decide: spread 5 ("Looking at me", "To be continued") also uses story-2.2.jpeg, so the same photo appears on spreads 2 and 5. Options: (A) keep the duplicate, (B) spread 5 uses the story-1.1 street photo (user said keep 1.1 unused), (C) spread 5 shows the balloons drawing and no caption, (D) another photo from the user. Not changed.
- No wording or phone changes. Suites unchanged (phone 26/31, desktop 25/31, touch 13/13; same user-edit related failures), audit clean, no JS errors.

### M5.3c Spread 5 photo (user chose Option B; tag pre-M5.3c is the rollback point)
- Desktop spread 5 ("Looking at me", "To be continued") now shows story-1.1.jpg (night street photo) instead of the duplicated coffee photo. Config only: story photo list gets a 4th entry (story-1.1.jpg) and spread 5 uses photo index 3. Caption and all other content unchanged.
- Final desktop arrangement: spread 1 story-1.2 (flower), spread 2 story-2.2 (coffees, held hands), spread 3 cake drawing, spread 4 story-2.1 (couple), spread 5 story-1.1 (night street, caption "Looking at me"). No duplicate photos; all 4 story photos used.
- Checked all 5 spreads at 1280x720 and the 3 phone pages (unchanged, text only): images load, no clipping, no JS errors. Suites unchanged: phone 26/31, desktop 25/31, touch 13/13 (same user-edit failures), audit clean.

### M5.4 Letter, reasons, Our date: DONE as rendering/layout verification only (no content or code changed)
- Finding: the Bangla letter, 8 reasons and Our date in the user's ZIPs are identical to my first build (typed from the reference screenshots). The user did not edit them. Decisions (user): keep the letter transcription unchanged (will review/correct later), keep the 8th reason placeholder "Everything about you, exactly the way you are. 💗" (final line later), keep Our date June 9, 2026, Shishu Park (temporary, not final). Nothing was rewritten.
- Letter (393x852 and 1280x720): opens, 7 paragraphs, scrolls inside the card (phone 1143 vs 619, desktop 893 vs 495), no horizontal overflow, card clears the bottom bar, photo shows with both faces, signature reachable. Bangla glyphs render (with a fallback font; the real Hind Siliguri could not load offline). On phone the signature "With love, YOUR BIG BABY" wraps to 2 lines with the fallback serif font (likely one line with the real Reenie Beanie font; re-check online).
- Reasons list (after catching all / "Show every reason"): 8 rows, no horizontal overflow. Phone shows about 7.5 rows and scrolls 21px; desktop shows 5 rows at 1280x720 and scrolls (known). The 8th row is fully reachable by scrolling on both (checked by script).
- Our date: June 9, 2026, Shishu Park, 167 days since, 5 months 14 days (hand-checked: correct for Nov 23, 2026). Fits, no scroll, clear of the bar, both sizes. Note: place 1 on the map says "Our date, June 9, 2026." Change both when the final date arrives.
- No JS errors. Suites unchanged: phone 26/31, desktop 25/31, touch 13/13 (same user-edit failures).
- Not verifiable offline: true Bangla and handwriting fonts; check on a real device after hosting.

### M5.5 Media: DONE (tag pre-M5.5 is the rollback point)
- Music (assets/audio/atlasaudio-romantic-piano.mp3, config music.src, volume 0.45): 174 s, 256 kbps, 5.4 MB (slightly above the 5 MB suggestion). Tested in Chromium at 393x852 and 1280x720 with the strict autoplay policy: loads without error, button visible, silent and paused before any tap, starts (fade to 0.45) only after "Open my gift", button toggles off/on, loops. Real audio cannot be heard in the sandbox: the user must listen on a device and confirm he may use this track.
- YouTube: the user verified that iTjdfI4It-Y is the intended video ("G-Eazy & Halsey - Him & I (Lyrics)"); config youtubeId now holds ONLY the bare ID (it previously held the full youtu.be link, which would have built a broken address). I could not verify it myself (sandbox cannot open YouTube; IMVDb lists another video).
- Verified (with a stubbed YouTube API, since the sandbox is offline): the "Open on YouTube" link is https://www.youtube.com/watch?v=iTjdfI4It-Y; Play loads the API script, creates a player in #ytHost with videoId iTjdfI4It-Y and playsinline/rel=0/modestbranding, plays on ready, shows "Playing", and the background music pauses (ducks) while the song plays. Identical on phone and desktop, no JS errors. NOT verified (needs internet): the real video loading and playing, embedding permission, phone autoplay behaviour. Fallback link "Open on YouTube" always works.
- Suites: phone 26/31, desktop 25/31 (same user-edit failures as before), touch 13/13, layout audit clean, no JS errors. The old test "song (no link yet)" is now obsolete by design (a YouTube ID is set); it will be re-baselined in M5.6 together with the lock, music, and places tests.

## M4 packaging (done)
- Cleanup: the project had no temporary or dev files to remove (9 code files, CLAUDE.md, docs/, .gitignore). Nothing deleted. All test scripts and screenshots live outside the project.
- Added: README.md (overview, interactions, tech, local run, countdown, preview mode, photos, music, YouTube, map places, free hosting); assets/memories, assets/audio, assets/3d folders, each with a README.txt (these folders did not exist before).
- Asset path check: every file referenced by index.html exists; JS syntax OK. Missing personal files (photos, music, 3D PNGs) give 404s in the console, which is expected; each falls back to a placeholder or hides (verified by the suites below). All of these are optional.
- ZIP: /home/claude/deliver/lokkhi-birthday.zip (160 KB source, 20 entries: index.html, README.md, css/, js/, assets/ with READMEs). Excludes .git, docs/, CLAUDE.md, test files. Extracted into a clean folder and served over http: loads, 0 JS errors.
- Tests re-run against the EXTRACTED ZIP over a local web server: phone 31/31, desktop 31/31, real-touch 13/13, layout audit clean (no overflow, no JS errors).
- Not done on purpose: no public deployment, no purchases (live preview in M4 means the deployment instructions in README section 12; Netlify Drop takes about 2 minutes).

## What the user still needs to supply
Required for a finished site:
1. Photos in assets/memories/: hero-1..4, letter, story-1..3, booth-1..8, place-1..N (all JPG; site works with placeholders).
2. 5-10 real Chattogram places (name, lat, lng, short note, photo) to replace the 4 sample places in js/config.js.
3. YouTube video ID for "Him & I" (js/config.js song.youtubeId).
4. Background music: assets/audio/music.mp3.
5. The real "Our date" (js/config.js ourDate) when decided; currently June 9, 2026 Shishu Park.
6. The 8th "What I love" reason (currently a placeholder line) and a check of the Bangla letter wording.
Optional: 3D PNG/WEBP pictures in assets/3d/; photo-strip date stamp (boothStamp, now "11·20·26").
Final checks only possible once deployed: real fonts, map tiles, YouTube playback, music, on a real phone.

## M3 phone re-check at 393x852 (done, tag `pre-M3` / `pre-M3-fix` are rollback points)
Audited 19 phone states (intro, letter closed/open/end, claw game/list, story p1-3, wishes, moments s1/s2, places closed/open, date, song, candles idle/done, finale) with touch emulation.
- Horizontal overflow: none in any state. Off-screen elements: none. Key controls (GRAB, joystick, HOLD, map buttons, Next) all sit above the bottom bar in every state. No JS errors.
- Vertical scroll: only the open letter text scrolls (intentional, 1036 vs 852). All other scenes fit with no scroll.
- M2 regressions: none found in Intro (fits one screen, same as before), Finale (27, heading, sign-off, 8 icons in one row, Watch again; all inside 393px), Places (pins below the header, above the dock, in both closed and open sheet states).
- Map with close pins (sample data untouched): real touch taps select pins 1, 2, 3 and 4 (pin 3 via its exposed edge); two taps on zoom-in separate pins 1 and 3 to 85px; "Previous place" arrow works; touch drag pans (+60px).
- Real touch tests (CDP touch events): joystick drag moves claw, GRAB tap runs a drop, tap opens letter, swipe scrolls letter text, HOLD blows out candles. 13/13 pass after the fix below.
- Full phone suite (m1.py): 31/31 pass. Desktop suite re-run: 31/31 pass.

### Phone issues found and fixed (2)
1. CONFIRMED BUG: after holding HOLD until all candles are out, "Open the celebration" appears exactly where the finger is. Lifting the finger fired a click on it and jumped straight to the finale (reproduced with touch). Fix in js/scenes.js: that button ignores clicks for 900 ms after the candles go out. A normal later tap still works (tested).
2. "Open on YouTube" link was 119x15 px (hard to tap). Added invisible padding in css/style.css (.song-foot a), no visual change (pixel diff of the song screen before/after: identical).

### Touch targets left as they are (match the reference design, not changed)
Letter close/open buttons 36px, finale shortcut icons 36px, story and strip arrows 40px, map toggle 38px, zoom +/- 36px, game/list toggle 42x38. All are usable by touch in the tests; enlarging them would alter the look the references show.

### Not verifiable in the sandbox
Real fonts, map tiles, YouTube, music (no internet / no files). Check on a real phone after deploying.

## M2 desktop layout fixes (done, tag `pre-M2` is the rollback point)
Measured at 1280x720, 1366x768, 1920x1080 and 1100x650, and compared by screenshot with the reference frames.
1. Claw list overflow: FIXED. List panel now ends above the bottom bar at all four sizes (e.g. 1280x720: panel bottom 585, bar top 642). The list scrolls inside the panel (about 5 rows visible at 720px tall).
2. Moments strips: FIXED. Strips end at y=561 at 1280x720 (bar top 642), previously 669 (27px over). Strips scale with window height.
3. Places pins: FIXED for the "under the header" problem. Pins now sit below the header and above the place card at all sizes. The map zoom is now the same on every visit (it varied before). NOT solved: with the 4 sample coordinates, pin 1 and pin 3 are only about 18px apart on screen, so their bubbles overlap (selected pin draws on top). This comes from the sample data, not the layout. Pin 3 can still be clicked on its edge, via the arrows, or after zooming in. Real places will space out differently.
4. Intro: FIXED/IMPROVED. Fits one screen at all sizes with no scrolling; cake about 42% of the screen height (reference about 38-45%); countdown and button on one row like the reference; title on one line.
5. Finale: FIXED. Cause was a dead CSS selector (`.fin ...` instead of `.finale ...`), so heading, sign-off, icons and button were unstyled. Now: large 27 on the left, two-line heading, sign-off and one row of 8 icons on the right. This selector fix also changes the PHONE finale (larger heading, spaced layout, one row of icons), which now matches the phone reference better.

Phone: intro, claw and moments are visually unchanged. Places: pins sit lower, clear of the header. Finale: improved as above.

### Regression after M2 (same 31-check script as M1, actually executed)
Phone 31/31 pass. Desktop 31/31 pass (the M1 desktop failure, strips overlapping the bar, is gone). No JS errors.
Test change: the map drag test now starts the drag in an empty corner of the map and the pin test clicks the pin's exposed edge, because pins now sit in the middle of the map and overlap.

### Remaining visual differences from the references (not fixed in M2)
- Fonts could not load in the sandbox, so headings show a fallback serif; check typography in a real browser.
- Claw: reference shows 7 list rows; at 1280x720 we show about 5 plus scrolling.
- Moments: reference booth is larger and strips overlap; ours is smaller with a gap.
- Map tiles cannot load in the sandbox, so the map background is blank in screenshots.

Legend (scene table below was written before M1; WORKS (M1) = executed in the play-test). DONE = built and seen in a screenshot. BUILT = code exists, not exercised. BROKEN = seen wrong in a screenshot. MISSING = not built.

## Scene by scene
| # | Scene | Status | Notes |
|---|---|---|---|
| 0 | Intro / countdown | DONE | Countdown to 2027-01-10 00:00 +06:00 works and ticks. Cake, digits "2" "7", polaroids, button present. Locked until the date (shake + toast); `#preview` unlocks. Desktop: cake and heading look small vs the reference. Digit colour was strengthened after the last mobile screenshot (not re-checked on mobile). |
| 1 | Letter | WORKS (M1) | Closed envelope with wax seal and peeking card looks right on mobile and desktop. Open/close/swipe tested in M1: works. Bangla text from the screenshot is in config (one phrase kept as written: "তোমার তাকে"). |
| 2 | What I love (claw) | WORKS (M1); desktop layout FIXED (M2) | Machine, joystick, GRAB, capsules, list, "found" counter all render. Game played end-to-end in M1: all 8 prizes caught, 8 reasons revealed. Desktop: left list panel is taller than the screen (top clipped, last button overlaps the dock). 8th reason is a placeholder (cut off in the screenshot). |
| 3 | Our story | DONE (visual) | Book with page dots. Desktop 5 spreads, phone 3 pages. Page turning tested in M1: works. Photos are placeholders. |
| 4 | Wishes | DONE | Jar, 4 sticky notes, tap sparkle. Jar is paler than the reference. |
| 5 | Moments | WORKS; desktop overlap FIXED (M2) | Booth + strips render. Desktop: strips run behind the dock and the title block is mispositioned. Mobile fix (shorter photos, sticker moved) applied but not re-checked. |
| 6 | Places | WORKS (M1, drag/zoom/pins); desktop layout PARTIAL | Own map engine (tiles, drag, zoom, pins with photos, dashed route, prev/next, selected place card) loads places from config. Sandbox cannot show tiles, so only pins were seen. Desktop: pins bunch up under the header overlay (fit padding too small). Coordinates in config are approximate samples. |
| 7 | Our date | DONE | June 9, 2026, Shishu Park, counts days/months live (165 days, 5 months 12 days today). |
| 8 | Our song | WORKS without link (M1); real playback untestable here | Turntable + card. Title "Him & I". No YouTube ID yet: Play shows a "link coming soon" toast and spins the record. YouTube player code is written, never run (needs the real ID and a real host). |
| 9 | Candles | BUILT | Cake with five flickering flames, HOLD button (pointer + Space), flames lean, go out one by one, smoke, confetti, "Your wish is on its way!" state, "Light them again". No microphone. The cake-looks-washed-out bug was fixed after the last mobile screenshot. Hold, partial hold, relight and Space-hold tested in M1: works. |
| 10 | Finale | DONE (M2) | 27, heading, sign-off, scene shortcuts, "Watch again". Desktop layout is cramped and smaller than the reference. Mobile spacing fix not re-checked. |

## Cross-cutting
- DONE: dock navigation (mobile dots + label; desktop icon strip), keyboard arrows, Space handling per scene, toast, confetti, optional background music wiring (button hides itself if `assets/audio/music.mp3` is missing), photo placeholder fallback for every image, `assets/3d/` override slots.
- BUILT, untested: music fade, song ducking music, restart ("Watch again").
- MISSING: README with edit/deploy steps, ZIP, live preview, asset READMEs in `assets/*`.
- Fonts (Abril Fatface, Inter, Nanum Pen Script, Reenie Beanie, Hind Siliguri, Baloo 2) are linked from Google Fonts. They could not load in the sandbox, so typography has not been judged.

## Placeholders waiting for the user
Photos (hero-1..4, letter, story-1..3, booth-1..8, place-N), YouTube ID, `music.mp3`, 5-10 real Chattogram places, final "Our date", 8th reason, 3D PNG overrides (optional).

## Improvement Task 2: multiple pictures per story chapter (baseline 58b433b)
- Each story chapter/page in js/config.js now takes `photos: ["path", ...]` with 1, 2 or 3 images (more than 3 are ignored). Layout is automatic: 1 = single polaroid (unchanged), 2 = angled pair, 3 = collage. A documented example is in the comment above `story:`. Old `photo: N` (index into photos.story) still works.
- Phone: 1 image keeps the 112 px floated polaroid; 2-3 images form a small band under the chapter title (images keep their aspect ratio, slight rotation/overlap, max height 104/84 px). Desktop: 1 image identical to before (story DOM + geometry hash equal to pre-change); 2-3 images form a collage on the left page.
- Existing chapters were converted to `photos` arrays with the same single images (no content, wording or order change).
- Tests (temporary injected configs, 1/2/3/mixed images; phone 393x852, desktop 1280x720): all images load, inside the screen/panel, no horizontal overflow, no console errors. Known: on phone 2-3 image pages with long text (pages 1 and 3) the pager sits 8-58 px below the bar line and is reached by scrolling the page; single-image pages still fit without scrolling. Suites: phone 34/1, desktop 35/1 (known Bali pin), touch 13/13, lock/preview 24/24.

### Task 2 fix: story page-number bar on phones (baseline 20549a9)
- Problem: on phone pages with 2-3 photos and long text (pages 1 and 3) the page-number bar sat 8-58 px below the bottom bar line.
- Fix (CSS only, phone widths < 900 px): `.story .pager` is sticky at the bottom of the scrolling story page, so it stays pinned 20 px above the bottom bar (y 702-754, bar top 774) with a soft fade behind it. Short pages are unchanged. Photo sizes unchanged; desktop untouched (desktop story HTML/geometry hash identical to pre-Task-2).
- Tests: phone 393x852 with 1/2/3/mixed photos: pager always above the bar, last line of text clears the pager when scrolled to the end, photos in the first screen, no horizontal overflow, no page errors. Desktop 1280x720: 20/20 page checks OK. Suites: phone 34/1, desktop 35/1 (known Bali pin), touch 13/13, lock/preview unchanged.

### Task 2 FINAL status (approved by the user)
- Task 2 and its pager fix (05ed150) approved. Final re-audit after the latest CSS change found one 3 px extra scroll on phone story page 1 (the sticky bar's padding added height); fixed by balancing the bar's padding against its margins (net height identical to before). Commit after 05ed150.
- Phone layout audit (393x852, 19 screens): output identical to the pre-Task-2 baseline (58b433b): no JS errors, no extra vertical scroll on any screen, same touch-target list. The audit is phone-only; desktop is covered by the desktop suite and the desktop story checks.
- Story checks 393x852 and 1280x720, 1/2/3/mixed photos (32 page checks): 0 pager-below-bar, 0 horizontal overflow, 0 images outside the screen. Phone bar always at y<=754 (bar top 774). Desktop single-photo story HTML/geometry hash identical to baseline.
- Suites: phone 34/1, desktop 35/1 (only the known Bali Arcade pin), touch 13/13, lock/preview 24/24. (One run with four suites in parallel showed 2 claw-game timing failures from CPU load; the phone suite alone passes 34/1.)

## Improvement Task 3: all 5 story chapters on phone (baseline 86e0bff)
- `story.phonePages` now has the same 5 chapters as the desktop spreads, in the same order, with the exact desktop wording (copied from `story.pages`, not retyped): 1 Rio Coffee (story-1.2), 2 Barcode (story-2.2), 3 Bonolota Express + "Maybe we don't have a perfect story..." (no photo, like the cake spread on desktop; cake sticker), 4 "But if there's one story..." (story-2.1), 5 "Chapter 2" with story-1.1 + caption "Looking at me", mini map and "To be continued... ♥".
- Note: the old 3-page phone split merged pages 3-4 and omitted the Bonolota sentence; the phone now shows it because it is desktop wording. Phone pages 1-2 are unchanged.
- Code: phone page text is optional, `map: true` shows the mini map, photo captions work inside phone polaroids/collages (CSS). 1-3 photos per phone chapter still work (`photos: [...]`). Desktop untouched (story DOM/geometry hash identical to baseline).
- Tests: 393x852 and 1280x720 with 1/2/3/mixed photos on all 5 chapters (40 page checks): pager always above the bottom bar (y<=754 vs 774), no horizontal overflow, all images loaded and in the screen; console shows only the known blocked/missing-resource messages (offline fonts/tiles, missing place photos). Phone layout audit identical to the pre-Task-2 baseline; suites phone 34/1 (known Bali pin; story paging test now expects 5 pages), desktop 35/1, touch 13/13, lock/preview 24/24.

## Improvement Task 4: Our Places map (baseline e4af3ea)
- Investigation: the project does NOT use Google Maps. It uses its own small slippy-map engine (js/map.js, no library) that loads raster tiles from a URL in `mapTiles` (js/config.js). The old URL was CARTO `light_all` (`basemaps.cartocdn.com`). No Google script/API key exists anywhere in the code.
- Cause (from CARTO's own pages, checked online; tiles cannot be fetched from this sandbox): CARTO now requires a free API key for its basemaps; requests without a key get an "API KEY REQUIRED" watermark over the tiles. This is a provider-policy change, not a JS error or a coordinates problem.
- Fix: default tiles are now OpenStreetMap standard tiles (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) - free, no key. Attribution "(c) OpenStreetMap contributors". Tiles get a light CSS saturation tweak to sit better with the site colours. The config comment explains how to get a free CARTO key and use it instead (key goes in the tile URL, restrict it to the site domain in the CARTO dashboard).
- Other fixes: (1) js/map.js no longer requests useless tiles at 0,0 before the map is fitted (it now waits for fit()); (2) desktop zoom +/- buttons were laid out side by side and half hidden under the place card (a CSS specificity clash); they now stack in the corner as designed.
- Not changed: the six places, coordinates, order, names, notes, pins, route, drag/zoom/arrows.
- Tests (tiles stubbed by the test, since the sandbox is offline): 393x852 and 1280x720: 9/9 tiles loaded at the right Chattogram tile coordinates (z13 x6184-6186, y3572-3574), all 6 pins present, attribution shown, zoom +/- works, no script errors. Suites: phone 34/1, desktop 35/1 (only the known hidden Bali pin), touch 13/13, lock/preview 24/24, phone layout audit identical to baseline, story unchanged.
- NOT verifiable offline: real OSM tile loading in a browser. Needs checking on the user's side. OSM requires a normal web address (http://localhost:8000 or hosting URL); opening index.html via file:// sends no Referer and tiles can be refused.

## Improvement Task 5: hidden Bali Arcade pin (baseline 6901860)
- Chosen by the user from the open items (docs had no Task 5 defined). Known limitation: Kitchen Asia (4) and Bali Arcade (5) are ~150 m apart, so at the default zoom pin 5 was fully hidden under pin 4.
- Fix (js/map.js, display only): after projecting pins to screen positions, pairs closer than ~29 px are nudged sideways to 44 px apart. Coordinates, place data, order, route line, selection and arrows are untouched. The nudge disappears by itself as the user zooms in (true distance exceeds 29 px at zoom 15).
- Result at default zoom (393x852 and 1280x720): all 6 pins visible and directly tappable (4 and 5 side by side, 44 px apart). The test suite entry that was a "KNOWN LIMITATION" is now a normal check.
- Tests: phone suite 35/0, desktop 36/0 (was 34/1 and 35/1), touch 13/13, lock/preview 24/24, phone layout audit identical to baseline, no page errors, tile requests unchanged.
- Limitation: pins 1/2/3/6 still partly overlap each other at the default zoom (as before, all visible and clickable). The nudged pin 4 and 5 sit up to ~17 px away from their exact spot until zoomed in; the route line still goes through the exact coordinates.
