> History note from when the site was built. It can be out of date: `README.md` and `js/config.js` are current.

# M5 Asset Integration Plan (planning only, nothing implemented)

Sources reviewed: README.md, PROJECT_STATUS.md, NEXT_STEPS.md, DESIGN_SPEC.md, js/config.js, css/style.css (photo frames).
M5 changes content files only (`js/config.js` and files in `assets/`). No code or design changes. I will not write personal text or memories myself: everything below comes from you.

## 1. Simple folder structure
```
assets/
  memories/   <- all photos (JPG)
  audio/      <- music.mp3
  3d/         <- optional PNG/WEBP pictures
```
Send files by attaching them in chat (zip is fine), named exactly as below. If a filename differs, send it anyway and say which slot it is for; I will rename it.

## 2. Photo checklist (all in `assets/memories/`)
Photos are cropped to fill their frame ("cover"), so the centre of the picture is what shows: keep faces in the middle. JPG, long side about 1200-1600 px, each under 500 KB. Use real photos of you two only.

| # | Filename | Scene | Frame shape (crop) | Orientation to send | Status |
|---|---|---|---|---|---|
| 1 | hero-1.jpg | 0 Intro polaroid (the only one on phone; first of 4 on desktop) | portrait polaroid, about 0.86:1 (roughly 5:6) | portrait | Required (phone shows only this one) |
| 2 | hero-2.jpg | 0 Intro polaroid, desktop only | same, 5:6 | portrait | Optional (placeholder shows on desktop if missing; better supplied) |
| 3 | hero-3.jpg | same | 5:6 | portrait | Optional (as above) |
| 4 | hero-4.jpg | same | 5:6 | portrait | Optional (as above) |
| 5 | letter.jpg | 1 Letter, photo at the end of the letter | about 1.1:1 (almost square, slightly wide) | landscape or square | Required |
| 6 | story-1.jpg | 3 Our story, book picture, desktop spread 1 | about 1:1 (square) | square or portrait | Required for desktop (phone book shows text only) |
| 7 | story-2.jpg | 3 Our story, desktop spread 4 | 1:1 | square | Required for desktop (as above) |
| 8 | story-3.jpg | 3 Our story, last page "Looking at me" | 1:1 | square | Required for desktop (as above) |
| 9-16 | booth-1.jpg ... booth-8.jpg | 5 Our moments: photo strips. 4 photos per strip, 2 strips (1-4 strip 1, 5-8 strip 2). | landscape 1.45:1 (about 3:2) | landscape | Required (8 total) |
| 17+ | place-1.jpg ... place-N.jpg | 6 Our places: map pin bubble, thumbnails, selected-place card. N = number of places. | small square (shown as a rounded square about 40-60 px) | square, face centred | Optional per place (placeholder shows) |

Notes: story photos appear only on desktop spreads (phone pages are text + drawn stickers). The booth date stamp text is `boothStamp` ("11·20·26"); tell me if you want a different one. Places: photo order follows place order.

## 3. Real Chattogram places (5-10)
Give me one block per place, in the order the route should be drawn (the dashed line connects them in that order):
```
Place 1
Name: (as shown, e.g. the place's real name)
Where to find lat/lng: Google Maps, right-click the exact spot, click the two numbers (first = latitude, second = longitude), or send the Google Maps share link and I read them from it.
Our memory (your own words, one short line): shown on the place card.
Short description: see note below.
Photo (optional): place-1.jpg
```
Current limit to be aware of: the card shows ONE text line (the `note` field). So "memory" and "short description" will be merged into that one line unless you approve an extra field first. Decision for you: (A) one line per place (no code change, recommended), or (B) add a longer description line per place (small change, needs your approval because it is a new feature). Keep each line under about 60 characters so it fits the card on a phone.
Also confirm: first place in the list is the one selected when the map opens.
If two places are very close (under about 100 m) their pins overlap on the first view; this is only a viewing matter and the earlier-tested workarounds (tap the edge, arrows, zoom in) apply. I will not move your real coordinates.

## 4. Other content to provide
| Item | What I need from you | Where it goes | Required? |
|---|---|---|---|
| Background music | One file named `music.mp3` (under about 5 MB; check it is music you may use) | assets/audio/music.mp3 | Optional; the button hides without it |
| YouTube video "Him & I" | The video link; I take the ID after `v=` | `song.youtubeId` in config.js | Required for in-site playback; fallback link exists |
| Final "Our date" | Date (day month year), label as it should read, place name | `ourDate` (iso, label, place) | Required before final (currently June 9, 2026, Shishu Park; the "days since" counter follows it automatically) |
| 8th "What I love" reason | One line in your own words (en/bn mix is fine) | 8th entry of `reasons` | Required (currently a placeholder I wrote) |
| Final Bangla letter | The exact final text, paragraph by paragraph, plus the signature if it changes. Send as plain text (not a screenshot), so Bangla spelling is exact. | `letter.paragraphs` | Required only if it differs from the screenshot text; otherwise say "keep as is" |
| Optional 3D images | Transparent PNG/WEBP named cake, jar, booth, map, turntable, gifts, balloons or logo (e.g. cake.png) | assets/3d/ | Optional |
| Other optional text | Wishes (4 notes), story text, booth date stamp, any name/wording changes | config.js | Optional; I do not change anything you do not list |

## 5. Existing placeholders that your content replaces
- Photo placeholders ("ADD PHOTO"): intro polaroids, letter photo, story pictures, booth strips, place pins and place card.
- 4 sample places (Shishu Park, Bali Arcade, Foy's Lake, Patenga) with APPROXIMATE coordinates and my sample notes. All replaced.
- 8th reason placeholder ("Everything about you, exactly the way you are. 💗").
- Song: no ID, so Play shows "The song link is coming soon" and "Open on YouTube" does a search.
- Music: button hidden because the file is missing.
- Our date: June 9, 2026 (agreed as temporary).
- Optional: the drawn (SVG) cake, jar, booth, map, turntable, gifts, balloons, logo stay unless you supply 3D images.

## 6. Prioritised checklist
P1 (needed for it to feel personal): real places with coordinates; booth-1..8; hero-1; letter.jpg; final Our date.
P2: 8th reason; final Bangla letter (or "keep"); YouTube link; story-1..3.
P3: hero-2..4; place photos; music.mp3.
P4 (optional): 3D images; text tweaks.
You may send in any order and in any number of batches.

## 7. How each supplied item will be verified (desktop 1280x720 and phone 393x852)
- Every file: confirm it loads (no 404 for that name), is not a placeholder, is cropped sensibly (face visible) by screenshot at both sizes, and file size is reasonable. I report anything oversized or oddly shaped before using it.
- Places: all pins visible below the header and above the card/bottom bar, selection and arrows work, route order correct, zoomed-in view separates close pins. Coordinates checked against your share links.
- Text (reason, letter, date): rendered at both sizes with no clipping; Bangla text compared character by character against what you sent; date counter recomputed against the new date.
- Music: file loads, button appears, toggles. Song: player container appears and Play is wired with the ID (actual playback needs internet, section 8).
- Full phone and desktop suites, touch suite and layout audit re-run after the last batch; before/after screenshots only for scenes you changed.

## 8. What needs a real internet connection (cannot be fully verified in my sandbox)
- YouTube playback (video exists, embedding allowed, autoplay behaviour on phone).
- Map tiles under your real pins (my screenshots show a blank map background; pins/route are verified).
- Google Fonts: true look of headings, handwriting and Bangla fonts.
- Music audio actually playing and the volume, autoplay start after tapping "Open my gift" on iOS/Android.
- Real-phone feel (scrolling, HOLD button, joystick) and the countdown on the final hosted address.
You can check these yourself after I hand over the final ZIP, from the hosted link on your phone; I will give a short checklist then.

## 9. M5 implementation roadmap (small stages; stop and report after each)
Each stage edits only config.js and assets/, then runs only the checks that apply. Send batches whenever ready; stages can be skipped if you have nothing for them.
- M5.1 Places (biggest value): your 5-10 places, notes, optional photos. Check map fit/pins/route, phone and desktop.
- M5.2 Photos A: booth-1..8, hero-1..4, letter.jpg. Check intro, letter, moments.
- M5.3 Photos B: story-1..3. Check story on desktop.
- M5.4 Text: final Our date, 8th reason, Bangla letter. Check letter scroll length, claw list, date scene.
- M5.5 Media: YouTube ID and music.mp3 (and optional 3D images). Check wiring; flag what only works online.
- M5.6 Final: full suites on phone and desktop, asset audit (no unexpected 404s), final ZIP, final hosting checklist. (ZIP only at this stage and only after your approval.)
To save usage: send each batch complete (files named as above plus a short list of text), and I will make one edit, run one script, and report in one message.

## 10. Remaining technical risks
1. Real fonts could change text widths (headings, Bangla letter) and shift layouts I only tested with fallback fonts. Mitigation: check once online and fix only real overflow.
2. Real photos with unusual shapes or very large size: cropping may cut faces; big files slow the phone. Mitigation: size/crop check before use; ask for re-crops.
3. Your real places may be near each other (pin overlap) or far apart (zoom out until pins are tiny). The fit adapts, but I cannot tune it until I see the coordinates.
4. Longer place notes or a longer Bangla letter or 8th reason can wrap or scroll. Phone card fits about one line.
5. YouTube may block embedding for some videos, and phones may block autoplay: the Open-on-YouTube fallback exists.
6. Map tiles are third-party (CARTO/OSM, free); heavy traffic or blocking would show a blank map.
7. The countdown lock uses the visitor's device clock and `#preview` bypasses it (soft surprise protection only).
8. Music needs permission/rights; auto-start only after the first tap.
9. Browser testing was done in Chromium only; Safari on iPhone behaves differently (audio, 100vh, fonts). Needs a real iPhone check if she uses one.
