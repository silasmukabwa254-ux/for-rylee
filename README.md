# For Rylee — A Special Surprise

A responsive, minimalist luxury personal keepsake crafted with pure HTML5, CSS3, and modular Vanilla JavaScript—zero build steps required for direct deployment to **GitHub Pages**.

---

## 1. Media File Paths (`assets/`)

Drop or replace media files directly inside the `assets/` folders using these exact filenames:

### Photos (`assets/photos/`)
- `assets/photos/photo-1.jpg` through `assets/photos/photo-12.jpg` — **All 12 photos of Rylee are placed and active.**

### Videos (`assets/videos/`)
- `assets/videos/video-1.mp4` — Rylee gallery clip 1
- `assets/videos/video-2.mp4` — Rylee gallery clip 2
- `assets/videos/video-3.mp4` — Rylee gallery clip 3
- `assets/videos/personal-message.mp4` — **Featured Spotlight Tribute** (*"A Personal Message For You"* at the bottom of the gallery — reserved exclusively for your own recorded video message)
- *(Optional)* `assets/videos/video-4.mp4` is also saved in `assets/videos/` and can be enabled by uncommenting its block in `js/media-data.js`.

### Soundtrack (`assets/audio/`)
- `assets/audio/background.mp3` — **"Jesus Glow — Abe Parker"** (already staged; fades in softly when Rylee taps **"Tap to Open Your Gift"** and automatically pauses/resumes whenever a gallery video plays).

---

## 2. Customizing Captions, Letters & Prayers

No HTML edits are needed to personalize text:

- **Photo & Video Titles / Captions:** Edit `MEMORIES_DATA` in [`js/media-data.js`](js/media-data.js).
- **"Things I Admire About You" Deck (10 Cards):** Edit `ADMIRE_CARDS` in [`js/letters-data.js`](js/letters-data.js).
- **"Open When..." Letters (6 Envelopes):** Edit `OPEN_WHEN_LETTERS` in [`js/letters-data.js`](js/letters-data.js).
- **Scripture & Prayer Jar (12 Blessings):** Edit `BLESSINGS_JAR` in [`js/letters-data.js`](js/letters-data.js).
- **Gold Foil Scratch-Card Promise:** Edit `SCRATCH_PROMISE_DATA` in [`js/letters-data.js`](js/letters-data.js).
- **Direct WhatsApp Quick-Reply Number:** Set `const SILAS_WHATSAPP_NUMBER = '254...';` (digits only, with country code) near the top of [`js/app.js`](js/app.js).

---

## 3. Local Preview & GitHub Pages Deployment

### Local Preview (Windows PowerShell)
```powershell
npx.cmd --yes serve "C:\Users\Owner\.gemini\antigravity\scratch\rylee-boxing-day-gift" -l 8080
```
Then open `http://localhost:8080` in your browser (or open `index.html` directly).

### Updating GitHub Pages
Whenever you add `assets/videos/personal-message.mp4` (and set `awaitingUpload: false` on that entry in `js/media-data.js`) or edit any copy, push to `main`:
```powershell
cd "C:\Users\Owner\.gemini\antigravity\scratch\rylee-boxing-day-gift"
git add -A
git commit -m "Update personal keepsake for Rylee"
git push origin main
```
