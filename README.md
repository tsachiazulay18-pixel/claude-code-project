# בדרך למשמרת סרוויס מחבתות בקולינה קיסריה

משחק תלת־ממד בדפדפן: טבח מחבתות נוסע מחדרה למשמרת בקולינה קיסריה, על מפה אמיתית, עם עצירה לשווארמה אצל שאולי.

**לשחק:** https://claude.ai/artifact/EvWTbqwdb4wTSEb4MLrhSD

## Files

- `index.html`, `map.js` – the finished game. Open `index.html` in a browser; no install needed.
- `src/` – the game's parts. `build.py` applies them to `orig.html` and writes `index.html`. Edit here, not in `index.html`.
- `tests/` – Playwright scripts that play the game. Screenshots go to `tests/out/`.
- `assets/` – logo, QR image and the clickable PDF for sharing.

`map.js` is generated from map files that are not in this repository.

## Build and test

```sh
python3 src/build.py
mkdir -p tests/out
node tests/self-driving.js   # run from the repository root; needs Playwright
```

## Map data

© OpenStreetMap contributors (ODbL 1.0), partly via Overture Maps Foundation; extra buildings from Microsoft ML Buildings (ODbL).
