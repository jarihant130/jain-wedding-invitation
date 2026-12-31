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

## How to Set Your Own WhatsApp Number

Open `script.js` and replace `HOST_WHATSAPP_NUMBER` near the top with your country code + phone number (digits only):

```js
const HOST_WHATSAPP_NUMBER = '919800000000';
```

To customize the couple's names, parents, dates, or venue, update `INVITATION_CONFIG` right below it in `script.js` and the matching text in `index.html`.
