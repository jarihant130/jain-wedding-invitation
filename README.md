# Arihant & Mohini — Jain Wedding Invitation Website

A luxury, interactive static wedding invitation website celebrating **Arihant Jain & Mohini Jain**, designed with **authentic Jain religious heritage**, royal crimson/blush/ivory/antique-gold stationery aesthetics, and rich handcrafted animations.

- **Live Website (GitHub Pages):** https://jarihant130.github.io/jain-wedding-invitation/
- **Personalized Guest Link Example:** `https://jarihant130.github.io/jain-wedding-invitation/?guest=Sharma+Parivar`

> Every edit you commit to `main` — especially in **`wedding.properties`** or **`assets/`** — updates the live website automatically within ~30–60 seconds!

---

## Features

- **3D Flipping Royal Crimson Book Cover:** Interactive hardcover book with golden light-ray bloom, mandala crest, flickering brass diyas, ambient blush/gold bokeh & drifting petals, and a personalized guest greeting pill (`?guest=...`).
- **Instant English ↔ हिंदी Language Converter:** Synced `EN | हिंदी` toggle on both the book cover and top navbar. Translates the entire invitation with zero reload, remembers each guest's choice, and preserves custom values from `wedding.properties`.
- **Interactive "Pull to Reveal" Date Scroll:** Drag the silk tassel down (or tap it) to unroll the Shubh Muhurat parchment scroll with confetti burst, live countdown timer, and one-click **Add to Google Calendar** (`Asia/Kolkata`).
- **Post-Wedding "Thank You" Mode:** One switch (`postWeddingMode = true`) replaces the countdown with a royal crimson **Thank You** banner featuring links to your wedding album and film.
- **Background Music + Independent Interactive Soundtrack:**
  - Streams your uploaded `.mp3` from `assets/` (or falls back automatically to *Navkar Mantra Instrumental — Santoor, Shehnai & Sitar* via the official YouTube IFrame API, `mHrVUBHBnLs`).
  - Bottom-right circular equalizer button mutes/unmutes **only the background music**.
  - Crisp Web Audio UI sound effects (book open sweep + santoor flourish, button clicks, rising-pitch tassel drag ticks, scroll reveal chord, carousel flicks, RSVP chime) stay **enabled independently even when music is muted** (configurable via `enableInteractiveSounds`).
- **Navkar Mantra & Interactive Ashtamangala:** Full sacred *Navkar Mantra*, *Tattvartha Sutra* quote, and all 8 auspicious Jain symbols (*Swastika*, *Shrivatsa*, *Nandyavarta*, *Vardhamanaka*, *Bhadrasana*, *Kalasha*, *Minayugala*, *Darpana*) with English & Hindi blessings.
- **Our Journey Timeline (`हमारी कहानी`):** 4 milestone chapters connected by an animated antique-gold timeline spine and diamond nodes.
- **Photo Gallery & Lightbox (`यादों की झलक`) + Hashtag Card:** Alternating tilted Polaroid museum-print frames with click-to-zoom lightbox (`Escape` / backdrop close), copyable wedding hashtag (`#ArihantWedsMohini`), and shared album link.
- **3D Coverflow Festivities Carousel & Grand Reception:** 6 color-coded Jain ceremony cards + full-width Royal Crimson **Grand Reception / Swamivatsalya** card, each with clickable **outfit color palette swatches**, **+ Google Calendar** button, and `.ics` download.
- **Google Maps & Auto-Synced Sattvic Hospitality:** Embedded Google Maps pin, **Get Directions**, **Copy Address**, pure Jain vegetarian kitchen details (zero onion, garlic, or root vegetables; early sunset *Chauvihar* seating; *Upvas* care), **Stay & Weather** notes, **Guest Help Desk** (one-tap Call & WhatsApp), and **FAQ Accordion**. Changing `venueName` or `venueAddress` automatically updates Maps, Calendar locations, and *By Air / By Rail* travel notes.
- **Full Family Details & Bal Manuhar (Kids' Corner):** 4 royal *Parivar* cards (`Var Paksh`, `Vadhu Paksh`, `Darshnabhilashi & Naniyal`, `Swagat Karta & Vineet`) plus playful Hindi/Hinglish/English speech-bubble kids' quotes with twinkling stars.
- **Single-Host WhatsApp RSVP (Read-Only Invitation):** Guests cannot edit any invitation details. Submitting the form generates a reference code, previews the formatted RSVP, and gives a one-tap **Send RSVP on WhatsApp** button (`https://wa.me/919685790871`) + **Copy Message**.
- **Shared Live Ashirwad Wall (Optional):** Local storage by default, or connect the included free Google Sheets Apps Script (`google-sheets-ashirwad-wall.gs`) so all guests see each other's wishes in real time.
- **Optional Shagun / Jivdaya (UPI & QR):** Graceful optional section below RSVP with copyable UPI ID, optional amount chips (`Any`, `₹501`, `₹1,100`, `₹2,100`, `₹5,100`), live auto-generated UPI QR or uploaded `assets/upi-qr.png`, and one-tap `upi://pay` app link.
- **Rich WhatsApp Link Preview & Printable QR Keepsake:** Bespoke `1200×630` Open Graph preview card (`assets/og-preview.jpg`) plus scannable QR code (`assets/invite-qr.png`) in the footer/print view.
- **Luxury Motion Choreography:** Self-drawing SVG lotus dividers, cotton-paper texture & rotating mandala watermarks, active navbar underline spy, staggered silk card entrances, scroll-linked parallax, metallic foil button sheen, breathing **Pushp Varsha** flower shower button, and touch/click gold dust sparkles (respecting `prefers-reduced-motion`).

---

## Project Files

| File / Folder | Purpose |
| :--- | :--- |
| **`wedding.properties`** | **Master control file** — edit names, family details, dates, venue, WhatsApp number, music file, UPI ID, quotes, ceremonies, and toggle every feature `true`/`false`. |
| `index.html` | Main web page structure & Open Graph preview tags |
| `styles.css` | Royal blush/ivory/crimson/gold design system, responsive layouts, animations & print CSS |
| `script.js` | Live `wedding.properties` loader, `EN`/`हिंदी` engine, audio/SFX separation, dynamic Maps/Travel/Calendar sync, interactive features & WhatsApp RSVP |
| `assets/` | Artwork (`couple-illustration.jpg`, `hero-archway.jpg`, `mandap-venue.jpg`, `lotus-crest.jpg`), `og-preview.jpg`, `invite-qr.png`, and where you upload your `.mp3` / `upi-qr.png` |
| `google-sheets-ashirwad-wall.gs` | Ready-to-paste free Google Sheets Apps Script backend for the Shared Live Ashirwad Wall |
| `standalone-invite.html` | Self-contained single-file offline snapshot (CSS, JS & assets inlined as base64) |
| `firebase.json`, `.firebaserc` | Optional Firebase Hosting configuration with `no-cache` headers for `wedding.properties` |
| `.github/workflows/` | Optional GitHub Actions workflows for automatic Firebase Hosting deploys (safely skip until secrets are added) |

---

## How to Customize Everything (No Coding Needed)

Open **`wedding.properties`** on GitHub and click the **pencil icon (Edit)**. Change any value after `=` and click **Commit changes**.

### 1. Master Feature Toggles (Section 0 of `wedding.properties`)

Flip any flag between `true` (show) and `false` (hide):

| Toggle Flag | Default | Controls |
| :--- | :---: | :--- |
| `enableGuestGreeting` | `true` | Personalized `?guest=...` greeting pill on book cover & hero arch |
| `enableStoryTimeline` | `true` | **Our Journey · हमारी कहानी** timeline |
| `enablePhotoGallery` | `true` | Polaroid **Photo Gallery** + zoom lightbox |
| `enableHashtagAlbum` | `true` | Wedding hashtag copy card & shared photo album link |
| `enablePushpVarsha` | `true` | Interactive **Send Blessings · पुष्प वर्षा** petal burst & counter |
| `enableCoupleQuiz` | `true` | 4-question **How Well Do You Know Us?** mini-quiz |
| `enableDressColorSwatches` | `true` | Clickable outfit color palette circles on ceremony & reception cards |
| `enableOgPreview` | `true` | Rich WhatsApp preview card meta tags (`assets/og-preview.jpg`) |
| `enableHelpDesk` | `true` | Coordinator cards with Call & WhatsApp buttons |
| `enableStayWeather` | `true` | Recommended hotels + weather & packing tips |
| `enableFaq` | `true` | Collapsible FAQ accordion |
| `enableQrKeepsake` | `true` | Scannable footer QR code card |
| `enableFamilySection` | `true` | Full Family Details section & `Family` navbar link |
| `enableBalManuhar` | `true` | Kids' Corner quotes |
| `enableUpiShagun` | `true` | Optional Shagun / Jivdaya UPI & QR section + RSVP afar nudge |
| `enableSparkleTrail` | `true` | Touch / click gold dust sparkle burst |
| `enableParallaxMotion` | `true` | Subtle scroll-linked parallax on Hero photo & bell garlands |
| `enableAmbientPetals` | `true` | Drifting ambient rose petals & golden flecks canvas |
| `enableInteractiveSounds` | `true` | Independent click/drag/reveal UI sounds (plays even if music is muted) |
| `enableSharedBlessings` | `false` | Live shared Ashirwad Wall via Google Sheets / REST endpoint |
| `postWeddingMode` | `false` | Switches countdown into the post-wedding **Thank You** banner |

### 2. Upload Your Own Wedding Music MP3
1. Open the **`assets/`** folder on GitHub → **Add file → Upload files**.
2. Upload your `.mp3` file (avoid spaces in the filename, e.g., `navkar-mantra.mp3`).
3. In `wedding.properties`, set:
   ```properties
   backgroundMusicFile = assets/navkar-mantra.mp3
   ```
4. Commit — if left blank or unavailable, the site automatically falls back to `youtubeFallbackId`.

### 3. Activate Optional Shagun / Jivdaya UPI
In `wedding.properties`, either:
- Replace `YOUR_UPI_ID@upi` with your real UPI ID (auto-generates a live scannable UPI QR and app link), **and/or**
- Upload your GPay/PhonePe/Paytm QR screenshot as `assets/upi-qr.png` and set `upiQrImage = assets/upi-qr.png`.
- Or set `enableUpiShagun = false` to hide it completely.

### 4. Turn On the Free Shared Live Ashirwad Wall
1. Create a Google Sheet with Row 1 headers: `timestamp | name | relation | message`.
2. Open **Extensions → Apps Script**, paste **`google-sheets-ashirwad-wall.gs`**, and click **Save**.
3. Click **Deploy → New deployment → Web app** (*Execute as:* **Me**, *Who has access:* **Anyone**) and copy the `/exec` URL.
4. In `wedding.properties`, set:
   ```properties
   enableSharedBlessings = true
   sharedBlessingsEndpoint = https://script.google.com/macros/s/YOUR_ID/exec
   ```

### 5. Activate Post-Wedding "Thank You" Mode
After the wedding, update `wedding.properties`:
```properties
postWeddingMode = true
postWeddingTitle = Happily Married · Thank You!
postWeddingMessage = Your custom thank-you note here
weddingAlbumURL = https://your-google-photos-link
weddingFilmURL = https://your-youtube-video-link
```

### 6. Personalized Guest Links & WhatsApp Link Previews
- Send `https://jarihant130.github.io/jain-wedding-invitation/?guest=Amit+Ji+and+Family` to greet each family personally on the cover and hero arch.
- WhatsApp's link crawler reads the static `<title>`, `<meta name="description">`, and `<meta property="og:...">` tags directly from `index.html` (without running JS), so update those tags in `index.html` whenever you finalize couple names or date details.

> **Note:** Live reading of `wedding.properties` requires HTTP/HTTPS hosting (GitHub Pages, Firebase Hosting, or a local server). Opening `standalone-invite.html` offline (`file://`) uses the built-in snapshot defaults.

---

## Hosting & Deployment

### GitHub Pages (Active — Zero Setup)
This repository is already live on **GitHub Pages** (`main` branch, `/` root):
- **Live URL:** https://jarihant130.github.io/jain-wedding-invitation/
- To find it anytime on GitHub: open **Settings → Pages** (top banner: *"Your site is live at..."*).
- Tip: Click the gear icon next to **About** on the repo homepage and check **"Use your GitHub Pages website"** to pin the link on your repo's front page.

### Optional: Auto-Deploy to Firebase Hosting (Free Spark Plan)
This repo also includes `firebase.json`, `.firebaserc`, and `.github/workflows/` ready for Firebase Hosting. Until secrets are added, the GitHub Actions workflow safely skips deployment with zero errors.
1. Create a free Spark project in the [Firebase Console](https://console.firebase.google.com/) and enable **Hosting**.
2. Replace `YOUR_FIREBASE_PROJECT_ID` in `.firebaserc` with your real Project ID.
3. Add GitHub Actions secrets (**Settings → Secrets and variables → Actions**):
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_SERVICE_ACCOUNT` (service account JSON from Firebase Console → Project settings → Service accounts)
   *(Or run `firebase init hosting:github` via Firebase CLI.)*
4. Push to `main` to deploy automatically.
