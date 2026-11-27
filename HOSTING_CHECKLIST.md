# Hosting checklist (free static hosting)

The site is plain files, so any static host works. Nothing has been deployed by Claude.

## A. Before you publish
1. In `js/config.js`: `unlockAt` must be `2027-01-10T00:00:00+06:00` and `lockUntilUnlock: true`. (Already set in this ZIP.)
2. Replace the temporary items when you are ready (the site works without this, they just stay as they are now): Our date (`ourDate`) and the matching Shishu Park note, the Bangla letter, the 8th reason.
3. Optional files not supplied yet: `place-N` photos (places show a soft placeholder), optional 3D images in `assets/3d/`.
4. Make sure you have the right to use the music file and the YouTube video.

## B. Netlify Drop (simplest, free)
1. Unzip `lokkhi-birthday.zip` to a folder (the folder that contains `index.html`).
2. Go to https://app.netlify.com/drop and sign in (free).
3. Drag that folder (not the zip) onto the page. You get an address like `https://random-name.netlify.app`.
4. Site settings, "Change site name" to something private-looking.
5. To update later: Deploys tab, drag the new folder again.

## C. Alternative: GitHub Pages
1. Create a GitHub repository, upload the files (index.html at the top level).
2. Settings, Pages, Deploy from branch `main`, folder `/ (root)`. The address is `https://<user>.github.io/<repo>/`.
3. A public repo exposes the files, including the letter text. Use a private repo only if your plan allows Pages on private repos.

## D. Check after publishing (needs the internet, NOT verified by Claude)
Open the hosted address on your phone and on a computer:
1. Normal address: intro shows the live countdown, "Open my gift" says it is not yet time.
2. Add `#preview` to the address (e.g. `https://yoursite.netlify.app/#preview`): the gift opens and every scene can be visited. `#preview-5` jumps to scene 5. Removing `#preview` locks it again.
3. Fonts: headings, handwriting and Bangla look right (Abril Fatface, Nanum Pen Script, Reenie Beanie, Hind Siliguri, Inter). The signature "With love, YOUR BIG BABY" fits on one line on a phone.
4. Map: the street map appears behind the pins, drag and zoom work, the 6 places are right. Bali Arcade's pin starts hidden under Kitchen Asia's (they are close); use the arrow or zoom in.
5. Song: the YouTube player loads, Play works, the video allows embedding, "Open on YouTube" opens the right video. Check on both iPhone and Android if possible.
6. Music: starts only after "Open my gift", the music button toggles it, volume is right, it pauses while the song plays.
7. All photos appear in intro, letter, story (desktop), moments, and no "ADD PHOTO" box where a photo should be (except the place photos that are still missing).
8. Reload and visit once on mobile data to see the loading time (about 9 MB in total, mostly the music file).

## E. Things to know
- The unlock uses the visitor's device clock, and `#preview` is not secret: it protects the surprise only softly. Share the link only on or after the day if that matters.
- Opening `index.html` by double-click is not a supported way to view it; use a host or `python3 -m http.server`.
- Map tiles come from the free OpenStreetMap tile service (no API key; open the site via http/https, not file://) and need the internet.
