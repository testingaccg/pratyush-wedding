# Future Session Notes — Open Questions, Doubts & Pending Inputs

Use this file at the start of any future conversation to immediately see **what decisions remain open**, **what real-world assets/details are still awaited from Sayanee & Pratyush**, and **how to implement each option cleanly without re-investigating the codebase**.

---

## 1. Unresolved / Unclear Design Decisions (Left Untouched)

### A. Bottom Crimson Footer Section (`src/App.jsx`, lines 85–122)
- **Context from meeting notes:** *"Remove the bottom red section"* (User noted: *"2 not sure leave it"*).
- **Current State:** Still kept at the bottom of `src/App.jsx` displaying `S · P` `<CoutureCrest />` (clicking glides the *Tattwa Ilish* Easter egg + petal burst), `Sayanee & Pratyush`, `সায়নী ও প্রত্যূষ`, and `16 February 2027 · Kolkata · Made with love`.
- **When decided:**
  - **If removing:** Delete the `<footer>...</footer>`, `tattwaKey` state, `launchTattwa`, and `<CoutureCrest />` import in `src/App.jsx` (and remove `.tattwa-glide` CSS if unused).
  - **If keeping/simplifying:** Leave as-is or trim height/Easter egg.

### B. Floating `108` Petal Shower Button (`src/components/PetalButton.jsx`)
- **Context from meeting notes:** *"An unexplained counter (108, 109) increases on each click; it may be an outdated version, to be checked with the designer"* & *"Check with Akash about the 108/109 counter and the random icon"*.
- **Clarification:** This is the floating bottom-left **Shiuli flower & rose petal** button (`PetalButton.jsx`). It initializes `blessings` to auspicious `108` and increments locally on click while triggering `wedding-petal-burst`.
- **Options when confirmed:**
  1. **Keep petal burst, hide the `108` badge:** Remove `<span ...>{blessings}</span>` inside `PetalButton.jsx` so guests just see the Shiuli icon + petal shower with no mysterious counter.
  2. **Remove entirely:** Remove `<PetalButton />` from `src/App.jsx` (note `AmbientCanvas.jsx` ambient floating petals remain intact).
  3. **Keep as-is:** No action needed.

### C. `"Confirm Your Arrival"` RSVP Feature (`src/components/SacredThreadEvents.jsx` / `src/components/HostLinkMaker.jsx`)
- **Context from meeting notes:**
  - Speaker 2 proposed a `"Confirm your arrival"` button sending confirmations to whoever shared the invite.
  - Pratyush noted RSVP requires either SMS/email/database or one fixed number rather than auto-routing to arbitrary forwarders.
- **Technical Feasibility (No Backend Required):**
  - **Option A — Per-Sender WhatsApp Routing (`?wa=` / `?from=`):** Update `src/utils/guest.js` and `HostLinkMaker.jsx` so Sayanee, Pratyush, or family members generate links with their own WhatsApp number (`?guest=...&wa=91...`). Tapping **"Confirm Your Arrival"** opens WhatsApp pre-filled to that sender's number (falling back to a default primary number if opened without `?wa=`).
  - **Option B — Single Centralized Google Form / Sheet:** Link **"Confirm Your Arrival"** to a shared Google Form or lightweight modal submitting directly to one Google Apps Script / Sheet endpoint so both families see all RSVPs in one table regardless of who forwarded the link.

### D. "Red Save the Date Block" & Hero Ribbon Placement (`src/components/HeroSection.jsx`, `src/components/SacredThreadEvents.jsx`)
- **Context:** Notes requested both *"Keep only the hashtag here"* in Hero and *"Red Save the date block should read: Save the date: Tuesday, 16 May [corrected to February] 2027, 7:00 PM onwards"*.
- **Current State:**
  - The crimson divider ribbon at the bottom of `HeroSection.jsx` shows **only** `#SayaneeWedsPratyush`.
  - The red `.alpona-frame` banner at the top of the Ceremony card in `SacredThreadEvents.jsx` shows **`Save the Date: Tuesday, 16 February 2027, 7:00 PM onwards`** + **`Shubh Muhurat: 5:30 – 5:45 PM`**.
- **Check:** Confirm visually with Pratyush & Sayanee whether they want that red Save the Date banner kept at the top of the Ceremony card or styled differently.

### E. Hero Right-Frame Watermark Preference (`src/components/BengaliMotifs.jsx`, `src/components/HeroSection.jsx`)
- **Current State:** `BengaliCoupleWatermark` renders a Bengali *Bor–Kone* couple illustration in *Topor* & *Mukut* framed by an *Alpona* lotus halo (replacing the old building/candle art).
- **Check:** Meeting notes mentioned *"watermark of a Bengali boy and girl or a topor mukut"*. Confirm whether they love the `BengaliCoupleWatermark` *Bor–Kone* illustration or prefer a minimal *Topor–Mukut* emblem-only graphic.

---

## 2. Pending Content & Assets Awaited From Sayanee & Pratyush

1. **Final Wedding Hashtag:**
   - Currently set to temporary `#SayaneeWedsPratyush` (`src/data/weddingData.js`, `index.html`). Update `WEDDING_DATA.couple.hashtag`, `quiz[1]`, `concierge[0]`, `index.html`, and regenerate `public/og-cover.png` once finalized.
2. **Pondicherry First-Met Year (`src/data/weddingData.js`):**
   - Required for the `"Where It Started"` caption (`gallery[0].subtitle`) and Quiz Q3 (`quiz[2]` — *"Which year and where the couple first met?"*).
   - Currently Q3 asks only *"Where did Sayanee & Pratyush first meet?"* (`Pondicherry`) so nothing displays an unconfirmed year. Update both `gallery[0].subtitle` and `quiz[2]` once the year is shared.
3. **Real Story Photos (`src/data/weddingData.js` -> `gallery[].photos`):**
   - `01 · Where It Started` (Pondicherry college): **2 to 5 photos** needed from Pratyush.
   - `02 · The Proposal`: **1 photo** needed from Speaker 2 / Sayanee.
   - `03 · A Story to Tell, A Moment to Cherish` (Pre-Wedding): **pre-wedding photos** needed from Pratyush + optional reference invite layout if custom photo ordering/styling is requested.
   - Add files under `public/photos/...` and list them as `photos: ['./photos/...']` inside each `gallery` item in `src/data/weddingData.js`.
4. **Bengali Copy & Placeholder Contact Check (`src/data/weddingData.js`):**
   - Confirm exact Bengali spellings (`সায়নী ও প্রত্যূষ`, `ওঁ প্রজাপতয়ে নমঃ`).
   - Update or clear dummy `whatsappNumber: '919876543210'` (line 16).

---

## 3. Live Device QA Checklist Before Final Sharing

- [ ] Scan `public/venue-qr.svg` with a real phone camera (`Heera Garden` Maps URL `https://maps.app.goo.gl/zk1GRk73omtgCBjx8`).
- [ ] Play `Shankha` button in Hero and verify 5.5s fade-out alongside `kudmayi.mp3` ducking on iOS Safari & Android Chrome.
- [ ] Open `StoryGallery` lightbox carousel on mobile, verify horizontal swipe & arrow controls after real `photos` are added.
- [ ] Share the live GitHub Pages URL on WhatsApp to verify the regenerated `public/og-cover.png` renders **Sayanee & Pratyush** cleanly.
