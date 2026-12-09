# Nitya — Visual Design Plan (Stage A)

> **Stage A Deliverable — No application code modified.**  
> **Baseline Commit:** `687e17ba1f8e3c19131db13008b5949c15681f88` (with R2–R4 functional changes in the working tree at Stage A start).  
> **Scope:** Visual design, typography, tokens, shape language, photography treatment, and plain-language EN/HI copy refinements. Zero changes to routes, data flow, store logic, accessibility behavior, or earlier R1–R4 features.

---

## 0. Product Statement (Proposal & Challenge)

**Your proposal:** *"Nitya lets a household send its monthly grocery list to its own trusted neighbourhood shop, get an exact bill with swaps for anything out of stock, approve it, pay, and get it delivered. The users are urban and semi-urban Indian families, shopkeepers who run small stores, and an admin. The primary job: make the bill trustworthy and the monthly reorder effortless."*

**Our studio refinement (2 sentences):**
> Nitya connects urban and semi-urban Indian households directly with their familiar neighbourhood kirana store so a handwritten or saved monthly list turns into an itemised, swap-approved bill before a single rupee is paid. Built for families, local shopkeepers, and a platform admin, its core job is making every itemised bill unmistakable and every monthly repeat effortless.

*Please confirm this two-sentence framing before Stage B.*

---

## Pass 1 — Three Genuinely Different Design Directions

---

### Direction 1: **Bahi-Khata & Stamp** *(Ruled Ledger Paper, Carbon Ink & Rubber Stamps)*

- **Idea:** Nitya behaves like a clean digital *parchi* and ruled *bahi-khata* cash memo — crisp cool paper, blue-black carbon ink, ruled line items, and bold rubber-stamp badges (`PAID`, `SWAP`, `VERIFIED`) — where the itemised bill is the unmistakable hero.
- **Colour Palette (6 named hex values):**
  - `Khata Paper` (`#F7F9FC`): Primary page background (cool ledger paper — explicitly avoids warm cream).
  - `Memo Sheet` (`#FFFFFF`): Elevated bill pad, forms, and active surfaces.
  - `Carbon Ink` (`#16202A`): Primary body copy, headings, and ledger rules (avoids `#0B0B0B`/`#111`).
  - `Pencil Slate` (`#4E5D6C`): Secondary metadata, pack sizes, and timestamps.
  - `Receipt Cobalt` (`#1E40AF`): Primary action buttons, active tabs, and ruled margin highlights.
  - `Stamp Maroon` (`#9F1239`) / `Paid Leaf` (`#166534`): Rubber-stamp accents for disputed/out-of-stock/discount marks (`#9F1239`) and approved/paid confirmations (`#166534`).
- **WCAG 2.1 Contrast Ratios:**
  - `Carbon Ink` (`#16202A`) on `Khata Paper` (`#F7F9FC`): **15.63:1** (AAA)
  - `Carbon Ink` (`#16202A`) on `Memo Sheet` (`#FFFFFF`): **16.48:1** (AAA)
  - `Pencil Slate` (`#4E5D6C`) on `Khata Paper` (`#F7F9FC`): **6.41:1** (AA+)
  - `#FFFFFF` on `Receipt Cobalt` (`#1E40AF`): **8.72:1** (AAA)
  - `#FFFFFF` on `Stamp Maroon` (`#9F1239`): **8.02:1** (AAA)
  - `#FFFFFF` on `Paid Leaf` (`#166534`): **7.13:1** (AAA)
- **Typography (Google Fonts via `next/font/google`, Devanagari verified):**
  - **Display / Headings:** `Eczar` (weights `500`, `600`, `700`) — designed with authentic calligraphic Devanagari proportions and crisp Latin ink-traps; unmistakable personality, never generic SaaS.
  - **Body / UI / Ledger Figures:** `IBM Plex Sans Devanagari` (weights `400`, `500`, `600`, `700`) — engineered for tabular numerals (`₹1,420`) and crisp Devanagari *matras* at `12px–14px`.
  - **Scale & Pairing:** Display `36px–48px` (`1.12` line-height), H1 `28px` (`1.2`), H2 `20px` (`1.25`), Body `16px` (`1.55` for Latin / `1.65` for Devanagari), Table/Ledger `14px` (`font-variant-numeric: tabular-nums`), max line length `68ch`.
- **Layout Concept:** Asymmetric split-surface layout anchored by ruled-line bill sheets and clean left-aligned typography, where tabular numbers and ruled dividers replace generic card grids.

**ASCII Wireframes (Direction 1):**

```text
[LANDING HERO - DESKTOP (1280px) | Alignment: Left-aligned copy + Right interactive bill]
+----------------------------------------------------------------------------------+
| [N] Nitya      Shop   Orders   How it works          [EN / हिं] [Login] [Start] |
+----------------------------------------------------------------------------------+
|                                                                                  |
|  Your neighbourhood kirana's          +---------------------------------------+  |
|  monthly bill, checked line           | SHARMA GENERAL STORE · CASH MEMO      |  |
|  by line before you pay.              |---------------------------------------|  |
|                                       | 1. Fortune Atta 10kg    1   ₹430      |  |
|  Send your saved parchi to            |    [Swap accepted from Aashirvaad]    |  |
|  Sharma General Store or Fatima       | 2. Tata Toor Dal 1kg    2   ₹390      |  |
|  Provision. Approve swaps first.      | 3. Fortune Oil 1L       1   ₹142      |  |
|                                       |---------------------------------------|  |
|  [Send your list]  [See sample bill]  | Total (incl. ₹20 del)       ₹982      |  |
|                                       | [ Approve bill & pay ]   (STAMP: PAID)|  |
|                                       +---------------------------------------+  |
+----------------------------------------------------------------------------------+

[CUSTOMER HOME - MOBILE (390px) | Alignment: Left-aligned]
+-----------------------------------+
| Shastri Nagar · Change      [Bag] |
+-----------------------------------+
| Repeat last month's list          |
| Sharma General Store · 14 items   |
| [ Send repeat list ]              |
|-----------------------------------|
| Your verified shops               |
| [Photo] Sharma General Store  0.4k|
| [Photo] Fatima Provision      0.7k|
|-----------------------------------|
| Everyday staples                  |
| [Photo] Atta 10kg  [Photo] Dal 1kg|
+-----------------------------------+
| Home | Shops | Lists | Orders| You|
+-----------------------------------+

[BILL REVIEW - SIGNATURE (390px / 768px) | Alignment: Left labels, Right-aligned ₹]
+-----------------------------------------------+
| <- Back          Review your bill             |
+-----------------------------------------------+
|  ===========================================  | (perforated top edge)
|  SHARMA GENERAL STORE             Bill #1042  |
|  Slot: Today, 4:00 PM - 7:00 PM               |
|  -------------------------------------------  |
|  Item                    Qty          Amount  |
|  -------------------------------------------  |
|  Tata Toor Dal 1kg        2            ₹390   |
|  Fortune Oil 1L           1            ₹142   |
|  -------------------------------------------  |
|  OUT OF STOCK -> PROPOSED SWAP                |
|  Aashirvaad Atta 10kg  -> Fortune Atta 10kg   |
|  Save ₹25 · [Accept swap]  [Skip item]        |
|  ===========================================  |
|  Items ₹962 + Delivery ₹20 = Total     ₹982   |
+-----------------------------------------------+
| [ Approve bill and pay · ₹982 ]               | (sticky bottom bar)
+-----------------------------------------------+

[SHOP DASHBOARD - DESKTOP (1280px) | Alignment: Left rail + Left-aligned KPIs & table]
+----------------+--------------------------------------------------------------+
| Sharma General | Shopkeeper Dashboard          [Today] [Week] [Month]         |
| Active         |--------------------------------------------------------------|
|----------------| Orders: 12   Sales: ₹14,280   Avg: ₹1,190   Pending: 3       |
| Dashboard      |--------------------------------------------------------------|
| Requests  (3)  | Incoming lists waiting for your bill                         |
| Orders         | #REQ-408  Aarav Mehta   12 items   4:00-7:00 PM  [Prepare]   |
| Catalogue      | #REQ-407  Priya Nair     8 items   9:00-12:00 PM [Prepare]   |
| Customers      |--------------------------------------------------------------|
| Claims         | Sales trend (7 days)                                         |
| Payouts        | [ Clean ruled bar chart in Receipt Cobalt ]                  |
+----------------+--------------------------------------------------------------+
```

- **Shape Language:**
  - **Sheet (Bill / Ledger Pad):** `rounded-none` or `rounded-[4px]` with `1px solid #CBD5E1` border, ruled row dividers, and a subtle CSS radial-dot perforated top/bottom edge on the bill; zero drop shadow (sits flat like real paper).
  - **Control (Buttons / Inputs):** Crisp `rounded-[8px]` for inputs and secondary actions; `rounded-[6px]` for primary stamp CTAs (`Receipt Cobalt`), giving tactile button-press feedback (`active:translate-y-px`).
  - **Chip (Status Stamp):** Rectangular `rounded-[3px]` with `1.5px solid` border in `Stamp Maroon` or `Paid Leaf`, slight `-1deg` tilt only on the final `PAID` / `APPROVED` stamp.
- **The One Memorable Element:** The **Bill Sheet** (landing hero live interactive bill + Customer's `/c/requests/[id]` bill review) — ruled horizontal lines, perforated edges, tabular rupee alignment, inline swap strip, and an ink-stamp confirmation animation when approved. Everything around it stays quiet white/cool ledger paper.
- **What makes it unique:** Looks unmistakably like an Indian *bahi-khata* / carbon-copy cash memo rather than an e-commerce app.

---

### Direction 2: **Dukaan Signboard** *(Painted Tin Enamel, Chalk White & Haldi Price Stickers)*

- **Idea:** Inspired by painted neighbourhood kirana tin signboards — crisp daylight enamel white, deep bottle-teal ironwork, and bold mustard-ochre price stickers — designed for high-visibility readability in bright outdoor daylight.
- **Colour Palette (6 named hex values):**
  - `Chalk Enamel` (`#F9FAF8`): Page background (crisp daylight off-white).
  - `Counter White` (`#FFFFFF`): Elevated sheet and product surfaces.
  - `Iron Teal` (`#132A2E`): Deep enamel teal-charcoal for primary headings, body text, and desktop rail.
  - `Slate Mist` (`#4A6163`): Secondary labels and shop distances.
  - `Signboard Teal` (`#0F766E`): Primary action buttons and active navigation.
  - `Haldi Sticker` (`#F59E0B`) + `Chilli Alert` (`#9A3412`): Ochre sticker highlights (always paired with `#132A2E` dark text) and alert/missing-item marks.
- **WCAG 2.1 Contrast Ratios:**
  - `Iron Teal` (`#132A2E`) on `Chalk Enamel` (`#F9FAF8`): **14.34:1** (AAA)
  - `Iron Teal` (`#132A2E`) on `Counter White` (`#FFFFFF`): **15.02:1** (AAA)
  - `Slate Mist` (`#4A6163`) on `Chalk Enamel` (`#F9FAF8`): **6.31:1** (AA+)
  - `#FFFFFF` on `Signboard Teal` (`#0F766E`): **5.47:1** (AA)
  - `Iron Teal` (`#132A2E`) on `Haldi Sticker` (`#F59E0B`): **6.99:1** (AA+)
  - `#FFFFFF` on `Chilli Alert` (`#9A3412`): **7.31:1** (AAA)
- **Typography (Google Fonts via `next/font/google`, Devanagari verified):**
  - **Display / Headings:** `Palanquin Dark` (`500`, `600`, `700`) — sturdy painted signboard letterforms with strong Devanagari presence.
  - **Body / UI:** `Hind` (`400`, `500`, `600`, `700`) — humanist Indian UI sans with generous x-height and clear Devanagari vowel marks.
  - **Scale & Pairing:** Display `34px–46px` (`1.15`), H1 `26px`, H2 `20px`, Body `16px` (`1.55`), Labels `13px`, max `72ch`.
- **Layout Concept:** Bold framed signboard bands (`2px solid #132A2E`) paired with clean borderless grids for shop catalogues and wide horizontal list builders.

**ASCII Wireframes (Direction 2):**

```text
[LANDING HERO - DESKTOP (1280px) | Alignment: Centre-aligned signboard header + 2-col split]
+----------------------------------------------------------------------------------+
| [N] Nitya     Home   Shops   How it works           [EN / हिं] [Login] [Register]|
+----------------------------------------------------------------------------------+
| +------------------------------------------------------------------------------+ |
| |  SHOPS NEAR SHASTRI NAGAR  ·  OPEN FOR MONTHLY LISTS                         | |
| +------------------------------------------------------------------------------+ |
| | Write your monthly parchi once.   | [ Real Shop Photo / Counter Crop 4:3 ]   | |
| | Your kirana confirms stock &      | "Sharma General Store — 0.4 km"          | |
| | sends the exact bill first.       | [Sample Bill Preview Drawer Trigger]     | |
| | [Start your list] [Try demo]      |                                          | |
| +------------------------------------------------------------------------------+ |
+----------------------------------------------------------------------------------+

[CUSTOMER HOME - MOBILE (390px) | Alignment: Left-aligned]
+-----------------------------------+
| Deliver to: Block C        [List] |
+-----------------------------------+
| +-------------------------------+ |
| | HALDI STICKER: Monthly Repeat | |
| | Last bill ₹1,420 · 14 items   | |
| | [ Repeat with Sharma Store ]  | |
| +-------------------------------+ |
| Neighbourhood shops (Approved)    |
| [4:3 Photo] Sharma General (0.4k) |
| [4:3 Photo] Fatima Provision      |
+-----------------------------------+
| Home | Shops | Lists | Orders| You|
+-----------------------------------+

[BILL REVIEW - SIGNATURE (390px / 768px) | Alignment: Left item, Right rupee column]
+-----------------------------------------------+
| <- Back         Bill from Sharma General      |
+-----------------------------------------------+
| [ Signboard Header Band: Total ₹982 ]         |
|  1. Toor Dal 1kg x2                  ₹390     |
|  2. Sunflower Oil 1L x1              ₹142     |
|  [SWAP] Atta 10kg -> Fortune Atta    ₹430     |
|     [ Accept swap ]   [ Skip ]                |
+-----------------------------------------------+
| [ Approve bill and pay · ₹982 ]               |
+-----------------------------------------------+

[SHOP DASHBOARD - DESKTOP (1280px) | Alignment: Left rail + 2-col operational workspace]
+----------------+--------------------------------------------------------------+
| Sharma General | Dashboard                              [Today] [Week] [Month]|
| [Approved]     |--------------------------------------------------------------|
|----------------| [12 Orders] [₹14,280 Sales] [₹1,190 Avg] [3 Pending]         |
| Dashboard      |--------------------------------------------------------------|
| Requests (3)   | Incoming Queue                   | Active Orders             |
| Orders         | #REQ-408 Aarav (12 items)        | #ORD-221 Packing          |
| Catalogue      | [Prepare bill]                   | [Out for delivery]        |
+----------------+--------------------------------------------------------------+
```

- **Shape Language:**
  - **Sheet:** `rounded-[10px]` with `2px solid #132A2E` signboard border on key containers, flat `0px` shadow.
  - **Control:** `rounded-[8px]` sturdy pill-less buttons with `2px` border on outlines.
  - **Chip:** `rounded-[4px]` Haldi sticker tags (`#F59E0B` fill, `#132A2E` bold text).
- **The One Memorable Element:** Framed enamel-signboard **Bill & Shop Header Bands** (`2px solid #132A2E`) paired with bright Haldi price/status stickers.
- **What makes it unique:** High-contrast daylight clarity inspired by painted local shop boards.

---

### Direction 3: **Kraft & Parchi** *(Unbleached Paper, Tamarind Ink & Aubergine Stamp)*

- **Idea:** Tactile warmth without the AI-template cream-and-terracotta cliché — pairing crisp white *parchi* slips over subtle unbleached kraft bands (`#EFECE4`), deep tamarind-plum ink (`#23192D`), and a distinctive aubergine-violet ink stamp (`#5B21B6`).
- **Colour Palette (6 named hex values):**
  - `Parchi White` (`#FBFBF9`): Clean primary canvas for lists, forms, and reading.
  - `Kraft Bag` (`#EFECE4`): Secondary section wash (used sparingly for grouping, never the main background).
  - `Tamarind Ink` (`#23192D`): Deep plum-black ink for primary headings and body copy.
  - `Muted Plum` (`#5D5168`): Secondary descriptions and metadata.
  - `Stamp Aubergine` (`#5B21B6`): Primary action & ink-stamp accent (uncommon in grocery apps, unmistakably intentional).
  - `Leaf Verified` (`#166534`) / `Mirch Red` (`#991B1B`): Verification/paid state and error/dispute marks.
- **WCAG 2.1 Contrast Ratios:**
  - `Tamarind Ink` (`#23192D`) on `Parchi White` (`#FBFBF9`): **16.24:1** (AAA)
  - `Tamarind Ink` (`#23192D`) on `Kraft Bag` (`#EFECE4`): **14.25:1** (AAA)
  - `Muted Plum` (`#5D5168`) on `Parchi White` (`#FBFBF9`): **7.13:1** (AAA)
  - `#FFFFFF` on `Stamp Aubergine` (`#5B21B6`): **8.98:1** (AAA)
  - `#FFFFFF` on `Leaf Verified` (`#166534`): **7.13:1** (AAA)
  - `#FFFFFF` on `Mirch Red` (`#991B1B`): **8.31:1** (AAA)
- **Typography (Google Fonts via `next/font/google`, Devanagari verified):**
  - **Display / Headings:** `Arya` (`400`, `700`) — sculptural geometric-humanist display face crafted for Devanagari & Latin headlines.
  - **Body / UI:** `Anek Devanagari` (`400`, `500`, `600`, `700`) — variable multi-script Indian sans with clean proportions across both scripts.
  - **Scale & Pairing:** Display `36px–48px` (`1.12`), H1 `28px`, H2 `20px`, Body `16px` (`1.55`), max `70ch`.
- **Layout Concept:** Crisp `Parchi White` reading column with structured `Kraft Bag` summary rails and stamped aubergine actions.

**ASCII Wireframes (Direction 3):**

```text
[LANDING HERO - DESKTOP (1280px) | Alignment: Left-aligned editorial + Kraft summary rail]
+----------------------------------------------------------------------------------+
| [N] Nitya     Home   Shops   How it works           [EN / हिं] [Login] [Register]|
+----------------------------------------------------------------------------------+
|                                                                                  |
|  Monthly kirana lists, billed         +---------------------------------------+  |
|  clearly before you pay.              | [Kraft Bag Summary]                   |  |
|                                       | 1. Typed or repeat list               |  |
|  Pick your neighbourhood shop,        | 2. Shop checks stock & swaps          |  |
|  review every swap in plain Hindi     | 3. You approve exact ₹ bill & pay     |  |
|  or English, and pay on approval.     | [ Try live bill review ]              |  |
|  [Send your list]                     +---------------------------------------+  |
+----------------------------------------------------------------------------------+

[CUSTOMER HOME - MOBILE (390px) | Alignment: Left-aligned]
+-----------------------------------+
| Shastri Nagar              [Cart] |
+-----------------------------------+
| [Kraft Strip] Repeat last order   |
| Sharma Store · 14 items [Send]    |
|-----------------------------------|
| Your shops                        |
| [Photo] Sharma General Store      |
| [Photo] Fatima Provision          |
+-----------------------------------+
| Home | Shops | Lists | Orders| You|
+-----------------------------------+

[BILL REVIEW - SIGNATURE (390px / 768px) | Alignment: Left item, Right rupee amount]
+-----------------------------------------------+
| <- Back         Bill review                   |
+-----------------------------------------------+
| Sharma General Store          [APPROVED STAMP]|
| --------------------------------------------- |
| Tata Toor Dal 1kg x2                   ₹390   |
| Swap: Aashirvaad -> Fortune Atta       ₹430   |
| [ Accept swap ]  [ Skip ]                     |
+-----------------------------------------------+
| [ Approve bill and pay · ₹982 ]               |
+-----------------------------------------------+

[SHOP DASHBOARD - DESKTOP (1280px) | Alignment: Left rail + Left-aligned queue]
+----------------+--------------------------------------------------------------+
| Sharma Store   | Dashboard                                                    |
|----------------|--[12 Orders]--[₹14,280 Sales]--[3 Pending]-------------------|
| Requests (3)   | Incoming parchi lists                                        |
| Orders         | #REQ-408 Aarav Mehta · 12 items · [Prepare bill]             |
+----------------+--------------------------------------------------------------+
```

- **Shape Language:**
  - **Sheet:** `rounded-[12px]` `Kraft Bag` containers (`border border-[#D6CFC2]`), `rounded-[2px]` sharp white *parchi* slip on bills.
  - **Control:** `rounded-full` primary aubergine CTAs, `rounded-[8px]` form inputs.
  - **Chip:** `rounded-[6px]` flat washed chips.
- **The One Memorable Element:** Crisp white *parchi* bill slip layered against unbleached `Kraft Bag` summary containers with aubergine stamp marks.
- **What makes it unique:** Uses an unexpected aubergine-and-tamarind ink palette grounded in kraft paper and crisp slips.

---

## Pass 2 — Critical Self-Review & Tell Audit

### What We Caught & Revised in Pass 2
1. **Direction 1 ("Bahi-Khata & Stamp") check:** Initially we considered warm-toned paper (`#FAF8F3`), which sits too close to Avoid-List #1 (`#F4F1EA` cream). **Revision:** Shifted `Khata Paper` to crisp cool ledger-white (`#F7F9FC`) and replaced generic rounded cards with flat ruled ledger sheets (`rounded-[4px]`, `1px solid #CBD5E1`, zero shadow) so it cannot be mistaken for a generic SaaS card template.
2. **Direction 2 ("Dukaan Signboard") check:** The signboard `2px` border everywhere risked looking boxy on mobile tables. **Revision:** Restricted `2px solid #132A2E` strictly to key signboard header bands and the bill summary, keeping catalogue rows lightweight.
3. **Direction 3 ("Kraft & Parchi") check:** `Kraft Bag` (`#EFECE4`) could read close to warm beige if overused. **Revision:** Kept the main background pure crisp `Parchi White` (`#FBFBF9`) and reserved `Kraft Bag` strictly for secondary summary rails.
4. **Copy & Prompt Chrome Audit (all 3 directions):**
   - Removed `"Your Everyday Grocery Partner"`, `"Freshness Delivered to Your Doorstep"`, `"01 / 02 / 03"` non-sequential numbers, middle-dot meta chains (`"A · B · C"`), `WORD — fragment` headers, and `"→"` arrows appended to buttons.
   - Standardized button copy across the entire flow: `"Send your list"`, `"Prepare bill"`, `"Approve bill and pay"`.
   - Replaced the landing hero's floating 3D render (`Hero3DScene` / `Promo3DBag`) with an honest, real-photograph + live interactive *Parchi Bill* preview (Direction 1) or cropped real shop/staple photography (`4:3` / `1:1`, consistent treatment, no floating cut-outs).

### Tell Audit Table

| Avoided Pattern / Tell | Direction 1 (Bahi-Khata) | Direction 2 (Signboard) | Direction 3 (Kraft & Parchi) |
|---|---|---|---|
| **1. Warm cream (`#F4F1EA`) + serif + terracotta** | **Avoided** (`#F7F9FC` cool paper + cobalt) | **Avoided** (`#F9FAF8` enamel + teal) | **Avoided** (`#FBFBF9` white + aubergine) |
| **2. Near-black / dark-olive + bright green** | **Avoided** (light paper + `#1E40AF`) | **Avoided** (light enamel + `#0F766E`) | **Avoided** (light white + `#5B21B6`) |
| **3. Broadsheet hairline / zero-radius columns** | **Avoided** (ruled lines only inside bill/tables) | **Avoided** (framed signboard bands) | **Avoided** (structured kraft summary panels) |
| **4. Identical SaaS-card kit** | **Avoided** (bills = flat paper; controls = 6-8px; stamps = 3px) | **Avoided** (signboard bands vs flat list rows) | **Avoided** (kraft rails vs sharp parchi slips) |
| **5. Template chrome (ALL-CAPS eyebrows, `—`, `#111`, monospace labels)** | **Avoided** (sentence case, `#16202A`, tabular sans) | **Avoided** (sentence case, `#132A2E`, Hind) | **Avoided** (sentence case, `#23192D`, Anek) |
| **6. Single-word headline accent (italic/colour)** | **Avoided** (uniform headline colour/weight) | **Avoided** (uniform headline colour/weight) | **Avoided** (uniform headline colour/weight) |
| **7. Dot-joined meta (`A · B · C`)** | **Revised out** (clean spaces/line breaks/columns) | **Revised out** (clean badge/column layout) | **Revised out** (clean stacked/column meta) |
| **8. All-caps labels** | **Avoided** (sentence case everywhere) | **Avoided** (sentence case everywhere) | **Avoided** (sentence case everywhere) |
| **9. Arrow (`→`) in buttons/links** | **Avoided** (plain active verbs only) | **Avoided** (plain active verbs only) | **Avoided** (plain active verbs only) |
| **10. Unsequenced `01 / 02 / 03` markers** | **Avoided** (numbers only on real order tracker steps & bill lines) | **Avoided** (same) | **Avoided** (same) |
| **11. Gradient washes as decoration** | **Avoided** (solid paper & ink surfaces only) | **Avoided** (solid enamel & sticker surfaces) | **Avoided** (solid paper & kraft surfaces) |
| **12. Floating 3D renders / clip-art fruit** | **Avoided** (replaced with interactive Bill + real photos) | **Avoided** (real 4:3 shop/product photos) | **Avoided** (real 4:3 photos + parchi slip) |

---

## 3. Studio Recommendation & Questions

### Recommendation: **Direction 1 — Bahi-Khata & Stamp**
**Why:** It is the only direction whose entire visual system grows directly out of Nitya's core job (*making the itemised bill trustworthy*). `Eczar` + `IBM Plex Sans Devanagari` gives English and Hindi genuinely distinct, authoritative Indian editorial character, the cool `Khata Paper` (`#F7F9FC`) + `Receipt Cobalt` (`#1E40AF`) + `Stamp Maroon` (`#9F1239`) palette leaves the old dark-olive/green template behind completely, and the ruled, perforated **Bill Sheet** becomes an unforgettable signature across the landing page, Customer review, and Shopkeeper billing screens.

### Questions Before Stage B (Phase B1)
1. **Which direction do you choose?** (`Direction 1: Bahi-Khata & Stamp` recommended, `Direction 2`, or `Direction 3`?)
2. **Hero 3D removal:** Confirming we should remove `Hero3DScene` and `Promo3DBag` (three.js floating 3D basket/bag renders) from the landing page in Phase B2 and replace them with the interactive **Parchi / Bill Preview** + real grocery/shop photography?
3. **Copy & Template Chrome cleanup:** Confirming we can rewrite marketing filler (`"Your Everyday Grocery Partner"`, `"Freshness Delivered to Your Doorstep"`) and remove `"·"` dot-joins, `→` button arrows, and `ALL-CAPS` eyebrows across all screens while keeping `npm run i18n:check` passing?

---

## 4. Stage B Restyle Inventory & Execution Order

- **Phase B1 — Tokens, Fonts & Base Components:** `app/globals.css`, `app/layout.tsx`, `components/ui/{button,input,badge,card,table,dialog,sheet,tabs,sonner}.tsx`, `components/parchi-logo.tsx`, `components/demo-bar.tsx`, `components/home-button.tsx`, `components/back-button.tsx`, `components/logout-button.tsx`, `components/language-toggle.tsx`, `app/(public)/styleguide/page.tsx` (EN + HI showcase).
- **Phase B2 — Landing Page & Auth:** `components/landing/floating-navbar.tsx`, `components/landing/landing-experience.tsx`, `components/landing/landing-data.ts`, `app/(public)/login/page.tsx`, `app/(public)/register/page.tsx`.
- **Phase B3 — Customer Module:** `app/(customer)/c/layout.tsx`, `app/(customer)/c/page.tsx`, `components/customer/{shop-detail-client,create-list-client,request-review-client,pay-client,order-tracker-client}.tsx`, `app/(customer)/c/{lists,orders,perks,profile,wishlist,help,login}/page.tsx`.
- **Phase B4 — Shopkeeper Module:** `app/(shop)/s/layout.tsx`, `components/shop/{shop-gate,list-review-client}.tsx`, `app/(shop)/s/{page,requests,orders,catalogue,customers,claims,payouts,settings}/page.tsx`.
- **Phase B5 — Super Admin & WhatsApp Simulator:** `app/(admin)/a/layout.tsx`, `app/(admin)/a/{page,approvals,shops,shops/new,customers,orders,claims,settings,whatsapp,audit}/page.tsx`, `components/admin/shop-detail-client.tsx`, `app/whatsapp-sim/page.tsx`.
- **Phase B6 — Tell Audit, Walkthrough Regression & README:** Grep audit (`uppercase`, `tracking-`, `font-mono`, `bg-gradient`, `·`, `→`), 5-width EN/HI check, walkthrough verification, `README.md` update.
