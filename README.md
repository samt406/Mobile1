
# TY-Radio (Responsive)

Mobile-first, accessible, and fast static site for TY Radio. Drop your content into `index.html`, set your stream URL in the `<audio>` tag, and publish via GitHub Pages.

## Quick start
1. Edit `index.html`: replace logo, copy your content.
2. Set your audio stream URL in the `Live Stream` section.
3. (Optional) Edit `schedule.json` for the weekly schedule.
4. Commit & push to `main`. GitHub Pages will auto-update.

## Structure
- `index.html` — main page
- `styles.css` — responsive styles (CSS Grid/Flexbox)
- `script.js` — menu toggle + schedule rendering
- `assets/logo.svg` — placeholder logo (replace with your own)
- `schedule.json` — sample schedule data

## Notes
- Uses system font stack (no external fonts) for speed.
- Image and media elements are responsive by default.
- Works on iOS/Android. Autoplay is disabled on mobile; user must tap Play.
