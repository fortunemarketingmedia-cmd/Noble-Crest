# Noble Crest — Client Content Mapping Report (Phase 1)

Generated from: `WhatsApp Chat - NOBELCREST PROPERTIES LLP X Fortune` (client folder, read-only, untouched)
Target: `Noble Crest/react-app` (Vite + React site)

**No website files have been changed and no assets have been copied. This is analysis only.**

---

## 0. Source material inventory

- **130 items** in the client folder: 68 images, 28 videos, 32 documents (pdf/docx/pptx), 1 chat export (`_chat.txt`), 1 `.DS_Store` (ignored).
- Subfolders found (all Google-Drive-downloaded, project-labelled): `AURELIA Images/`, `AURELIA LOGO/`, `Logo/`, `VTP code name neverbefore/`, `Villas in the Sky Reference Images/`.
- Chat spans **22 Oct 2026 → 2 Dec 2026**. The actual project-content dump happens in three bursts: 18 Nov (Godrej/Kumar/Evolvus as documents only), 23 Nov 12:27pm–2:19pm (the big photo/video/brochure dump, project‑by‑project, separated by the client typing "Next"), and no further project content after that (24 Nov onward is just "when does the site go live" chatter — ignored).
- The client's own message structure (numbered "1st Project" … "5th Project", then named headers like `*Trump Towers*`, `*Yoo Villa*`, `*57 Avenue*`, `*The One*`) was used as the primary project-boundary signal, cross-checked with file-name labels, timestamps and document content.

### Website analysis summary
- Stack: Vite + React (`react-app/`), React Router pages per category.
- **`src/data/config.js` → `export const PROJECTS = []` is currently empty.** No client project exists on the site yet — nothing to "update", everything is a fresh add.
- All imagery currently on the site (`src/data/images.js`) is **generic Unsplash stock** — none of it is project-specific, so there's nothing project-specific to replace, only to add.
- Project category axes are `propertyType` (`residential` | `commercial`) and `requirement` (`sale` | `rent` | `lease`) — see `src/pages/projectCategories.js`. **Every one of the client's 14 projects is a residential apartment/villa marketed for sale** by its developer, so all of them map to `propertyType: 'residential'`, `requirement: 'sale'`. The Commercial/Rent/Lease category pages will stay empty (as now) — nothing in the client content belongs there.
- `ProjectDetail.jsx` (the per-project page) currently only supports **one hero image + a text overview + a facts key/value list + a features bullet list**. It has **no gallery, no video player, and no floor-plan/download section**. To deliver what the client asked for (ordered photo gallery, lazy-loaded images, compressed video with poster, floor-plan downloads) this component and the `PROJECTS` data shape will need to be extended in Phase 2 — see §6.
- No existing placeholder/dummy project content needs removing — the array is empty.

---

## 1. Projects identified (14)

| # | Project | Developer | Location | Status |
|---|---|---|---|---|
| 1 | Godrej Ivara | Godrej Properties | Kharadi, Pune | Pre-Launch |
| 2 | VTP Aurelia | VTP Realty | New Kharadi, Pune | Ongoing/Launch |
| 3 | Codename NeverBefore ("Villas in the Sky") | VTP Realty | Unconfirmed (East/West Pune) | Upcoming teaser |
| 4 | Kumar 47 East | Kumar Realty | Mundhwa, Pune | Ongoing (Wing B/C) |
| 5 | Majestique Evolvus | Majestique Landmarks | Central Kharadi, Pune | Launch / Token open |
| 6 | Trump Towers Pune | Panchshil Realty | Kalyani Nagar, Pune | Ready to Move |
| 7 | Yoo Villas | Panchshil Realty (Yoo-branded) | Kharadi, Pune | Ongoing |
| 8 | Yoo Pune | Panchshil Realty (Yoo-branded) | Magarpatta, Pune | Ready to Move |
| 9 | 57 Avenue | Panchshil Realty | Pune (location tbc) | Under construction |
| 10 | Riverdale Grand | Duville Estates | Kharadi, Pune | Under construction |
| 11 | Duville Avira | Duville Estates | Mundhwa, Pune | Launched, RERA registered |
| 12 | Mahindra Ivylush | Mahindra Lifespace | Wagholi, Pune | Under construction (phase-wise) |
| 13 | Nyati Evoque | Nyati Group | Kalyani Nagar, Pune | Under construction |
| 14a | The One at Purva Atmosphere | Puravankara | Keshav Nagar, Pune | New launch / pre-launch |
| 14b | Purva Emerald Bay | Puravankara | Unconfirmed | Unknown (almost no content) |

---

## 2. Per-project detail

### 1. Godrej Ivara — Kharadi, Pune
- **Developer:** Godrej Properties · **Type:** Premium residential apartments · **Status:** Pre-launch
- **Configs/Pricing:** 2 BHK 730 sqft ₹1.27Cr · 3 BHK 890/975/1105/1230 sqft ₹1.58–2.48Cr · 4 BHK 1580 sqft ₹3.08Cr
- **Token:** ₹2,00,000 · **Land:** 12.8 acres, 11 towers, 6 acres green space
- **Amenities:** 1,00,000 sqft clubhouse, 10,000 sqft gym, 20,000 sqft co-working, café, oval sports ground, indoor sports arena, lagoon pool
- **Possession:** RERA-listed Aug 2032 · **RERA:** not stated in the PDF excerpt reviewed (check full 60-page brochure)
- **Category:** Residential / Sale
- **Images:** none sent (no photos/renders in chat)
- **Videos:** none
- **Documents:** `00003032-GODREJ IVARA – KHARADI, PUNE.pdf` (9pg overview, used for the text above), `00003033-E Brochure_Godrej Ivara Kharadi Pune.pdf` (60pg full e-brochure)
- **Evidence:** explicit filename labels; "1st Project" marker in chat right before these two files.
- **Missing:** cover/gallery image, confirmed RERA number, exact possession-per-tower.

### 2. VTP Aurelia — New Kharadi, Pune
- **Developer:** VTP Realty · **Type:** Residential apartments (2/3 BHK, Simplex & Duplex)
- **Price:** ₹76 lakh – ₹1.35 Cr · **Towers:** 4 towers of 36 storeys · **Open space:** 70%
- **Location highlights:** 5 min from EON IT Park & WTC, next to BAIF Forest, Ryan International & VIBGYOR schools walking distance, 15 min to Pune Airport
- **Amenities:** large gym, 3-tier security, smart home automation, grand shopping boulevard
- **Category:** Residential / Sale
- **Images (18, cover marked):** `AURELIA Images/ELEVATION DAWN Lores.jpg` **(proposed cover — dusk elevation shot)**, `BIRD EYE 01 Lores.jpg`, `BIRD EYE 04 Lores.jpg`, `BIRD EYE NIGHT Lores.jpg`, `ELEVATION 02 NIGHT Lores.jpg`, `ELEVATION NIGHT Lores.jpg`, `GATE Lores.jpg`, `DRIVE WAY Lores.jpg`, `PODIUM ENTRY Lores.jpg`, `CLUB HOUSE DAY Lores.jpg`, `CLUB HOUSE Front Lores.jpg`, `CLUB HOUSE Lores.jpg`, `GYM CAM1 Lores.jpg`, `POOL 01 Lores.jpg`, `TENNIS Lores.jpg`, `AMPHITHEATER lORES.jpg`, `Open SEATING 02 Lores.jpg`, `HIGHSTREET 03 Lores.jpg`, `HIGHSTREET.jpg`
- **Logo assets:** `AURELIA LOGO/` (5 variants — VTP-Aurelia.png/.jpg, rose-gold and white-on-rose-gold variants) — for branding use only, not gallery photos.
- **Videos:** none
- **Documents:** `VTP AURELIA Training Document.docx` (source of the description above), `VTP Aurelia Flipchart - 2025-08-16.pdf` (generic VTP brand collateral, low unique content)
- **Evidence:** Drive folder names are literally "AURELIA Images"/"AURELIA LOGO"; training doc confirms project identity, location and pricing; this is one of the two Google Drive links the client labelled "2nd Project"/"3rd Project" in chat (18 Nov).
- **Note:** images are architectural renders ("Lores" = low-res proofs), not finished-site photography — fine for a pre-launch/ongoing project page, but genuinely low-resolution; check actual pixel dimensions before enlarging on the page.

### 3. Codename NeverBefore / "Villas in the Sky" — VTP Realty
- **Developer:** VTP Realty · **Type:** Ultra-luxury sky villas (private lift per home, double-height living, villa open on 3 sides)
- **Status:** Pre-launch teaser ("Never Seen. Never Heard.") — **no price, no confirmed BHK count, no confirmed address** in any material reviewed.
- **Category:** Residential / Sale (teaser/coming-soon)
- **Images:** `Codename - Never Before_Blissful Living.jpg` (root), `VTP Codename Never Before_Teaser 1 (1081 x 1350).jpg`, plus `Villas in the Sky Reference Images/` (12 files: `1.jpg`, `5.jpg`, `6.jpg`, `7.jpg`, `8.jpg`, `Villa in the Sky Ref 2 (1/2/3).png`, `Villa in the Sky Ref 3.jpg`, `Villa in the Sky Ref 4.jpg`, `Villas in the Sky Ref (1/2/3/4).jpeg`)
- **⚠️ Important caveat on the "Reference Images" folder:** the client's own internal training deck for this project explicitly states *"Images for representation purpose only"* for this kind of material. These 12 files are **mood-board / inspiration references the sales team uses internally**, not confirmed renders of the actual building. Recommend confirming with the client whether these are safe to publish as "indicative" images or should be held back until official renders exist.
- **Videos:** none
- **Documents:** `VTP code name neverbefore/` + `Logo/` (identical logo files, see Duplicates below), `CodenameNeverBefore - Training Deck For Internal Purpose - 2025-10-10 - East & West (1).pdf`
- **🚫 Do not publish this PDF or any page of it.** Its own footer repeats on every page: *"This document is for internal communication and training purpose only, not for circulation."* It was only used here to pull factual context, never to be linked/attached on the website.
- **Evidence:** this is the second of the two "2nd/3rd Project" Google Drive links from 18 Nov; folder names and logo filenames match exactly.
- **Missing:** location, RERA, pricing, configurations, launch date — effectively everything except the concept and amenities language. Recommend listing this as a low-detail "Coming Soon" teaser card rather than a full project page until the client supplies real facts.

### 4. Kumar 47 East — Mundhwa, Pune
- **Developer:** Kumar Realty (Kumar Properties) · **Address:** Magarpatta Rd, Somnath Nagar, Mundhwa Industrial Area, Pune 411036
- **Configs:** 1 BHK 689 sqft ~₹97L · 2 BHK 702/778 sqft ₹99L–1.10Cr
- **Construction:** earthquake-resistant, Aliform technology · **Clubhouse:** 10,000 sqft
- **Possession:** Wing B Dec 2027, Wing C Dec 2029 · **RERA:** PR1260002602575 (phase; overall possession per RERA listed as March 2030)
- **Rental benchmark (client note, internal use):** ~₹35–40K/month for a 2BHK — **do not publish**, this is an investment/rental talking point, not public listing info.
- **Category:** Residential / Sale
- **Images:** none sent directly; the 44.6MB sales-presenter `.pptx` almost certainly contains embedded renders — **optional Phase 2 step:** extract images from the pptx if the client doesn't supply standalone photos (flagged as a plan item, not done in Phase 1).
- **Videos:** none
- **Documents:** `00003039-KUMAR 47 EAST BY KUMAR REALTY ADS.docx`, `00003040-Kumar Realty_47 East_Sales Presenter_C2C_14 Oct 2026.pptx`, `00003041-2026.09.17 - B building - C wing - Typical floor plan (1).pdf`
- **Evidence:** "4th Project" marker in chat; explicit filenames.
- **Missing:** cover/gallery image, amenities confirmation, up-to-date pricing (docx says "indicative").

### 5. Majestique Evolvus — Central Kharadi, Pune
- **Developer:** Majestique Landmarks · **Type:** Premium 3/4 BHK · **Status:** Launch / token collection open
- **Land:** ~10 acres · **Structure:** 5-level parking + ground + 26 floors · **RERA:** P52100054253 · **Possession:** Dec 2029 (tentative)
- **Pricing:** 3 BHK 1,149–1,300 sqft ₹1.84–2.08Cr · 4 BHK (T11 tower) 1,565–1,715 sqft ₹2.58–2.83Cr
- **Amenities:** 70+ listed, 27,000 sqft clubhouse, 33,400 sqft landscaped garden, 850m jogging track
- **Category:** Residential / Sale
- **Images:** none sent directly; same note as Kumar 47 East — the 3 brochure PDFs likely contain extractable renders (optional Phase 2 step).
- **Videos:** none
- **Documents:** `00003043-Evolvus Brochure.pdf` (35pg), `00003044-Evolvus E - brochure.pdf` (18pg), `00003045-Evolvus Presenter.pdf` (21pg), `00003046-MAJESTIQUE EVOLVUS...pdf` (6pg overview, source of the text above)
- **Evidence:** "5th Project" marker in chat; explicit filenames.
- **Missing:** cover/gallery image.

### 6. Trump Towers Pune — Kalyani Nagar
- **Developer:** Panchshil Realty (Trump-branded) · **Type:** Ultra-luxury residences · **Status:** Ready to move in
- **Scale:** 2 towers, only 46 residences, one residence per floor, 5.5 BHK, private elevator access, 360° views
- **Interiors:** designed by Matteo Nunziati · **Price:** ₹17.20 Cr onwards
- **Category:** Residential / Sale
- **Images (cover marked):** `00003048-PHOTO-2026-11-23-12-27-52.jpg` **(proposed cover — exterior twin-tower shot, branded ad creative)**, `00003049-PHOTO-2026-11-23-12-27-53.jpg` (lobby/lounge interior)
- **Videos (all under 3 min, all kept):** `00003050` (34.7s), `00003051` (31.7s), `00003052` (25.7s), `00003053` (33.4s)
- **Documents:** `00003060-Trump Towers Presenter.pdf` (27pg)
- **Evidence:** explicit `*Trump Towers*` header in chat immediately following this media burst; full description text in the same message.
- **Note:** both images are polished branded ad creatives (logo + headline text baked into the JPEG), not plain photography — fine to use as-is, or crop to the inner photo if a cleaner look is wanted (Phase 2 decision).
- **Duplicates removed:** `00003054`/`00003055` (exact re-send of `048`/`049`) and `00003056`–`00003059` (exact re-send of `050`–`053`) — see §4.

### 7. Yoo Villas — Kharadi
- **Developer:** Panchshil Realty, Yoo-branded, designed by Kelly Hoppen · **Type:** Gated villa community
- **Scale:** 80 acres, only 191 villas, 8.5-acre central park, 55,000 sqft clubhouse
- **Configs:** V3 — 4.5 BHK, ~5,200 sqft carpet, ~6,700 sqft plot, ₹15 Cr++ · V2 — 5.5 BHK, ~9,500 sqft carpet, ~14,700 sqft plot, ₹35 Cr++
- **Category:** Residential / Sale
- **Images:** `00003070`, `00003071-PHOTO-2026-11-23-12-44-10.jpg`, `00003072-PHOTO-2026-11-23-12-44-11.jpg` (amenity/clubhouse renders)
- **Videos (all kept, none over 3 min):** `00003067` (34.7s), `00003068` (24.1s), `00003069` (34.6s), `00003073` (142.4s)
- **Documents:** `00003066-Yoovillas Brochure.pdf` (25pg)
- **Evidence:** `*Yoo Villa*` header immediately before this burst; filename "Yoovillas Brochure.pdf".
- **Note:** images are architectural renderings explicitly marked "for representative purposes only" in the source ad — present as renders/concept art, not finished photography.

### 8. Yoo Pune — Magarpatta
- **Developer:** Panchshil Realty (Yoo-branded) · **Status:** Ready to move in
- **Scale:** 17 acres, 6 towers, 19 floors, 228 units, 2 apartments/floor
- **Configs:** 4.5 BHK & 4.5 BHK + home theatre (double-height), carpet from 4,000 sqft, ₹12 Cr++
- **Amenities:** 5-acre preserved rainforest trail, adult+kids pool, Tattva spa (11 rooms), USP "India's 1st Yoo-branded residence"
- **Category:** Residential / Sale
- **Images:** `00003080` – `00003084` (5 photos, 12:44:53–12:44:56)
- **Videos (kept):** `00003078` (33.4s), `00003079` (46.1s)
- **Documents:** `00003077-yoopune Brochure.pdf` (35pg)
- **Evidence:** `*Yoo Pune*` header + full spec block immediately before this burst.

### 9. 57 Avenue
- **Developer:** Panchshil Realty · **Land:** 6.5 acres, 4 towers, 396 apartments total (low density)
- **Configs:** 3.5 BHK ~2,017 sqft ₹4.45 Cr+ · 4.5 BHK ~3,400 sqft ₹7.5 Cr+ · **Possession:** 3–3.5 years from sale date
- **Category:** Residential / Sale
- **Images:** `00003096` – `00003100` (5 photos)
- **Videos:** `00003095` (46.0s, **kept**) — `00003094` (359.3s, **EXCLUDED**, see §5)
- **Documents:** `00003091-57Avenue - Brochure.pdf.pdf` (20pg), `00003092-57 Avenue - Panchshil Realty .pdf` (4pg), `00003093-Know your neighbourhood (57 Avenue).pdf` (5pg)
- **Evidence:** `*57 Avenue*` header + config block immediately before this burst.
- **Missing:** exact address/locality (chat only gives land parcel and config, not a named area) — check the brochure's full text for this in Phase 2.

### 10. Riverdale Grand — Kharadi
- **Developer:** Duville Estates · **Structure:** 31-storey towers, 27 floors of residences, 5-level parking, 20+ amenities
- **Land:** 5 acres, 4 towers (B1–B4), 6 flats/floor · **RERA:** P52100034877
- **Pricing by tower (sample):** B1/B2/B3 3BHK 1,085–1,417 sqft ₹1.79–2.52Cr (possession Mar/Dec 2027) · B4 3BHK 1,144–1,577 sqft ₹1.77–2.74Cr (possession May 2028)
- **Category:** Residential / Sale
- **Images:** `00003106-PHOTO-2026-11-23-12-49-37.jpg`, `00003107-PHOTO-2026-11-23-12-49-39.jpg`
- **Videos:** `00003105` (102.0s, kept)
- **Documents:** `00003103-Riverdale Grand Floor Plan Revised .pdf` (2pg), `00003104-Riverdale Grand FINAL Main Brochure_13.09.2023.pdf` (52pg)
- **Evidence:** full "RIVERDALE GRAND" pricing block immediately before this burst; Google Maps link to Duville Estates also given.
- **Note:** the main brochure also carries a second RERA number (P52100034874) for a sister project "Riverdale Avenue" — that project was never mentioned or sent separately in chat, so it is **not** being added; flagged only for awareness.

### 11. Duville Avira — Mundhwa
- **Developer:** Duville Estates · **Location:** Koregaon Park Annexe, North Main Road Extension, Mundhwa · **RERA:** PM1260002601985 · **Status:** Launched, RERA registered
- **Land:** 2 acres · **Structure:** 4-level parking + 34 residential floors, 20+ amenities across 3 levels, no common-wall flats, 3-side open residences
- **Configs:** 3BHK Premium 1,339 sqft ₹2.31Cr+ · 3BHK Imperia 1,443 sqft ₹2.49Cr+ · 3BHK Luxe 1,606 sqft ₹2.77Cr+ · 4BHK Premium 2,116 sqft ₹3.72Cr+
- **Category:** Residential / Sale
- **Images:** `00003113-PHOTO-2026-11-23-12-51-56.jpg`, `00003116-PHOTO-2026-11-23-12-52-08.jpg`
- **Videos:** `00003111` (29.3s, kept)
- **Documents:** `00003112-Duville Avira Mundhwa Floor Plan.pdf` (6pg), `00003115-AVIRA DUVILLE.pdf` (22pg)
- **Evidence:** full project detail block + Google Maps link immediately before/during this burst.

### 12. Mahindra Ivylush — Wagholi
- **Developer:** Mahindra Lifespace Developers · **Location (from brochure, not chat):** Kharadi Annex, Sector R-14, Integrated Township, Village Wagholi, Pune 412207 (previously marketed as "Mahindra Codename Crown")
- **RERA:** Tower A&B P52100055161, Tower E P52100055162 (valid to 31/12/2029), Tower C&D P52100078592 (valid to 31/08/2030)
- **Configs:** 2BHK 770/870 sqft · 3BHK 1,115/1,237 sqft · 4BHK 1,600 sqft
- **Highlights:** butterfly layouts, walk-in wardrobes, terrace decks, 2 clubhouses, 60%+ open space
- **Category:** Residential / Sale
- **Images:** none confidently matched — see UNSURE list (§3) for `00003118`/`00003120`
- **Videos:** `00003124` (154.0s, **kept**) — `00003123` (339.8s, **EXCLUDED**, see §5)
- **Documents:** `00003121-Mahindra Ivylush Brouchure.pdf` (47pg)
- **Evidence:** full description block immediately before this burst.
- **Missing:** cover/gallery image (pending the UNSURE items being confirmed), token/booking amount beyond the generic ₹1,00,000 mentioned.

### 13. Nyati Evoque — Kalyani Nagar
- **Developer:** Nyati Group · **Land:** 2 acres, 2 towers of 27 storeys, only 4 apartments/floor
- **Configs:** 3BR 1,519/1,553 sqft ₹3.5Cr+ · 4BR 1,780/1,836 sqft ₹4.5Cr+
- **Construction:** Aluform technology · **Location:** beside Nyati Tech Park, Kalyani Nagar
- **Category:** Residential / Sale
- **Images:** none sent
- **Videos:** `00003127` (134.1s, kept). Client also shared an **external YouTube link** (`https://youtu.be/dvrfxqeovx0`) — not a downloadable local file, flagged for the client to confirm if/how they want it embedded.
- **Documents:** `00003129-4BHK-1780sqft.pdf`, `00003130-3BHK-1519sqft.pdf`, `00003131-3BHK-1553sqft.pdf`, `00003132-4BHK-1836sqft.pdf` (unit floor plans, 1pg each), `00003133-DOC-20250127-WA0000..pdf` (scanned, no extractable text — content unclear, possibly a cost sheet; needs manual review)
- **Evidence:** full `*Nyati Evoque, Kalyani Nagar*` description block immediately before this burst.
- **Missing:** RERA number, cover/gallery image, possession date.

### 14a. The One at Purva Atmosphere — Keshav Nagar
- **Developer:** Puravankara · **Status:** New launch / pre-launch, Purva District
- **Configs:** 2BHK Regular 756 sqft ₹1.09–1.14Cr · 2BHK Large 842 sqft ₹1.20–1.26Cr · 2BHK Comfort 858 sqft ₹1.23–1.29Cr · 3BHK Regular 976 sqft ₹1.39–1.46Cr · 3BHK Large 1,313 sqft ₹1.88–1.97Cr
- **Tokens (internal sales terms, not for public listing):** Exclusive ₹1,08,000 refundable / Priority ₹2,07,000 non-refundable — **recommend omitting from the public page**, these read as internal sales-process detail rather than buyer-facing project facts.
- **Category:** Residential / Sale
- **Images:** `00003137-PHOTO-2026-11-23-14-18-18.jpg` (attached inline with the description text itself — high-confidence match)
- **Videos:** UNSURE, see §3 — `00003138` (86.9s) and `00003140` (68.4s) are generic/unlabelled Puravankara footage that could belong to either this project or Purva Emerald Bay (14b); `00003139` (194.8s) is excluded outright by the 3-minute rule regardless of which project it belongs to.
- **Documents:** `00003144-The One.pdf` (generic multi-city Puravankara corporate brochure, no project-specific numbers beyond what's already in the chat text)
- **Evidence:** full launch-announcement text block with photo attached inline.

### 14b. Purva Emerald Bay
- **Developer:** Puravankara · **Status/location/pricing: unknown** — this project was never described in the chat text at all. Everything known about it comes from file names sent in the same burst as "The One."
- **Category:** Residential / Sale (provisional)
- **Images:** none confidently identified
- **Videos:** `00003141-HQ720-Purva-EmeraldBay-Connectivity-V002.mp4` (47.2s, kept) — filename explicitly names "EmeraldBay". A second file, `HQ720-Purvankar-EmeraldBay-FPV_V002_1.mp4`, was sent but shows as **"document omitted"** in the chat export — it was never actually saved to disk, so it cannot be used.
- **Documents:** `00003143-EB _ Missing link_Sales Presenter B12_A3 Size June 26_ C2C .pdf` — "EB" plausibly = Emerald Bay (matches the video's theme of "connectivity"/"missing link"), but the PDF is a scanned/image-based file with no extractable text to confirm this with certainty.
- **Evidence:** filename label only (moderate confidence, not a guess but not from chat text either).
- **Recommendation:** given there is almost no real content (no location, no configs, no price, no confirmed images), suggest **holding this project back** from the initial launch and asking the client for a proper info sheet, rather than publishing a near-empty page. Flagging rather than silently dropping it.

---

## 3. UNSURE list (do not assign without client confirmation)

| Files | Candidates | Why unsure |
|---|---|---|
| `00003086` (37.9s video), `00003087` (28.8s video), `00003088` (32.5s video) | Yoo Pune (project 8) **or** 57 Avenue (project 9) | Sent right after a bare "Next" message and 11s after Yoo Pune's last photo, but only 14s before the 57 Avenue header starts — timestamp proximity is near-identical to both neighbours, and there is no filename or caption to break the tie. |
| `00003118` (photo), `00003119-4 BHK Cost Sheet.pdf`, `00003120` (photo) | Duville Avira (project 11, has a 4BHK config) **or** Mahindra Ivylush (project 12, immediately follows) | Sent 3 minutes after Avira's last item but only 17–20 seconds before the Mahindra Ivylush brochure/description — timing leans toward Mahindra Ivylush, but a "4 BHK Cost Sheet" is equally plausible for Avira's "4 BHK Premium" unit. Needs the client to confirm which project these belong to. |
| `00003138` (86.9s video), `00003140` (68.4s video) | The One at Purva Atmosphere (14a) **or** Purva Emerald Bay (14b) | Both are generic, unlabelled Puravankara interior/showflat footage with a "Puravankara" title card — no project-specific branding, sent in a burst that mixes both projects' files together. (The third video in this burst, `00003139`, is excluded anyway for exceeding 3 minutes.) |

**DECISION (confirmed):** None of these were guessed into a project. All three groups were left out of the Phase 2 launch entirely — they do not appear on any project page. They can be added later once you confirm which project each belongs to.

---

## 4. Duplicates found and removed

All within the **Trump Towers** burst — the client sent the exact same 2 photos + 4 videos twice in a row (identical files, confirmed by MD5 checksum, not just similar):

| Keep (first sent) | Drop (exact re-send) |
|---|---|
| `00003048-PHOTO-2026-11-23-12-27-52.jpg` | `00003054-PHOTO-2026-11-23-12-28-29.jpg` |
| `00003049-PHOTO-2026-11-23-12-27-53.jpg` | `00003055-PHOTO-2026-11-23-12-28-29.jpg` |
| `00003050-VIDEO-2026-11-23-12-28-01.mp4` | `00003056-VIDEO-2026-11-23-12-28-30.mp4` |
| `00003051-VIDEO-2026-11-23-12-28-11.mp4` | `00003057-VIDEO-2026-11-23-12-28-31.mp4` |
| `00003052-VIDEO-2026-11-23-12-28-18.mp4` | `00003058-VIDEO-2026-11-23-12-28-33.mp4` |
| `00003053-VIDEO-2026-11-23-12-28-28.mp4` | `00003059-VIDEO-2026-11-23-12-28-34.mp4` |

Also, two **logo files** for the "Codename NeverBefore" project exist identically in two folders (`Logo/` and `VTP code name neverbefore/`) — same MD5, so only one copy will be used:
- `Logo-CodenameNeverBefore.jpg` and `Logo-CodenameNeverBefore.png` (keep the copy in `VTP code name neverbefore/`, it's the more clearly-labelled folder).

No other exact duplicates were found among the root-level images/videos (e.g. the visually-similar 57 Avenue videos `00003094`/`00003095` are genuinely different files, not duplicates).

---

## 5. Excluded videos (over 3 minutes / 180 seconds)

| File | Duration | Project |
|---|---|---|
| `00003094-VIDEO-2026-11-23-12-45-43.mp4` | 359.3s (~6 min) | 57 Avenue |
| `00003123-VIDEO-2026-11-23-12-55-36.mp4` | 339.8s (~5.7 min) | Mahindra Ivylush |
| `00003139-VIDEO-2026-11-23-14-19-02.mp4` | 194.8s (~3.25 min) | The One / Purva Emerald Bay (unsure which, see §3) — excluded either way |

All other videos in the folder are under the 180-second limit and are eligible for use (compression/poster generation happens in Phase 2).

---

## 6. Missing information, by project

- **Godrej Ivara:** no images/videos; RERA number not confirmed from the material reviewed.
- **VTP Aurelia:** no videos; images are low-res render proofs, not finished photography.
- **Codename NeverBefore / Villas in the Sky:** no location, no RERA, no pricing, no confirmed configs, no videos; "reference images" may be internal mood-board material only (see caveat above).
- **Kumar 47 East:** no images/videos (gallery would rely on extracting renders from the pptx — optional Phase 2 step, needs your go-ahead).
- **Majestique Evolvus:** no images/videos (same pptx/brochure-extraction option as above).
- **57 Avenue:** no confirmed street address/locality beyond "land parcel" language.
- **Mahindra Ivylush:** no confirmed cover image (pending the UNSURE items in §3).
- **Nyati Evoque:** no RERA number, no confirmed possession date, one unreadable scanned document (`00003133`).
- **The One at Purva Atmosphere:** internal token amounts should not be published; video assignment uncertain.
- **Purva Emerald Bay:** essentially everything — location, configuration, pricing, RERA, confirmed images. Recommend treating this as "not ready to publish" until the client sends real content.

---

## 7. Plan for Phase 2 (pending your approval)

**Data layer**
- Populate `react-app/src/data/config.js` → `PROJECTS` with the 13 projects approved from this report (holding back 14b Purva Emerald Bay unless you say otherwise), all as `propertyType: 'residential'`, `requirement: 'sale'`.
- Extend the project object shape to add `gallery: [{src, alt}]`, `videos: [{src, poster}]`, and `floorPlans: [{label, file}]` — none of these exist on the schema today.

**Component/UI work**
- Extend `ProjectDetail.jsx` (currently hero image + text + facts list only) with a lazy-loaded image gallery section, a compressed-video section with poster images, and a floor-plan/brochure download section — styled to match the existing `Reveal`/card/section patterns already used elsewhere on the site, no redesign of the rest of the site.
- `ProjectCategoryPage.jsx`'s existing card grid (`project.image`, `project.imageAlt`, `project.description`) needs no structural change — it'll just start rendering real cards instead of the "no verified inventory" empty state once `PROJECTS` is populated.

**Asset pipeline**
- New folder per project under a real assets location (e.g. `react-app/public/projects/<slug>/`), replacing the current all-Unsplash `images.js` pattern for these new entries.
- Convert approved images to WebP, max ~1920px wide; compress videos to H.264 MP4 with a generated poster frame; crop/clean the ad-style Trump Towers/Yoo Villas creatives if you'd prefer plain photography over branded ad layouts (your call).
- Floor-plan PDFs and brochures placed as downloadable files per project where the design allows it.

**Decisions confirmed by you before Phase 2 began:**
1. The 3 UNSURE groups (§3) → left out of this launch entirely.
2. "Villas in the Sky" / Codename NeverBefore reference images → held back. This project ships as a text-only "Coming Soon" teaser (no gallery, no video).
3. Kumar 47 East & Majestique Evolvus → renders extracted from their brochure PDF/PPTX files and used in the gallery (each image was visually checked before use — see §8).
4. Purva Emerald Bay → held back entirely. No page, no data entry.
5. Internal-only items (NeverBefore training deck; The One's token amounts; Kumar 47 East's internal rental benchmark) → excluded from everything public.

Phase 2 is now complete — see §8 below.

---

## 8. Phase 2 completion report

**What was built**
- `react-app/src/data/config.js` — `PROJECTS` populated with 13 entries (all `propertyType: 'residential'`, `requirement: 'sale'`), extended with `gallery`, `videos` and `floorPlans` arrays per project.
- `react-app/src/pages/ProjectDetail.jsx` — extended with a lazy-loaded image gallery section, a video section (poster image + `preload="none"` `<video>`), and a floor-plan/brochure downloads section. Each section only renders when the project has that kind of content, so Codename NeverBefore (no gallery/video/downloads) and the other text-light projects render cleanly with no empty sections or broken UI.
- `react-app/src/style.css` — added `.gallery-grid`, `.gallery-item`, `.video-grid`, `.video-card` and `.download-list` rules, matching the site's existing card/section/typography system (gold/forest palette, Playfair headings, eyebrow labels), with responsive breakpoints at 980px and 620px matching the rest of the site.
- `react-app/public/projects/<slug>/` — one folder per published project holding converted WebP images, compressed MP4 videos with JPEG posters, and the original floor-plan/brochure PDFs (and one PPTX) as download files.
- `.claude/launch.json` — added so the dev server can be previewed (`noblecrest-dev`, `npm run dev`, port 5173).

**Per-project image/video counts actually used**

| Project | Images | Videos | Downloads |
|---|---|---|---|
| Godrej Ivara | 0 (stock placeholder card image only) | 0 | 1 brochure |
| VTP Aurelia | 18 | 0 | 1 flipchart |
| Codename NeverBefore | 0 (text-only teaser, stock placeholder card image) | 0 | 0 |
| Kumar 47 East | 14 (extracted from sales presenter, visually verified) | 0 | 1 floor plan + 1 presenter |
| Majestique Evolvus | 4 (extracted from brochure, visually verified) | 0 | 1 overview PDF |
| Trump Towers Pune | 2 | 4 | 1 presenter |
| Yoo Villas | 3 | 4 | 1 brochure |
| Yoo Pune | 5 | 2 | 1 brochure |
| 57 Avenue | 5 | 1 | 1 brochure |
| Riverdale Grand | 2 | 1 | 1 floor plan + 1 brochure |
| Duville Avira | 2 | 1 | 1 floor plan + 1 brochure |
| Mahindra Ivylush | 0 (stock placeholder card image only) | 1 | 1 brochure |
| Nyati Evoque | 0 (stock placeholder card image only) | 1 | 4 unit floor plans |
| The One at Purva Atmosphere | 1 | 0 | 1 brochure |

Three projects (Godrej Ivara, Codename NeverBefore, Mahindra Ivylush, Nyati Evoque) have no client-supplied photos and no extractable renders worth using, so their project-card thumbnail and hero currently fall back to the site's existing generic stock imagery (same Unsplash set already used elsewhere on the site) rather than inventing or stretching unrelated images — these should be swapped for real photos as soon as the client supplies them.

**Files not used, and why**
- The 3 UNSURE groups (§3) — left out per your decision, pending client confirmation of which project they belong to.
- 3 videos excluded for exceeding 180 seconds (§5).
- 8 duplicate files (6 Trump Towers re-sends + 2 duplicate logo files, §4).
- "Villas in the Sky Reference Images" (12 files) and the NeverBefore training deck PDF — held back as internal-only material.
- Purva Emerald Bay's one video and one PDF — held back with the rest of that project.
- From the Kumar 47 East PPTX and Evolvus PDFs: all SVG icons, UI chrome, and generic stock photography (people, unrelated lifestyle imagery) embedded alongside the real renders were identified by visual inspection and excluded — only genuine building/amenity renders were used.
- VTP Aurelia's 5 logo files (`AURELIA LOGO/`) — kept out of the gallery as branding assets, not project photography.

**Verification performed**
- `npm run build` (vite build + sitemap generation) completes with no errors.
- Dev server checked in-browser: residential category grid shows all 13 projects with correct distinct cover images; each project detail page was spot-checked and shows only its own gallery/video/floor-plan assets (verified via network request log — no cross-project asset loads); Purva Emerald Bay and the unsure-media gaps correctly show no content; Codename NeverBefore renders as a clean text-only teaser; mobile viewport (375px) checked on VTP Aurelia — gallery and hero stack correctly; no console errors on any checked page.
- One video (Yoo Villas video 4, a 142s aerial sequence) initially compressed to 60MB due to high-motion content; recompressed with a bitrate cap to 24MB. All other videos compressed to a reasonable 3–17MB each.
- Total `public/projects/` footprint is ~450MB, but the bulk of that is the original brochure PDFs/PPTX (7–66MB each) kept as click-to-download files, not assets loaded on page render — page-rendered images and videos are reasonably sized (WebP images 30–600KB, videos 3–24MB with `preload="none"`).

**Still needed from the client**
- Confirmation on the 3 UNSURE media groups (§3).
- Cover/gallery photos for Godrej Ivara, Codename NeverBefore, Mahindra Ivylush and Nyati Evoque.
- RERA numbers for Godrej Ivara and Nyati Evoque.
- Confirmed street address for 57 Avenue.
- Location, pricing, configuration and launch details for Codename NeverBefore.
- A proper info sheet for Purva Emerald Bay if the client wants it published.

No commits were made — all changes are in the working tree for your review.

---

## 9. Post-review fixes (round 2)

Applied after your Phase 2 review. `public/projects/` went from **~452MB to ~219MB**. Nothing committed yet.

### Brochure compression (ghostscript, `/ebook` or `/screen` quality, visually spot-checked after compression)

| File | Before | After | Notes |
|---|---|---|---|
| `trump-towers-presenter.pdf` | 47.7 MB | 7.9 MB | |
| `duville-avira-brochure.pdf` | 47.4 MB | 4.1 MB | |
| `mahindra-ivylush-brochure.pdf` | 65.5 MB | **removed entirely** | The PDF itself carries the footer "This document is for internal use only. Please do not forward, copy or redistribute." on every page — not caught in the Phase 1 content review. It cannot be published; removed from `public/` and from the project's downloads. **Need a public-facing version from the client.** |
| `kumar-47-east-sales-presenter.pptx` (43 MB) | — | **4.2 MB PDF** | Converted PPTX → PDF (via Keynote, since LibreOffice wasn't installed and the download was large) then compressed; scanned for the same internal-use language — clean. |
| `vtp-aurelia-flipchart.pdf` | 27.1 MB | 13.1 MB | Vector/photo-heavy; this is the best size achievable without visibly degrading the renders. Under 15MB, kept on-site. |
| `duville-avira-floor-plan.pdf` | 15.0 MB | 1.1 MB | |
| `57-avenue-brochure.pdf` | 12.0 MB | 1.8 MB | |
| `the-one-purva-atmosphere-brochure.pdf` | 10.8 MB | 6.0 MB | |
| `riverdale-grand-brochure.pdf` | 10.8 MB | 9.9 MB | |
| `riverdale-grand-floor-plan.pdf` | 4.3 MB | 0.6 MB | |
| `yoo-pune-brochure.pdf` | 6.0 MB | 5.9 MB | |
| `kumar-47-east-typical-floor-plan.pdf` | 187 KB | 105 KB | |
| `majestique-evolvus-overview.pdf` | 114 KB | 96 KB | |
| `nyati-evoque` × 4 unit PDFs | ~539 KB each | ~196 KB each | |
| `yoo-villas-brochure.pdf` | 7.3 MB | unchanged | Already under 10MB target |
| `godrej-ivara-brochure.pdf` | 14.9 MiB / **15.67 MB** | unchanged | This is Godrej's own 60-page Adobe Illustrator e-brochure. Ghostscript (`/ebook` and `/screen`, multiple color-strategy variants) could not shrink it below its current size without visible quality loss — it's largely vector art, not raster photos, so image downsampling barely helps. **It sits right at/just over the 15MB line — flagging for you to decide: keep as-is, or host on Google Drive and link out.** |

All other PDFs were already under 10MB and untouched.

### Placeholder images ("Images coming soon")
Built a reusable SVG placeholder (dark forest background, gold crest mark, "IMAGES COMING SOON", project name and location) matching the site's existing palette and typography. Applied to the 4 projects with no client photos: **Godrej Ivara, Codename NeverBefore, Mahindra Ivylush, Nyati Evoque** — used as both the card thumbnail and the hero image. Swapping in real photos later is a one-line change in `config.js` (`image` / `heroImage`).

### RERA field
Added `reraNumber` and `reraQr` to every project in `config.js`. Where a RERA number was already verified from an official document in Phase 1 (Kumar 47 East, Majestique Evolvus, Riverdale Grand, Duville Avira, Mahindra Ivylush), it was moved out of the generic `facts` list into this dedicated field, which now renders in its own "MahaRERA No." block on the detail page (with space for a QR image via `reraQr`) and as a small line on the project card. For the other 9 projects, `reraNumber` is empty and nothing renders — no numbers were invented. Confirmed via testing: the RERA block and QR space only appear when `reraNumber`/`reraQr` are non-empty.

### Full 14-page check (desktop + mobile)
Note: there are **14** published projects, not 13 as the earlier Phase 2 report said (it undercounted) — Godrej Ivara, VTP Aurelia, Codename NeverBefore, Kumar 47 East, Majestique Evolvus, Trump Towers Pune, Yoo Villas, Yoo Pune, 57 Avenue, Riverdale Grand, Duville Avira, Mahindra Ivylush, Nyati Evoque, The One at Purva Atmosphere.

Every one of the 14 detail pages was visited and script-checked: every `<img>`, video `<source>`, poster and download link on each page was HEAD-requested — **zero 404s across all 14 pages**, and every asset URL path contained only that project's own slug (plus the shared site logo) — no cross-project media anywhere. Spot-checked visually on both desktop and a 375px mobile width (Trump Towers' full gallery/video/download stack, Kumar 47 East's RERA block, and the placeholder hero) — layouts reflow correctly, nothing overlaps or breaks, videos show their poster frames correctly with `preload="none"`.

**Why Trump Towers has only 2 gallery images:** the client only ever sent 2 actual photographs for this project — `00003048` (the branded exterior ad creative, used as cover) and `00003049` (lobby/lounge interior). Everything else in that burst was video. The client then re-sent the exact same 2 photos and 4 videos a second time a few minutes later; those re-sends were byte-for-byte duplicates (confirmed by checksum) and were correctly dropped:

| Kept (first sent) | Dropped (exact re-send) |
|---|---|
| `00003048-PHOTO-2026-11-23-12-27-52.jpg` | `00003054-PHOTO-2026-11-23-12-28-29.jpg` |
| `00003049-PHOTO-2026-11-23-12-27-53.jpg` | `00003055-PHOTO-2026-11-23-12-28-29.jpg` |
| `00003050-VIDEO-2026-11-23-12-28-01.mp4` | `00003056-VIDEO-2026-11-23-12-28-30.mp4` |
| `00003051-VIDEO-2026-11-23-12-28-11.mp4` | `00003057-VIDEO-2026-11-23-12-28-31.mp4` |
| `00003052-VIDEO-2026-11-23-12-28-18.mp4` | `00003058-VIDEO-2026-11-23-12-28-33.mp4` |
| `00003053-VIDEO-2026-11-23-12-28-28.mp4` | `00003059-VIDEO-2026-11-23-12-28-34.mp4` |

Double-check welcome — these are genuinely identical files (same bytes), not just similar-looking photos.

### Git safety
- Removed the stale `react-app/dist/` build folder (gitignored already, but it still held pre-compression copies of everything, including the removed Mahindra brochure — cleaned up so it can't be accidentally committed or confuse later checks).
- Confirmed **no file in the repo exceeds 50MB**. The two largest tracked files are now `godrej-ivara-brochure.pdf` (15.67MB) and `vtp-aurelia-flipchart.pdf` (13.1MB); two videos (`yoo-villas-video-04.mp4` at 24MB, `nyati-evoque-video-01.mp4` at 17MB) are the only other files over 15MB, which is expected and fine for video.
- `dist`, `dist-ssr` and `node_modules` were already in `react-app/.gitignore` — no new rule was needed.
- Nothing has been committed.

### Still need from you
1. Decide on `godrej-ivara-brochure.pdf` (15.67MB) — keep on-site or move to Google Drive.
2. A publishable (non-internal-use) version of the Mahindra Ivylush brochure, if you want one on the site.
3. Everything still outstanding from §8 (RERA numbers, cover photos, 57 Avenue's address, etc.).

---

## 10. Round 3 — content audit, bios, branding, project detail expansion

Source material for this round: `IMG_2265.pdf` (42-page WhatsApp screenshots with full project configs/pricing/specs, found directly in `~/Downloads` rather than a `new-from-client` subfolder), `Dr. Panjab Kathe Sir – Institutional Profile.pdf`, and an inline-pasted "Powered by eXp" logo (saved to `react-app/public/exp-logo.png`, 270×138px — genuinely low-res, flag to client for a better version).

**1. Wording** — Per your clarification, changed **only** the Home page hero ("Property guidance" → "Property Consultant / without the noise."). Every other "Guidance" occurrence (topbar, footer, AboutUs, Services, the `SERVICES` list titles "India Property Guidance"/"Dubai Real Estate Guidance", `projectCategories.js`) was deliberately left unchanged, as scoped.

**2. Branding** — Added a compact "**NobelCrest** Powered by **eXp**" lockup with the eXp logo to the footer (`Footer.jsx`), set on a small white chip since the source logo has no transparency. Left the header/topbar untouched to avoid crowding it.

**3/4. Emails & address** — Added `contact@nobelcrestproperties.com` and `sales@nobelcrestproperties.com` as `mailto:` links, and the exact office address block you gave, to both the footer and Contact page. Added a Google Maps search link (`COMPANY.mapsUrl` in `config.js`) next to the address in both places, since no exact pin was supplied.

**5. City order** — Changed to Pune → Mumbai → Dubai everywhere: header topbar, footer, the property search and Contact market dropdowns, the Projects page "Markets We Serve" band, and every "Mumbai, Pune and/& Dubai" text phrase across `data/site.js`, `projectCategories.js`, `Home.jsx`, `Services.jsx`, `AboutUs.jsx` and `Projects.jsx` (meta titles, meta descriptions, hero text, body copy).

**6. Social links** — Re-confirmed: no real NobelCrest social profile exists anywhere in the client files. No "Connect with us" section was added.

**7. Team bio popups** — Built a new `BioModal.jsx` component (same overlay/close pattern as the existing enquiry modal — Esc, outside-click, scrolls internally on mobile). Every leadership card on the About page is now clickable and opens a popup with name, designation, full bio and a "Key Associations"/"Key Strengths" list. Dr. Panjab Kathe's bio was replaced with the real text drafted from his institutional profile (Director role, 8 diagnostic centres, the Panjabrao Kathe Foundation, the two colleges, Rotary Club presidency — the Gomata Project was excluded as instructed). Ayesha's designation was already the exact text you confirmed; the draft "pre-launch confirmation" note on the About page was removed. No photos exist for any of the three leaders yet (flagged below) — the popup falls back to the same initials-in-a-circle treatment used elsewhere on the site.

**8. Project detail — new facts and sections** — Extended `ProjectDetail.jsx` with four new optional sections (Configurations & Pricing table, Amenities, Specifications, Location/map link), each rendering only when a project has that data. New facts added after reading all 42 screenshot pages directly:
   - **Nyati Evoque**: "4 lifts per tower", "3 levels of amenities for all age groups" (Amenities section) + a Google Maps search link.
   - **Mahindra Ivylush**: starting price ₹1.17 Cr (all inclusive), tagline "Home of Positive Energy", "Cross-ventilated rooms" added to features, a pricing note on maintenance/corpus-fund/PLC charges, and a `pricingTable` row for "4 BHK Grande — 1,598.67 sq ft — ₹2.49 Cr onwards". The "4 BHK Cost Sheet.pdf" (previously UNSURE between this project and Duville Avira) was re-read directly — it is a clean, non-confidential cost sheet — and is now a download on this project's page, as you confirmed.
   - **Duville Avira**: exact Google Maps link, and the "25/25/25/20/5%, pay just 25% per year" payment plan as a new fact. Existing configuration figures were left untouched.
   - **Riverdale Grand**: a full 13-row Configurations & Pricing table built directly from the per-unit pricing screenshots (Tower B1/B2/B3 and B4, City View vs River View, including Refuge Floor units), "3 lifts" added to specifications, and the exact Google Maps link. The map's own auto-generated title says "Shivane, Pune" while every other source says Kharadi — treated as a mislabeled pin per your confirmation; the published location stays "Kharadi, Pune".
   - **Yoo Villas**: full clubhouse amenities list (Basketball/Cricket/Futsal/Tennis courts, Yoga & Meditation Studio, Multipurpose Hall, Indoor Recreation & Social Zones).
   - **Yoo Pune**: "3 car parking spaces" fact, amenities list (rainforest trail, pools, Tattva spa, fitness centre, indoor games, yoga room), and facade/structure specifications.
   - **Trump Towers Pune**: added "World-class amenities and concierge services" to features.
   - Godrej Ivara, VTP Aurelia, Kumar 47 East, Majestique Evolvus, 57 Avenue and The One at Purva Atmosphere: re-checked against all 42 pages, no material new facts beyond what Phase 1/2 already captured.
   - No internal broker chatter (pitching instructions, commission talk) was published — excluded as found.

**9. Back button** — Added a reliable `← Back` link (not browser-history-dependent) to the top of every project detail page, going to that category's listing page. Added via a new optional `backTo` prop on the shared `PageHero` component, so no other page using it was affected.

**10. Legal pages** — Removed every visible "this is a draft, review before launch" sentence from Privacy Policy, Terms of Use and Website Disclaimer (per your choice, the substantive policy text itself was left as-is, not rewritten). The "Final review required" section in Terms of Use was removed entirely since it was 100% draft commentary.

**11. Home page demo cards** — Replaced the 3 fake "demo preview" listings with 3 real featured projects (Trump Towers Pune, VTP Aurelia, Yoo Pune — chosen for strong real photography and some price-tier variety), pulled live from `PROJECTS` in `config.js` so they can never drift out of sync. All "demo"/"demonstration content" labeling was removed.

**12. Cover images** — Re-checked the 42-page screenshots and the client media folder again for Godrej Ivara, Codename NeverBefore, Mahindra Ivylush and Nyati Evoque: still no usable real photo (only tiny low-res WhatsApp link-preview thumbnails). Their "Images Coming Soon" placeholders are unchanged.

**13. Brochure downloads** — Verified every download link across all 14 pages resolves with no 404s (scripted HEAD-request check, same method as prior rounds) — see Verification below.

### Dummy-content sweep (repeat check)
Re-scanned the whole `react-app/src` after this round's changes: no lorem ipsum, "TODO", `href="#"` social icons, or leftover draft/demo text remain. (The CSS classes `.confirmation-note`, `.legal-notice` and `.strengths` are now unused since the JSX that referenced them was removed or refactored — harmless dead CSS, not user-visible, left in place rather than risk an unrelated cleanup.)

### Verification performed
- `npm run build` passes clean after every round of edits in this session.
- All 14 published project pages re-checked end-to-end (desktop + mobile 375px): every image/video/poster/download link HEAD-requested — **zero 404s**, and every asset still belongs only to its own project.
- Confirmed the new Configurations & Pricing table scrolls horizontally on mobile instead of being clipped (fixed a `display:block` table-layout bug during testing).
- Confirmed the bio popup opens, closes on Escape and outside-click, and scrolls internally; confirmed the "Key Associations"/"Key Strengths" sections only render for the two leaders who have them.
- Confirmed Purva Emerald Bay still correctly shows as unpublished.
- Confirmed the RERA block, cards and new project-detail sections all still hide cleanly when their data is empty.
- No console errors on any page checked.

### Still need from the client (consolidated, replaces the list above)
1. `godrej-ivara-brochure.pdf` (15.67MB) — keep on-site or move to Google Drive.
2. A publishable (non-internal-use) version of the Mahindra Ivylush main brochure.
3. A higher-resolution or SVG version of the "Powered by eXp" logo (current one is 270×138px).
4. Real NobelCrest social media links (Instagram/Facebook/LinkedIn/YouTube), if they want a "Connect with us" section.
5. Photos of Dr. Panjab Kathe, Ayub Khan and Ayesha Ayub Khan Pathan for their bio popups.
6. Real cover photos for Godrej Ivara, Codename NeverBefore, Mahindra Ivylush and Nyati Evoque — still none found.
7. Location, pricing, configuration and RERA details for Codename NeverBefore (still just a teaser).
8. RERA numbers for Godrej Ivara and Nyati Evoque; confirmed street address for 57 Avenue.
9. A proper info sheet for Purva Emerald Bay if they want it published.

No commits were made — all changes are in the working tree for review.

---

## 11. Round 4 — Part 1: branding fix + brochure image extraction

### Branding fix
- The "NobelCrest Powered by eXp" lockup is now styled text (not the blurry 270×138px logo image): **NobelCrest** bold, "Powered by" lighter/smaller, **eXp** bold with exact casing (lowercase e, capital X, lowercase p) — `text-transform:none!important` was needed since the topbar/footer both apply uppercase styling that was silently turning "eXp" into "EXP".
- Footer: lockup redone without the logo image.
- Header: the full topbar already hides below 620px (`'.topbar{display:none}'`), so the lockup was duplicated into the nav row itself for mobile only (`.brand-group .exp-tag`, shown only ≤620px, hidden on desktop where the topbar version shows instead) — the header grows a few px taller on mobile to fit it, nothing is clipped, and the burger menu still opens correctly below it.
- Verified: no "Noble Crest" (two words) or typo'd spellings anywhere in the codebase; the lowercase instances that exist are all internal identifiers (data attributes, storage keys, email/file names), correctly left alone.
- Screenshots saved to `round4-screenshots/` in the session scratchpad (desktop + 375px mobile, header + footer) — not committed to the repo.

### Brochure image extraction — per project

| Project | Before | After | Source | Notes |
|---|---|---|---|---|
| Godrej Ivara | 0 (placeholder) | **12** | `godrej-ivara-brochure.pdf`, pages 12–50 | Real exterior, site plan, amenity and interior renders — plenty of generic nearby-landmark sketches and stock construction photos on other pages were excluded. |
| Codename NeverBefore | 0 (placeholder) | **2** | Two official VTP teaser creatives in the client folder root (`Codename - Never Before_Blissful Living.jpg`, `VTP Codename Never Before_Teaser 1.jpg`) — not from a brochure (none exists), but legitimate client-sent marketing images, distinct from the excluded "Villas in the Sky Reference Images" mood-board folder. | **Note:** both teaser images carry the text "Coming Soon in Mahalunge & New Kharadi" baked in — new location info not yet reflected in the published location field (still "Pune, location to be confirmed"). Left the text field unchanged since this round is images-only; flagging for your decision. |
| Mahindra Ivylush | 0 (placeholder) | **1** | `00003118-PHOTO-2026-11-23-12-55-04.jpg` from the client folder (NOT the excluded brochure) | Confirmed Mahindra Ivylush by its RERA numbers and "Home of Positive Energy" tagline baked into the image, matching config.js exactly. Re-searched the surrounding chat burst for more — nothing else exists. This also resolves (again) the old `00003118`/`00003120` "unsure" pair from round 1: `00003120` turned out to be a cost-sheet scan (2BHK/3BHK pricing + a **new RERA number, P52100056152, for Nyati Evoque** — not used, since this round is images-only; flagging it). |
| Nyati Evoque | 0 (placeholder) | **0 — confirmed no source** | — | Checked all 4 unit floor-plan PDFs (pure vector line drawings, no embedded images) and the one unclear scanned doc (`00003133`, a generic payment-schedule page, not project-specific). No brochure exists for this project at all. Stays on the placeholder. |
| Majestique Evolvus | 4 | **12** | `00003045-Evolvus Presenter.pdf` (the other two brochures already in `public/`, `00003043`/`00003044`, turned out to be almost entirely floor-plan sheets) | Added site masterplan, landscape walkway, podium clubhouse/seating, sports terrace, pool deck, a city-view living room interior and a bathroom interior. |
| Trump Towers Pune | 2 | **6** | `trump-towers-presenter.pdf` | Added 4 images, all confirmed by visible "TRUMP TOWERS" signage in the shot itself. Deliberately **excluded** several other images from the same brochure — a slender skyscraper, a tropical resort, a detached villa, generic unbranded amenity/bedroom renders — because they visually depict a different building design and are almost certainly reused international Trump-brand marketing imagery, not Trump Towers Pune itself. |
| Duville Avira | 2 | **12** | `duville-avira-brochure.pdf` | Added dusk exterior, aerial masterplan, yoga deck, amenities collage, podium pool, aerial pool/garden, home theatre, kids' play, library, cricket net — all explicitly "Duville AVIRA" branded in the source pages. |
| Riverdale Grand | 2 | **14** | `riverdale-grand-brochure.pdf` | Added exterior/aerial riverside shots, a branded "Riverdale" lobby reception render, site masterplan, kids' play, pool deck/garden, football court, basketball court, mini-golf path. Skipped generic Pune-heritage building photos and lifestyle stock-model photos also present in the brochure. |
| Yoo Villas | 3 | **11** | `yoo-villas-brochure.pdf` | Added an aerial view of the actual villa community, the site plan, and 6 Kelly Hoppen-styled interior renders (study, bedroom ×2, bathroom, living room, dining) — consistent with the project's known "designed by Kelly Hoppen" branding. Skipped Pune heritage landmark photos, designer headshots, and generic nature/bird stock photography also present in the same brochure. |
| The One at Purva Atmosphere | 1 | **1 — not touched** | — | Its own brochure (`the-one-purva-atmosphere-brochure.pdf`) turned out to be a shared comparison document covering three different Purva District sub-projects side by side — "Atmosphere", "Emerald Bay" and "Silversands" — with no way to safely tell which images belong to which without risking mixing in Purva Emerald Bay content (which is explicitly held back). Left this project at its 1 already-confirmed image rather than risk cross-contamination. |

Projects not touched because they already had 6+ images and no urgent gap: VTP Aurelia (18), Kumar 47 East (14), Yoo Pune (5), 57 Avenue (5) — both of the last two are close to the 6 target but not re-checked this round for time.

`public/projects/` grew from ~219MB to ~233MB (new WebP images only; all under ~700KB each).

### Still need from the client (new items this round)
10. Confirm whether Codename NeverBefore's location should be updated to "Mahalunge & New Kharadi" per its own teaser creative text.
11. A project-specific e-brochure for The One at Purva Atmosphere (its current one is a shared multi-project document, unusable for safe image extraction).
12. New Nyati Evoque RERA number found on a cost-sheet scan (P52100056152) — not yet added to the site, pending your confirmation it's correct and current.

Build verified clean after every change in this round. No commits were made.

---

## Round 4 — Part 2: animations & scroll effects

Built on top of Part 1 without touching its work. No commits were made.

### Library choice
Added **Framer Motion** (`framer-motion@14`) only — no GSAP, no Lenis. Reasoning:
- Framer Motion's `useScroll`/`useTransform` cleanly covers parallax, `whileInView`/`useInView` covers scroll-reveal and image-reveal, `whileHover` covers hover polish, and `AnimatePresence` covers page transitions — one library, one mental model, for every item on the list.
- **Lenis (smooth-scroll) was deliberately skipped.** It intercepts native scroll and would have needed extra wiring to stay in sync with Framer Motion's scroll-linked parallax values, the site's existing `.journey-sticky` sticky sidebar, the new sticky "curtain" sections, and the `#enquire` anchor link used by "Begin a Conversation" / "Start your requirement" — several interacting pieces that are each individually safe but riskier to keep correct together under a second scroll-hijacking layer. The site already has `html{scroll-behavior:smooth}`. This is a judgment call to flag, not a half-finished task — happy to revisit if you want Lenis specifically.

### What was added, and where
1. **Parallax** — `PageHero.jsx` (every category/detail page hero) and `Cta.jsx` (the closing call-to-action on every page) now have their background image on a separate layer that drifts at a different rate than the page scroll (±7–8%, reduced to 0 under `prefers-reduced-motion`). The homepage hero gets the same treatment plus the curtain effect below.
2. **Fade-in on scroll** — kept the site's existing `.rv`/`useReveal` mechanism (it already does fade+slide+blur, once-only, via IntersectionObserver) and added **stagger**: every card grid (featured projects, markets, journey steps, services, leadership, project cards on category pages, project detail galleries) now passes an index-based `transitionDelay` so items cascade in rather than popping together.
3. **Sticky background with overlapping sections** — implemented in **two** places on the homepage, both using `position: sticky` (never `background-attachment: fixed`, which the brief correctly flagged as broken on iOS Safari):
   - **Hero → search/intro content**: the hero pins for an extra ~50vh of scroll before the page continues normally underneath it (the existing search-bar overlap and everything after is untouched and still lines up correctly).
   - **"Why Nobelcrest" → "Leadership"**: the dark "Why Nobelcrest" panel pins full-screen, and the white Leadership section visibly slides up and covers it as you keep scrolling — confirmed visually in testing (screenshot `02-curtain-overlap-midscroll.jpg`).
   - Both are desktop-only by design: the "Why Nobelcrest" curtain reverts to normal static stacking below 980px, and the hero's pin reverts below 620px, because forcing a fixed-height pin on a variable-height, multi-row grid at narrow widths risked clipped or overlapping content. The hero's parallax and fade-ins still work fine on mobile; only the "hold" pin behavior is scoped to larger screens.
4. **Image reveal** — new `RevealImage` component (scale-down + fade as it enters the viewport, once) used for every project gallery image, every category-page card image, the homepage's featured-project and market-card images. It manages its own hover-zoom too (`whileHover`), replacing the old CSS-only hover-zoom for these elements specifically, since Framer Motion's inline `transform` would otherwise have silently overridden a separate CSS `:hover` rule — verified the zoom still fires correctly after this change.
5. **Hover effects** — cards (`.card`, `.preview-card`, `.project-overview-card`, leadership cards) now lift a few pixels with a soft shadow on hover, on top of the existing image zoom. Buttons (`.btn`) get a small upward nudge on hover alongside the existing colour swap.
6. **Smooth counters** — new `CountUpText` component animates the real "20+ / 30+ / 4+ Years of Experience" figures already on the Home and About pages (parses the leading number out of the existing string, no new/fake data). Nothing else on the site had a genuine number worth animating, so nothing else was touched here.
7. **Page transitions** — added a simple 0.3s cross-fade between routes (`App.jsx`, `AnimatePresence` + `Routes location={location}`), the standard React Router + Framer Motion pattern. Explicitly tested: the project detail page's own "← Back" link, the browser's native Back button, and direct URL navigation all transition correctly and land on the right page every time.

### Hard rules — how each was met
- **Durations**: 0.3s (page transitions) to 0.9s (reveals), eased, nothing flashy.
- **Transform/opacity only**: every animated property is `transform` or `opacity` — no layout properties animated anywhere.
- **`prefers-reduced-motion`**: every parallax value collapses to 0%, every pin/curtain section reverts to normal static flow, hover-lift transitions are removed, and `RevealImage`'s hover-zoom is disabled — all gated through Framer Motion's `useReducedMotion()` plus a matching CSS media-query block as a second layer of defence.
- **Content stays visible if animations fail**: `useReveal.js` now force-reveals its element after a 2.5s timeout if the IntersectionObserver never fires; `RevealImage` has the same 3s safety timeout; `index.html` got a `<noscript>` rule forcing `.rv` elements fully visible if JavaScript is off. (Being a client-rendered React app, nothing renders at all without JavaScript regardless — this covers the realistic failure mode of "JS loaded but something else on the page threw," not literal no-JS, which no CSR app can satisfy.)
- **Nothing broken**: explicitly re-tested after all changes — `BioModal` (open/close/Esc/outside-click), the Enquire modal (open via "Begin a Conversation" and the floating button, form fields present and submit button intact), the "← Back" link, brochure downloads, the Riverdale Grand 13-row pricing table (renders and scrolls exactly as before), and the Contact page form. Ran the same zero-404 asset check used in prior rounds across **all 14 project pages** after the animation changes — all still clean, no cross-project media.
- **Lazy-loading**: untouched — `RevealImage` still passes `loading="lazy"` through by default.

### Verification performed
- `npm run build` — clean, no errors (one pre-existing Vite advisory about bundle size after adding Framer Motion; not an error).
- Dev server walkthrough: homepage full scroll (hero parallax → search overlap → featured projects → markets → journey → services → Why Nobelcrest curtain → Leadership → FAQ → CTA), About page (bio popups), Contact page (form), and all 14 project detail pages on desktop, confirmed via the same scripted asset-check used in prior rounds (zero 404s, zero cross-project media on every one).
- Mobile (375px) spot-checked: homepage hero, the "Why Nobelcrest" section (confirmed it reverts to normal stacking, not pinned), and a project page with a pricing table — all render cleanly with no clipped or broken content.
- No console errors observed at any point in this testing.
- Screenshots saved to `round4-screenshots/` in the session scratchpad (not committed): homepage hero at rest, the curtain overlap mid-scroll, the Enquire modal over the parallax hero, and the mobile hero.

### Deliberately skipped
- **Lenis smooth-scroll** — see library-choice note above.
- A third/fourth sticky-curtain location — the brief asked for "1–2 places"; two were implemented, both on the homepage as suggested.

No commits were made.

---

## 12. Pre-redesign cleanup (before branching for the tref-style redesign)

Before committing the content-complete state, found and fixed two issues the round-4 image extraction missed:

- **Price-sheet images mislabeled as photos**: `duville-avira-exterior-01/02.webp` and `riverdale-grand-exterior-01/02.webp` (carried over from the original Phase 1 WhatsApp match) turned out to be marketing price-sheet/payment-plan flyers (data tables, "New Home Deals" graphics), not building photography. Removed from both galleries and as cover images; repointed covers to `duville-avira-03-exterior-dusk.webp` and `riverdale-grand-04-exterior-towers.webp` (clean real exterior renders already added in round 4). Both projects still have 10+ real gallery images each.
- **Codename NeverBefore's teaser images revealed an unconfirmed location**: the two teaser creatives added in round 4 (`codename-neverbefore-01/02`) are generic AI-generated lifestyle images (not actual property renders) and both read "Coming Soon in Mahalunge & New Kharadi" — a location never confirmed in the published text. Removed both; the project is back to its "Images Coming Soon" placeholder state.
- **New fact confirmed**: 57 Avenue's own ad creatives (`57-avenue-01.webp`, `57-avenue-02.webp`) both independently show its MahaRERA number, **PR1260002503013** — added to `reraNumber` in config.js. These two images are legitimate branded exterior/interior renders (no price table), so they were kept.

Build verified clean after these changes; `npm run build` passes, no 404s on the affected pages.
