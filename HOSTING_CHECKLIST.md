# Launch checklist

The site is plain files, so any static host works.

## A. Before you publish
1. In `js/config.js`: `unlockAt` is `2027-01-10T00:00:00+06:00` and `lockUntilUnlock` is `true`.
2. Run `python3 tests/smoke.py` (README, section 14). It must end with "ALL OK".
3. Make sure you have the right to use the music files.

## B. Publish
**GitHub Pages:** push to GitHub, then Settings, Pages, Deploy from branch `main`, folder `/ (root)`. The address is `https://<user>.github.io/<repo>/`.

**Netlify Drop:** go to https://app.netlify.com/drop, sign in, and drag the project folder onto the page. Leave `docs/` and `tests/` out of the folder you upload. To update later: Deploys tab, drag the folder again.

## C. Check on a real Android phone AND a real iPhone
Open the hosted address, on mobile data if you can. On iPhone, turn the silent switch off and the volume up.

1. Normal address: the welcome screen shows. Tap it: the intro opens and the birthday tune starts at the same moment.
2. The countdown runs, and "Open my gift" says it is not time yet.
3. Add `#preview` to the address, reload, tap the welcome screen, then tap "Open my gift": the letter opens and the background music starts by itself.
4. Music button: everything goes silent, and comes back on the second tap.
5. Letter: opens, scrolls to the end, and the Bangla text looks right.
6. Claw game: the stick and GRAB work, and one prize can be caught.
7. Story, wishes and photos: every picture shows, with no "ADD PHOTO" box.
8. Places: the street map appears, and the arrows visit every place.
9. Song: the YouTube video plays and the background music stops. Leave the scene: the song stops and the music returns.
10. Candles: hold the button. All flames go out, then one cheer.
11. Finale: each shortcut opens the right scene, and "Watch again" goes back to the letter.
12. Remove `#preview` and reload: the gift is locked again.

## D. Good to know
- `#preview` and the unlock are not secret. Anyone who has the address, or finds the public GitHub repository, can read the letter before the day. Share the link only when you are ready.
- The page asks search engines not to list it (`noindex`).
- The unlock uses the visitor's own clock.
- Map tiles, fonts and the song need the internet.
