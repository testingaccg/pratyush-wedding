# Architecture & Design Decisions — Sayanee & Pratyush Wedding Invitation

This document records **what was built, what was removed, why each decision was made, and how each subsystem works**, intended as a durable engineering and creative reference for any future conversation or update.

---

## 1. Product Identity & Creative Direction

- **Occasion:** Single-ceremony Bengali wedding (**Shubho Biye · শুভ বিবাহ**) for **Sayanee & Pratyush** (`S · P`, `#SayaneeWedsPratyush`, bride-first naming everywhere).
- **Invocation & Parents:** Top of hero displays `॥ শুভ বিবাহ ॥` alongside `ওঁ প্রজাপতয়ে নমঃ · Om Prajapataye Namah`; parents recorded in `WEDDING_DATA.couple` (`Mr. Subal Chandra Das & Mrs. Keya Das` and `Mr. Pinaki Bhowmik & Mrs. Nibedita Bhowmik`).
- **Date & Location:** `Tuesday, 16 February 2027`, `5:30 PM onwards` (`Shubh Muhurat: 5:30 PM onwards`), **Heera Garden**, `827, Tagore Park, E.M. Bypass, Kolkata – 700039` (`https://maps.app.goo.gl/zk1GRk73omtgCBjx8`).
- **Editorial Direction:** Handcrafted cotton-paper wedding editorial (*Biye Patro* aesthetic) pairing authentic Bengali motifs (*BengaliCoupleWatermark* *Bor–Kone*, *Alpona*, *Topor & Mukut*, *Shankha*, *Kulo & Pradip*, *Paan Pata*, *Sindoor*, *Tattwa Ilish*) with quiet luxury typography, tactile soundscapes, scannable venue QR, and zero backend dependencies.
- **Deployment Target:** Static bundle hosted on GitHub Pages under a subpath (`https://testingaccg.github.io/pratyush-wedding/`) via `.github/workflows/deploy.yml` on pushes to `main`.

---

## 2. Design System & Visual Tokens (`tailwind.config.js`, `src/index.css`, `index.html`)

### Color Palette (`tailwind.config.js`)
| Token | Hex | Purpose |
| :--- | :--- | :--- |
| `ivory` | `#FBF6EE` | Warm raw Tussar silk & handmade cotton paper canvas |
| `cream` | `#F2E7D8` | Warm sandalwood secondary cards and inset stages |
| `sindoor.DEFAULT` / `deep` / `bright` | `#8E141C` / `#5E0B10` / `#A81C24` | Royal Banarasi Altaa & Velvet Maroon ceremonial accent |
| `terracotta` | `#B54E2A` | Clay pradip / agni warm accent |
| `kansa.DEFAULT` / `light` / `muted` | `#B88A2E` / `#E4C77B` / `#735316` | Burnished Zari gold (`kansa.muted` ensures WCAG AA `>= 6.1:1` on ivory) |
| `indigoNight` | `#240B0E` | Velvet mahogany backdrop for modals and carousel |
| `ink` | `#261718` | Deep warm espresso charcoal body & card heading ink |

### Typography (`index.html` + `tailwind.config.js`)
- `font-script`: `'Great Vibes'` — Display couple names & personalised guest salutation.
- `font-serif`: `'Cormorant Garamond'` — Editorial headings, quotes, ritual titles, with subtle debossed letterpress `text-shadow` on `h2.font-serif` / `h3.font-serif`.
- `font-bengali`: `'Noto Serif Bengali'` — Native Bengali headers, *Om Prajapataye Namah*, ritual labels, and `বাংলা` toggle copy.
- `font-sans`: `'Manrope'` — Clean tracked uppercase labels, pills, countdown captions, and controls.

### Signature Textures & Frames (`src/index.css`, `src/App.jsx`)
- **Cotton Paper Grain (`.paper-grain`):** Inline SVG `<feTurbulence>` noise filter layered at `opacity: 0.032` with `mix-blend-mode: multiply` over the whole page (`pointer-events-none`).
- **Letterpress Borders (`.alpona-frame`, `.rajbari-frame`):** Nested double-hairline CSS `box-shadow` borders mimicking blind-debossed foil stationery.
- **Foil Sweep (`.foil-text`):** Hero names run a crimson-to-gold gradient shimmer (`foil-text-sweep`, 3 iterations, then rests cleanly in solid sindoor so the hero never causes visual fatigue).
- **Touch & Focus Discipline:** `future: { hoverOnlyWhenSupported: true }` in `tailwind.config.js` prevents sticky hover states on phones; global `:focus-visible` uses a `#C59B38` ring (`outline-offset: 3px`).

---

## 3. Major Architectural Decisions (What, Why & How)

### A. Single-Ceremony Scope, Hero Watermark & Navigation
- **What & Why:** Focused strictly on **one ceremony (`Shubho Biye`) in Kolkata**, putting **Sayanee's name first** everywhere (`Sayanee & Pratyush`, `S · P`, favicon `SP`). Replaced the previous palace-courtyard/candle illustration with a culturally authentic **Bengali Bor–Kone watermark** (`BengaliCoupleWatermark` in `src/components/BengaliMotifs.jsx`), removed the overlapping `floral-kalash` corner badge, and simplified the hero ribbon strip to display only `#SayaneeWedsPratyush`.
- **Ceremony Header & Venue Block (`src/components/SacredThreadEvents.jsx`):**
  - Displays the larger editorial tagline (`"One sacred evening, seven vows, and joyful celebration in Kolkata."`), `Save The Date (.ics)`, and `Keepsake Invite Pass` buttons (removed `Share` button, duplicate `Shankha Sound` button, `Attire` indicator, and ceremony prose list).
  - Features the red Date & Time banner (`"Tuesday, 16 February 2027 · 5:30 PM onwards"`, `Shubh Muhurat: 5:30 PM onwards`), followed by the `#venue` block for **Heera Garden** with **Get Directions**, **Add to Google Calendar**, and scannable `public/venue-qr.svg`.
- **Navigation (`src/components/Navbar.jsx`):** Keeps `Ceremony`, `Story`, `Venue` (with `MapPin` icon linking to `#venue`), and `EN / বাংলা` toggle; removed `Attire` and `Guide`.
- **Story & Quiz (`src/components/StoryGallery.jsx`, `src/components/CoupleQuiz.jsx`):**
  - 3 story chapters (`Where It Started` in Pondicherry, `The Proposal`, `A Story to Tell, A Moment to Cherish`) showing 1 thumbnail card each, opening an **images-only lightbox carousel** (`photos` arrays ready for real images).
  - 3 quiz questions covering the `16 February` wedding date, official `#SayaneeWedsPratyush` hashtag, and `Pondicherry` first meeting spot.

### B. Interactive Bengali Ceremony Moments (`src/components/BiyeRitualsInteractive.jsx`)
- **Focused 4-Ritual Lineup:** Kept only `Boron · বরণ`, `Shubho Drishti · শুভদৃষ্টি` (couple caricature with *Paan Pata* reveal, fixed `#2A2320` hair silhouette), `Khoi Daan · খই দান`, and `Sindoor Daan · সিঁদুরদান`.
- **Removed Stages:** Deleted `SaptapadiStage` and `KoriKhelaStage` tabs per the bride & groom's revision notes.

### C. Things To Know, Timings & Food (`src/components/GuestConcierge.jsx`)
- Removed `"Guest Concierge"` eyebrow label; kept **"Things To Know"** (`জেনে রাখার বিষয়`).
- **Revised Evening Flow:**
  1. `5:30 PM` — **Bor Jatri & Boron** (`বরযাত্রী ও বরণ`), noting Shubh Muhurat `5:30 PM onwards`
  2. `6:30 PM onwards` — **Shubho Drishti & Saat Paak** (`শুভদৃষ্টি ও সাতপাক`)
  3. `7:30 PM` — **Mala Bodol & Sindoor Daan** (`মালাবদল ও সিঁদুরদান`)
  4. `7:00 PM onwards` — **Feast** (English) / **প্রীতিভোজ** (Bengali)
- **Culinary Note:** Highlights **Veg & Non-Veg Bengali Feasts**, traditional Bengali delicacies, and the essence of Bengal winter with authentic **Nolen Gur** sweets.

### D. Unconditional Animation Policy (`MotionConfig reducedMotion="never"`)
- **How:** Wrapped `<App />` in `<MotionConfig reducedMotion="never">` (`src/App.jsx`) and removed `useReducedMotion()` suppression gates across `ShubhoDrishtiIntro.jsx`, `PetalButton.jsx`, `BengaliMotifs.jsx`, `AmbientCanvas.jsx`, and `src/index.css` so all animations run unconditionally on mobile battery-saver / browser reduced-motion settings.

### E. Self-Hosted Audio Engine & Original Shankha Sound (`src/utils/soundEngine.js`)
- **Relative URLs:** `./kudmayi.mp3` and `./shankha.mp3` resolved against `document.baseURI` for GitHub Pages subpath safety (`base: './'` in `vite.config.js`).
- **Original Shankha Conch (`playShankha`):** Plays `public/shankha.mp3` (Freesound #439477, CC BY-NC 3.0) for `4.2s` at `volume = 0.65`, then smoothly cross-fades out over `1.3s` (`5.5s` total) while restoring background music (`0.012 -> 0.04`), with `playShankhaSynth()` fallback.

### F. Bilingual Context & Zero-Backend Utilities
- **`LangContext.jsx`:** Live `EN / বাংলা` toggle across nav, hero greeting (`Dearest ...` <-> `প্রিয় ...`), headings, and feast card.
- **Guest Personalization & Exports:** `?guest=` / `?g=` / `?host` (`src/utils/guest.js`, `HostLinkMaker.jsx`), client-side PNG Keepsake Pass (`src/utils/passCanvas.js`), and `.ics` / Google Calendar exports (`src/utils/calendar.js`).

---

## 4. File Inventory & Change Summary

### Added Modules & Assets
- `public/kudmayi.mp3` — Self-hosted background soundtrack
- `public/shankha.mp3` — Original recorded *Shankh Naad* MP3 (CC BY-NC 3.0)
- `public/og-cover.png` — 1200x630 WhatsApp/OpenGraph social preview banner
- `public/venue-qr.svg` — Scannable Google Maps QR code for Heera Garden (`https://maps.app.goo.gl/zk1GRk73omtgCBjx8`)
- `src/context/LangContext.jsx` — Global `EN / বাংলা` context provider
- `src/components/BengaliMotifs.jsx` — `AlponaMandala`, `ToporMukutEmblem`, `BengaliCoupleWatermark`, `ShankhaIcon`
- `src/components/BiyeRitualsInteractive.jsx` — 4-stage interactive Bengali ceremony module
- `src/components/HostLinkMaker.jsx` — `?host` single & bulk personalized URL generator
- `src/utils/guest.js` — Sanitized `?guest=` / `?g=` / `?host` parser & URL builder

### Intentionally Removed
- `src/components/AttirePalette.jsx` — Removed `"Timeless Crimson & Heritage Gold"` / Attire section & nav link per meeting revision notes.
- `src/components/RsvpSection.jsx` & *Jora Maach Pond* — Removed earlier (RSVP feasibility noted as optional WhatsApp/form addition later).
- `SaptapadiStage` & `KoriKhelaStage` — Removed from `BiyeRitualsInteractive.jsx`.
- Hero `palace-courtyard` building/candle artwork, overlapping `floral-kalash` badge, ceremony card header/`Share`/`Shankha Sound` controls, `"Guest Concierge"` eyebrow label, and story lightbox text panel.
- `prefers-reduced-motion` suppression gates — Removed so all animations always run across devices.

---

## 5. Verification Status & Open Items Waiting on Couple

### Verification Notes
- Verified via `npm run build` (`vite build` exit `0`), validating `dist/` output including `dist/venue-qr.svg`, `dist/shankha.mp3`, `dist/kudmayi.mp3`, and `dist/og-cover.png`.
- Live browser visual/audio testing has not been re-run in this environment since Chrome DevTools MCP became unavailable after a session restart; verify QR scanning, mobile layout, and `shankha.mp3` audio on a physical phone.

### Remaining Inputs Pending From Couple
1. **Final Wedding Hashtag:** Currently set to `#SayaneeWedsPratyush` (notes say new hashtag ideas still coming).
2. **Pondicherry First-Met Year:** Quiz & "Where It Started" subtitle currently avoid guessing the year; add exact college year once shared.
3. **Real Story Photos (`gallery[].photos`):** College (2–5 photos), Proposal (1 photo), and Pre-wedding photos pending from Pratyush / Speaker 2.
4. **Pending Design Choices:**
   - Whether to remove the bottom crimson footer section (`src/App.jsx`).
   - Whether to remove the floating bottom-left `108` PetalButton or keep petal bursts without the `108` badge (`src/components/PetalButton.jsx`).
   - Whether to add `"Confirm your arrival"` WhatsApp/form RSVP later.

> **For Next Session:** Full breakdown of open doubts, unresolved toggles (`footer`, `108` PetalButton, RSVP options), awaited assets, and live device QA items is maintained in [`FUTURE_SESSION_NOTES.md`](./FUTURE_SESSION_NOTES.md).
