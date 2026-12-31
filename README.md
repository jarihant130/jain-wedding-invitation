# Jain Wedding Invitation Website

A serene, luxury static wedding invitation website inspired by **Jain religious heritage** and the carved white Makrana marble architecture of Ranakpur and Dilwara temples.

## Features

- **Sacred Temple Door Welcome Gate:** Ornate carved jali doors with pulsing golden seam glow, counter-rotating mandala rings around a lotus crest, flickering brass diyas, drifting jasmine/rose petals & golden sparkles, and a radiant opening reveal.
- **Auto-Starting Serene Temple Music:** Pure Web Audio API synthesis (no external MP3 files) combining a warm D–A–D tanpura drone, *Raag Bhupali* flute melody, courtyard echo, and soft brass temple bells—automatically starting when guests click **Open Invitation**, with a **Music On / Off** toggle and animated equalizer bars in the header.
- **Navkar Mantra & Family Blessings:** Full sacred *Navkar Mantra* in Devanagari with transliteration, translation, and family invitation text.
- **The Couple & Jain Guiding Values:** Custom watercolor portrait illustration, *Ratnatraya* (Right Faith, Knowledge, Conduct), and *Parasparopagraho Jivanam*.
- **Interactive Ashtamangala Gallery:** All eight auspicious Jain symbols (*Swastika*, *Shrivatsa*, *Nandyavarta*, *Vardhamanaka*, *Bhadrasana*, *Kalasha*, *Minayugala*, *Darpana*) rendered in antique gold line-art SVG with click-to-read blessings.
- **Ceremonies Timeline & Calendar Invites:** Filterable by day (`All`, `Day 1`, `Day 2`) with `.ics` calendar file download buttons.
- **Sattvic Jain Hospitality:** Highlights 100% pure Jain vegetarian dining (zero onion, garlic, or root vegetables), early sunset (*Chauvihar*) 5:30 PM seating, and *Upvas* arrangements.
- **Single-Host WhatsApp RSVP (Read-Only Invitation):** Guests cannot edit any invitation details. Submitting the RSVP form generates a reference code, updates the local *Ashirwad* wall, previews the formatted message, and provides a one-tap **Send RSVP on WhatsApp** button (`https://wa.me/...`) plus a **Copy Message** fallback.

## Files

- `index.html` — Main web page
- `styles.css` — Responsive design system, animations, and print stylesheet
- `script.js` — Fixed invitation config, `HOST_WHATSAPP_NUMBER`, animations, audio engine, and WhatsApp RSVP logic
- `assets/` — Custom generated temple archway, lotus crest, couple watercolor, and mandap venue artwork
- `standalone-invite.html` — Single self-contained HTML file with CSS, JS, and images inlined as base64
- `firebase.json`, `.firebaserc` — Firebase Hosting configuration and project ID placeholder
- `.github/workflows/` — GitHub Actions workflows for automatic live deploys on `main` and PR preview URLs

## How to Set Your Own WhatsApp Number

Open `script.js` and replace `HOST_WHATSAPP_NUMBER` near the top with your country code + phone number (digits only):

```js
const HOST_WHATSAPP_NUMBER = '919800000000';
```

To customize the couple's names, parents, dates, or venue, update `INVITATION_CONFIG` right below it in `script.js` and the matching text in `index.html`.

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

