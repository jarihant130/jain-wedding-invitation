# Jain Wedding Invitation Website

A serene, luxury static wedding invitation website inspired by **Jain religious heritage** and the carved white Makrana marble architecture of Ranakpur and Dilwara temples.

## Features

- **Sacred Temple Door Welcome Gate:** Ornate carved jali doors with pulsing golden seam glow, counter-rotating mandala rings around a lotus crest, flickering brass diyas, drifting jasmine/rose petals & golden sparkles, and a radiant opening reveal.
- **Navkar Mantra Background Music & Interactive Sound Effects:** Streams *Navkar Mantra (Instrumental — Santoor, Shehnai & Sitar)* via the official YouTube IFrame API (`mHrVUBHBnLs`) with a graceful fallback link and optional `CUSTOM_AUDIO_URL` MP3 override in `script.js`. Includes crisp Web Audio UI sounds on book opening (page flip + ascending santoor chord), button clicks, silk tassel drag ticks, date scroll reveal fanfare, carousel card flicks, and RSVP confirmation chime—all controlled by the floating circular equalizer button.
- **Navkar Mantra & Family Blessings:** Full sacred *Navkar Mantra* in Devanagari with transliteration, translation, and family invitation text.
- **The Couple & Jain Guiding Values:** Custom watercolor portrait illustration, *Ratnatraya* (Right Faith, Knowledge, Conduct), and *Parasparopagraho Jivanam*.
- **Interactive Ashtamangala Gallery:** All eight auspicious Jain symbols (*Swastika*, *Shrivatsa*, *Nandyavarta*, *Vardhamanaka*, *Bhadrasana*, *Kalasha*, *Minayugala*, *Darpana*) rendered in antique gold line-art SVG with click-to-read blessings.
- **Ceremonies Timeline & Google Calendar:** Filterable by day (`All`, `Day 1`, `Day 2`) with one-click **+ Save to Google Calendar** links (IST timezone) plus `.ics` downloads for Apple/Outlook.
- **Google Maps & Auto-Synced Sattvic Hospitality:** Embedded Google Maps pin, **Open in Google Maps / Get Directions** links, pure Jain vegetarian dining (zero onion, garlic, or root vegetables), early sunset (*Chauvihar*) 5:30 PM seating, *Upvas* care, and **Travel & Attire Notes** that update automatically whenever `venueName` or `venueAddress` changes.
- **Single-Host WhatsApp RSVP (Read-Only Invitation):** Guests cannot edit any invitation details. Submitting the RSVP form generates a reference code, updates the local *Ashirwad* wall, previews the formatted message, and provides a one-tap **Send RSVP on WhatsApp** button (`https://wa.me/...`) plus a **Copy Message** fallback.

## Files

- `index.html` — Main web page
- `styles.css` — Responsive design system, animations, and print stylesheet
- `wedding.properties` — **Master properties file** (edit couple names, parents, dates, venue, WhatsApp number, music file, SFX toggle, reception, all 6 ceremonies, and starter blessings — auto-reflects on the hosted site!)
- `script.js` — Reads `wedding.properties` automatically, drives animations, audio/SFX engine, dynamic Travel/Maps sync, Google Calendar URLs, and WhatsApp RSVP logic
- `assets/` — Custom generated images (and where you upload your `.mp3` wedding track!)
- `standalone-invite.html` — Single self-contained offline snapshot with CSS, JS, and images inlined as base64
- `firebase.json`, `.firebaserc` — Firebase Hosting configuration and project ID placeholder
- `.github/workflows/` — GitHub Actions workflows for automatic live deploys on `main` and PR preview URLs

## How to Edit Everything (No Coding Needed!)

Open **`wedding.properties`** right on GitHub and click the pencil icon (Edit):

- **Host WhatsApp Number:** `hostWhatsAppNumber = 919685790871` (digits only with country code)
- **Couple, Parents, Dates & Scroll:** `groomFirst`, `brideFirst`, `dateRange`, `muhuratDayName`, `muhuratDayNumber`, `muhuratMonth`, `muhuratYear`, `muhuratTimeLabel`, `muhuratISO`, `rsvpDeadline`
- **Venue & Auto-Synced Travel/Maps:** Changing `venueName` or `venueAddress` automatically updates the Scroll venue, Reception venue, **Google Maps embed & Directions links**, **Copy Address**, **Google Calendar locations**, and **Travel & Attire Notes (By Air / By Rail)**.
- **Upload Your Own Wedding Music MP3:**
  1. Upload your `.mp3` file into the `assets/` folder on GitHub (e.g., `assets/navkar-mantra.mp3`).
  2. Set `backgroundMusicFile = assets/navkar-mantra.mp3` in `wedding.properties` and commit.
  3. If left blank (or if the file is missing), it automatically falls back to `youtubeFallbackId`.
- **Interactive Sound Effects:** Enabled independently (`enableInteractiveSounds = true`) — button clicks, tassel drag ticks, scroll reveal, and card swipes always play even when background music is muted. Set to `false` only if you want them completely off.
- **Master Feature Toggles (On/Off):** Flip any flag (`enableGuestGreeting`, `enableStoryTimeline`, `enablePhotoGallery`, `enableHashtagAlbum`, `enablePushpVarsha`, `enableCoupleQuiz`, `enableDressColorSwatches`, `enableOgPreview`, `enableHelpDesk`, `enableStayWeather`, `enableFaq`, `enableQrKeepsake`, `enableFamilySection`, `enableBalManuhar`, `enableUpiShagun`, `enableSharedBlessings`, `postWeddingMode`) between `true` and `false` right at the top of `wedding.properties`.
- **Optional Shagun / Jivdaya UPI & QR:** Set `upiId` (e.g., `name@okaxis`) in `wedding.properties` to auto-generate a scannable UPI QR and deep link, or upload your own QR screenshot to `assets/upi-qr.png` and set `upiQrImage = assets/upi-qr.png`. Set `enableUpiShagun = false` to hide completely.
- **Personalized Guest Greeting Link:** Append `?guest=Sharma+Parivar` to your live URL when sharing on WhatsApp!
- **All 6 Ceremonies & Reception:** Edit `reception*` and `event1*`–`event6*` lines directly.

> Note: `wedding.properties` loads automatically whenever the site is hosted on **Firebase Hosting**, **GitHub Pages**, or any HTTP server. Opening `standalone-invite.html` directly from your computer uses the built-in snapshot defaults.

## Auto-Deploy to Firebase Hosting (Free Spark Plan)

This repository is already pre-configured so **every push to `main` automatically updates your live Firebase site** once you connect a Firebase project. Until the two secrets below are added, the workflow safely skips deployment with no errors.

### 1. Create a Free Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Create a project** (free Spark plan is plenty).
2. Note your **Project ID** (e.g., `jain-wedding-12345`).
3. In the left sidebar, go to **Build → Hosting → Get started** to enable Firebase Hosting.

### 2. Connect GitHub Auto-Deploy (Choose Either Option)

**Option A — Quick CLI setup (recommended):**
Run inside your cloned repo:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting:github
```
When asked, use `.` as the public directory, say **No** to overwriting `index.html`, and let the CLI automatically generate your service account secret in GitHub.

**Option B — Manual setup in GitHub Settings:**
1. In **Firebase Console → Project settings → Service accounts**, click **Generate new private key** to download a JSON file.
2. In your GitHub repo, open **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `FIREBASE_PROJECT_ID` → your Firebase Project ID
   - `FIREBASE_SERVICE_ACCOUNT` → the entire contents of the downloaded JSON file
3. Update `.firebaserc` with your real Project ID (replace `YOUR_FIREBASE_PROJECT_ID`).
4. Push any change to `main` (or trigger **Actions → Deploy to Firebase Hosting on merge → Run workflow**) to publish live!

> **Alternative (Zero Setup):** You can also publish this exact repo directly with **GitHub Pages** (`Settings → Pages → Source: main / root`), which auto-deploys on every push with no secrets needed.

