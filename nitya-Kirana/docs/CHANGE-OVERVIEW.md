# Nitya (Parchi) — Stage A Change Overview

**Baseline Git State:** `HEAD` is `d39caa220e3e2c27ad6bce14082c6cb37d2a813f` (on `master`), with existing prototype files currently unstaged in the working tree.  
**Hard Constraints Respected:** No colour, token (`app/globals.css`), font, or spacing-scale changes; no new npm packages; no code changes made in Stage A.

---

## 1. Overview of the 8 Requests

### Request 1: Real Images
- **What will change:** Replace emoji placeholders (`🍎`, `🥦`, `🥛`, `🧺`, etc.) across the landing page hero, customer dashboard, category tiles, product cards, and shop cards with real photographs stored locally in `/public/images/{products,categories,shops,hero}/` (`<= 250 KB`, max width `1200px`, WebP/JPEG). Add `/lib/images.ts` (slug, file path, EN/HI alt text, photographer, source URL, licence) and `/public/images/CREDITS.md`. Use `next/image` with `width`/`height` or `fill`, `sizes`, and `priority` only on the hero image.
- **Affected files/routes:** `/lib/images.ts`, `/public/images/CREDITS.md`, `app/(public)/page.tsx`, `components/landing/landing-experience.tsx`, `components/landing/landing-data.ts`, `app/(customer)/c/page.tsx`, `app/(customer)/c/shops/[shopId]/page.tsx`, `app/(customer)/c/wishlist/page.tsx`.
- **What will NOT change:** Mock product prices, shop logic, store schema (other than optional `imageSlug` / `nameHi` fields).
- **Risks:** Some Unsplash/Pexels pages may block automated downloads or have brand logos in frame. Mitigation: verify each photo page & licence before downloading; if any cannot be verified, render a neutral token-styled tile with the product name and list missing slugs.
- **Verification:** `next build` passes; every `<img>` renders via `next/image` with `alt` text and `<= 250 KB` file size.

### Request 2: Mobile View for Customer & Shopkeeper
- **What will change:**
  - **Customer (`/c/*`):** Sticky top bar (Home button, delivery location, language toggle, profile), 5-tab bottom bar (`Home`, `Shops`, `Lists`, `Orders`, `Profile`) with `env(safe-area-inset-bottom)` padding, 2-column product grids at `360px`, bottom-sheet cart, sticky `"Approve bill and pay"` bar on `/c/requests/[requestId]`, `>= 16px` input font size, `>= 44px` touch targets, `inputMode="numeric"` on numeric fields.
  - **Shopkeeper (`/s/*`):** Bottom tab bar (`Home`, `Requests`, `Orders`, `Catalogue`, `More`) below `768px`, sidebar only from `768px` (`md`) up. Turn `<Table>` views (`/s/requests`, `/s/catalogue`, `/s/customers`, `/s/payouts`) into stacked cards under `768px`. Stack `/s/requests/[requestId]` (customer list above matching panel) with sticky bill-total bar + `"Send bill"`. Convert `/s/orders` 5-column Kanban board into a status tab strip + card list on mobile. Ensure Recharts resize cleanly at `360px`.
- **Affected files/routes:** `app/(customer)/c/layout.tsx`, `app/(customer)/c/page.tsx`, `components/customer/*`, `app/(shop)/s/layout.tsx`, `app/(shop)/s/page.tsx`, `app/(shop)/s/requests/*`, `app/(shop)/s/orders/page.tsx`, `app/(shop)/s/catalogue/page.tsx`, `app/(shop)/s/customers/page.tsx`, `app/(shop)/s/payouts/page.tsx`.
- **What will NOT change:** Super Admin (`/a/*`) stays desktop-first (`1024px+`), existing order/bill/swap state machine.
- **Risks:** Tables/charts overflowing `360px` viewport. Mitigation: `overflow-x-hidden` on page shells, `overflow-x-auto` inside chart/table containers only, and responsive card views below `md`.
- **Verification:** Inspect at `360px`, `390px`, `768px`, and `1280px` widths.

### Request 3: English & Hindi Everywhere
- **What will change:** Expand `/lib/i18n.ts` into a complete typed dictionary (`en` and `hi`, with `// HI: machine-translated, needs native review` at the top of the Hindi section). Add language toggle on landing page, DemoBar, and each role's profile/settings menu, persisting across reloads & logout and syncing `<html lang="en|hi">`. Add `name_en` / `name_hi` to products, categories, shops, delivery slots, and statuses. Format dates/numbers/money with `en-IN` / `hi-IN` keeping `₹` and Latin digits (`numberingSystem: "latn"`). Add `scripts/i18n-check.mjs` and `"i18n:check"` script in `package.json`.
- **Affected files/routes:** `/lib/i18n.ts`, `/lib/format.ts`, `/lib/types.ts`, `/lib/mock/*`, `app/layout.tsx`, all `app/(public)/*`, `app/(customer)/*`, `app/(shop)/*`, `app/(admin)/*`, `app/whatsapp-sim/page.tsx`, `components/*`.
- **What will NOT change:** Core store keys, localStorage persistence keys, financial math.
- **Risks:** Hindi labels ~30% longer causing button/tab wrapping or clipping. Mitigation: `min-h-11`, `flex-wrap`, and `line-clamp` where appropriate.
- **Verification:** `npm run i18n:check` passes with 0 missing keys and 0 hard-coded UI strings.

### Request 4: Home Button for Customer, Shop & Admin
- **What will change:** Add a visible `<HomeButton />` (Home icon + `aria-label`, linking to `/`) in the header of every Customer, Shop, and Admin screen. Ensure `/` remains reachable while logged in without clearing sessions, and display a `"Continue to my dashboard"` button on `/` when an active session exists.
- **Affected files/routes:** `components/home-button.tsx`, `app/(customer)/c/layout.tsx`, `app/(shop)/s/layout.tsx`, `app/(admin)/a/layout.tsx`, `components/landing/floating-navbar.tsx`, `components/landing/landing-experience.tsx`.
- **What will NOT change:** Existing role navigation items.
- **Verification:** Clicking Home from `/c/*`, `/s/*`, `/a/*` navigates to `/` without logging out, and `/` shows `"Continue to my dashboard"`.

### Request 5: Logout from Profile (Customer, Shop, Admin)
- **What will change:** Add role-scoped session flags in `/lib/store.ts` (`customerSessionActive`, `shopSessionActive`, `adminSessionActive`), a `"Log out"` action with confirmation dialog in Customer Profile (`/c/profile`), Shop Settings/Sidebar (`/s/settings` & `/s/layout.tsx`), and Admin Sidebar/Settings (`/a/settings` & `/a/layout.tsx`). Logging out clears only that role's session, drafts, and cart while keeping `language` and demo data, then runs `router.replace("/")`. Add route guards in `/c/layout.tsx`, `/s/layout.tsx`, `/a/layout.tsx` redirecting unauthenticated visits to `/login` (or role sign-in). Keep `"Reset demo data"` in DemoBar unchanged.
- **Affected files/routes:** `/lib/store.ts`, `components/logout-button.tsx`, `app/(customer)/c/layout.tsx`, `app/(customer)/c/profile/page.tsx`, `app/(shop)/s/layout.tsx`, `app/(shop)/s/settings/page.tsx`, `app/(admin)/a/layout.tsx`, `app/(admin)/a/settings/page.tsx`, `app/(public)/login/page.tsx`.
- **What will NOT change:** Demo data reset behaviour, `/login` and `/register` flows.
- **Verification:** Logging out redirects via `router.replace("/")`; browser Back does not re-enter the protected dashboard; DemoBar reset still works.

### Request 6: Customer Dashboard After Login (`/c`)
- **What will change:** Structure `/c/page.tsx` in the exact requested order using real images:
  a) Top bar: Home button, delivery location, language toggle, profile;
  b) Search box (products and shops);
  c) Hero banner with real kirana shop image and `"Send your list to your shop"` button;
  d) 9 category tiles with real images (`Rice and grains`, `Atta and flour`, `Dal and pulses`, `Sugar and tea`, `Oil and ghee`, `Spices`, `Vegetables`, `Fruits`, `Dairy`);
  e) `"Repeat last month"` card if a saved list exists;
  f) `"Kitchen staples"` product grid with image, active-language name, pack size, `"from ₹X at N shops"`, and add/quantity stepper;
  g) `"Fresh vegetables"` and `"Fresh fruits"` horizontal rails;
  h) `"Shops near you"` cards with shop photo, name, distance, rating (`demo data` label), open/closed, delivery slots, `"View shop"` & `"Send my list"`.
  Tapping a product opens a Product Sheet listing nearby shops stocking it with their prices, continuing into the existing cart/list flow.
- **Affected files/routes:** `app/(customer)/c/page.tsx`, `components/customer/product-sheet.tsx`, `/lib/mock/items.ts`.
- **What will NOT change:** Existing cart, bill review, swap, and UPI mock payment flows.

### Request 7: Back Button on Every Page, Following the Flow
- **What will change:** Create `<BackButton fallbackHref={...} />` using `router.back()` when `window.history.length > 1` (and same-origin referrer/internal navigation) or `fallbackHref` from the route inventory below. Show icon + translated label on desktop, icon-only with `aria-label` on mobile. Add `<BackButton />` to every page except `/` and the role home screens (`/c`, `/s`, `/a`). Ensure multi-step flows use real routes and completed actions (`approveBillAndPay`, `sendBillForRequest`, `raiseClaim`, `logout`) use `router.replace(...)`.
- **Affected files/routes:** `components/back-button.tsx`, all non-home routes under `/c/*`, `/s/*`, `/a/*`, `/whatsapp-sim`, `/login`, `/register`, `/styleguide`.

### Request 8: Do Not Change Colour or Functionality
- **What will change:** Zero changes to `app/globals.css`, `DESIGN-OVERRIDES.md`, fonts, or spacing scale. Verify with `git diff` at the end of Stage B.

---

## 2. Complete Route Inventory & Parent Routes (Back Button Fallback)

| Route | Role / Area | Parent Route (Fallback) |
| :--- | :--- | :--- |
| `/` | Public Landing | *(none — root)* |
| `/login` | Public Auth | `/` |
| `/register` | Public Auth | `/` |
| `/styleguide` | Public Docs | `/` |
| `/whatsapp-sim` | Simulator | `/` |
| `/c` | Customer Home | *(role home — no BackButton)* |
| `/c/login` | Customer Sign-in | `/` |
| `/c/shops/[shopId]` | Customer Shop | `/c` |
| `/c/list/new` | Create & Send List | `/c` |
| `/c/requests/[requestId]` | Wait / Quotes / Bill Review | `/c/orders` |
| `/c/pay/[orderId]` | Mock UPI Pay | `/c/requests/[orderId]` |
| `/c/orders` | Customer Orders | `/c` |
| `/c/orders/[orderId]` | Order Tracker & Claim | `/c/orders` |
| `/c/lists` | Saved Monthly Lists | `/c` |
| `/c/wishlist` | Customer Wishlist | `/c` |
| `/c/perks` | Priority Slots Perk | `/c` |
| `/c/help` | Customer Help | `/c` |
| `/c/profile` | Customer Profile | `/c` |
| `/s` | Shop Home | *(role home — no BackButton)* |
| `/s/register` | Shop Onboarding | `/s` |
| `/s/requests` | Incoming Requests | `/s` |
| `/s/requests/[requestId]` | Split-Pane List Review | `/s/requests` |
| `/s/orders` | Active Orders Board | `/s` |
| `/s/catalogue` | Catalogue & Stock | `/s` |
| `/s/customers` | Shop Customers | `/s` |
| `/s/claims` | Shop Claims Inbox | `/s` |
| `/s/payouts` | Payouts & Statements | `/s` |
| `/s/settings` | Shop Settings | `/s` |
| `/a` | Admin Home | *(role home — no BackButton)* |
| `/a/approvals` | Shop Approvals Queue | `/a` |
| `/a/shops` | Shops Directory | `/a` |
| `/a/shops/[shopId]` | Shop Detail | `/a/shops` |
| `/a/customers` | Customers Directory | `/a` |
| `/a/orders` | All Orders | `/a` |
| `/a/claims` | Claims & Disputes | `/a` |
| `/a/settings` | Revenue & What-If | `/a` |
| `/a/whatsapp` | WhatsApp Console | `/a` |
| `/a/audit` | Audit Log | `/a` |

---

## 3. Proposed i18n Key Structure & Hard-Coded Text Audit

- **Key Structure (`/lib/i18n.ts`):**
  - `common.*` (appName, tagline, demoData, resetDemo, back, home, logout, confirmLogout, cancel, save, retry, loading, searchPlaceholder, currencyFormat)
  - `nav.*` (home, shops, lists, orders, profile, requests, catalogue, customers, claims, payouts, settings, approvals, audit, whatsapp, more, wishlist, cart)
  - `landing.*` (heroTitle, heroSubtitle, shopNow, exploreCategories, continueDashboard, categoriesTitle, featuredTitle, dealsTitle, whyUsTitle, howItWorksTitle, footerCopy)
  - `customer.*` (repeatLastMonth, sendListToShop, kitchenStaples, freshVegetables, freshFruits, shopsNearYou, fromPriceAtShops, billReview, acceptSwap, skipSwap, payAfterApproval, approveAndPay, claimIssue, priorityPerk)
  - `shop.*` (pendingLock, incomingQueue, prepareBill, sendBill, declineRequest, orderBoard, stockToggle, payoutSummary)
  - `admin.*` (dashboardTitle, approveShop, requestMoreInfo, rejectShop, whatIfTitle, projectionNote, auditLog)
  - `whatsapp.*` (greeting, pickShop, sendList, browseItems, help, talkToHuman, billArrived)
  - `status.*` (approved, pending, needs_more_info, rejected, suspended, awaiting_shop, bill_ready, paid, packing, out_for_delivery, delivered, open, credited)
  - `validation.*` (requiredField, invalidPhone, invalidOtp, emptyList, acceptTerms)
- **Current Hard-Coded Strings Found:**
  - `components/landing/landing-experience.tsx` & `floating-navbar.tsx`: all hero copy, headings, nav links, category/product labels, footer copy.
  - `app/(public)/login/page.tsx` & `register/page.tsx`: role tabs, form labels, placeholders, validation messages.
  - `app/(customer)/c/**` & `components/customer/**`: section titles, shop statuses, bill review labels, UPI sheet copy, claim form labels, FAQ text.
  - `app/(shop)/s/**` & `components/shop/**`: sidebar links, KPI titles, table headers, order board column titles, settings labels.
  - `app/(admin)/a/**`: KPI titles, approval checklist, claim ruling buttons, What-If table headers, audit labels.
  - `app/whatsapp-sim/page.tsx`: bot prompts, quick-reply buttons, toast notifications.
- **Verification Script:** `scripts/i18n-check.mjs` wired to `"i18n:check"` in `package.json` to assert key parity between `en` and `hi` and flag any remaining hard-coded JSX text literals.

---

## 4. Image Plan (Unsplash / Pexels / Pixabay — Local Files Only)

All photos will be downloaded from verified Unsplash/Pexels/Pixabay photo pages in Phase B3, resized to `max-width: 1200px` (`<= 250 KB`, WebP/JPEG), stored in `/public/images/{products,categories,shops,hero}/`, and documented with photographer, exact photo page URL, and licence (Unsplash License / Pexels License / Pixabay Content License) in `/lib/images.ts` and `/public/images/CREDITS.md`.

| Group | Slugs Needed | Target Directory | Source Site & Criteria |
| :--- | :--- | :--- | :--- |
| **Hero (1)** | `kirana-hero` | `/public/images/hero/` | Unsplash/Pexels: Indian neighbourhood grocery / kirana shop shelves (no identifiable faces/logos) |
| **Staples (14)** | `basmati-rice`, `wheat-flour-atta`, `sugar`, `tea-leaves`, `toor-dal`, `moong-dal`, `chana-dal`, `besan-flour`, `poha-flakes`, `cooking-oil`, `salt`, `turmeric-powder`, `red-chilli-powder`, `jeera-cumin` | `/public/images/products/` | Unsplash/Pexels/Pixabay: loose/bulk bowls or plain-background grains, flours, spices, oils |
| **Vegetables (9)** | `onion`, `potato`, `tomato`, `spinach`, `cauliflower`, `okra-bhindi`, `carrot`, `green-chilli`, `coriander` | `/public/images/products/` | Unsplash/Pexels: fresh loose vegetables on plain/neutral surfaces |
| **Fruits (6)** | `banana`, `apple`, `orange`, `pomegranate`, `papaya`, `mango` | `/public/images/products/` | Unsplash/Pexels: fresh whole fruits without brand stickers |
| **Dairy (3)** | `milk`, `curd-dahi`, `paneer` | `/public/images/products/` | Unsplash/Pexels: plain glass/bowl milk, curd, paneer cubes (no branded cartons) |
| **Categories (9)** | `cat-rice-grains`, `cat-atta-flour`, `cat-dal-pulses`, `cat-sugar-tea`, `cat-oil-ghee`, `cat-spices`, `cat-vegetables`, `cat-fruits`, `cat-dairy` | `/public/images/categories/` | Unsplash/Pexels: clean overhead category flat-lays |
| **Shops (8)** | `shop-sharma`, `shop-fatima`, `shop-gupta`, `shop-reddy`, `shop-agarwal`, `shop-joshi`, `shop-verma`, `shop-kothari` | `/public/images/shops/` | Unsplash/Pexels: grocery shop fronts & stocked interior aisles |

---

## 5. 360px Mobile Usability Audit (Customer & Shopkeeper)

*(Note: Code-level audit conducted; live browser screenshots were blocked earlier because Chrome remote debugging `DevToolsActivePort` was not active.)*

- **Customer (`/c/*`) Issues at 360px:**
  1. `app/(customer)/c/layout.tsx`: Missing `env(safe-area-inset-bottom)` padding on fixed bottom nav; bottom nav currently links `Categories` to `/c#categories` and `Cart` to `/c/list/new` rather than the requested `Home, Shops, Lists, Orders, Profile` + bottom-sheet cart.
  2. `app/(customer)/c/requests/[requestId]/page.tsx` (`request-review-client.tsx`): Primary `"Approve bill and pay"` button is at the bottom of a long scroll instead of a sticky bottom bar.
  3. `components/ui/input.tsx`: Uses `text-base` (`16px`) on mobile, which is good, but some compact inputs (`min-h-9 text-xs` in `create-list-client.tsx` and `shop` tables) drop below `16px`, risking iOS Safari auto-zoom.
- **Shopkeeper (`/s/*`) Issues at 360px:**
  1. `app/(shop)/s/layout.tsx`: Always renders the top/side `<aside>` navigation as a horizontal scroll strip on mobile instead of a clean bottom tab bar (`Home, Requests, Orders, Catalogue, More`) below `768px`.
  2. `app/(shop)/s/requests/page.tsx`, `catalogue/page.tsx`, `customers/page.tsx`, `payouts/page.tsx`: Render wide `<Table>` components that clip or force horizontal scrolling on `360px` instead of stacked mobile cards.
  3. `app/(shop)/s/orders/page.tsx`: Renders a multi-column Kanban grid; needs a status tab strip + card list under `768px`.
  4. `components/shop/list-review-client.tsx`: Needs a sticky bill-total + `"Send bill"` bar on mobile when stacked.

---

## 6. Regression Checklist

1. **Walkthrough 1:** Customer logs in -> sends list with out-of-stock item to Sharma General Store -> Shop prepares & sends bill with swap -> Customer accepts/skips swap, approves bill, tests UPI fail/retry, pays -> Shop advances order to Delivered -> Customer raises claim -> Admin credits claim -> Admin dashboard KPIs update.
2. **Walkthrough 2:** New shop registers -> locked pending timeline -> Admin approves -> Shop immediately appears in Customer's `"Shops near you"`.
3. **Walkthrough 3:** WhatsApp simulator creates order -> appears in Shop `/s/requests` -> Shop sends bill -> link opens Customer C7 Bill Review; `"Talk to a person"` appears in Admin `/a/whatsapp`.
4. **Admin Revenue What-If:** Changing commission/payment fees in `/a/settings` updates `/a` KPIs and `2% / 5% / 8%` table live.
5. **Token Integrity:** `git diff <baseline> -- app/globals.css DESIGN-OVERRIDES.md` shows zero changes.

---

## 7. Ambiguities / Conflicts to Confirm Before Stage B

1. **Baseline Commit:** Current working tree has uncommitted changes from earlier phases on top of `d39caa220e3e2c27ad6bce14082c6cb37d2a813f`. Should I commit the current state as the clean baseline before starting Phase B1 so `git diff <baseline> -- app/globals.css DESIGN-OVERRIDES.md` works cleanly?
2. **Design Tokens File:** `app/globals.css` currently uses the FreshCart palette (`#F1EEEA`, `#31310F`, `#609E31`, `#DFD3B1`, `#C74B13`, `#BFAE56`), while `DESIGN-OVERRIDES.md` still lists `#1B5E3F`, `#FFF8EC`, `#F2A900`. Confirming I should leave both files untouched as they are today.
3. **Category & Product Alignment (Request 6):** Request 6 specifies 9 category tiles including `Vegetables` and `Fruits`, whereas `MOCK_ITEMS` currently has 60 packaged/staple items across 7 categories. May I add fresh vegetable & fruit items (matching Request 1's list: onion, potato, tomato, spinach, cauliflower, okra, carrot, green chilli, coriander, banana, apple, orange, pomegranate, papaya, mango) to `MOCK_ITEMS`?
4. **Customer Bottom Nav Tabs (Request 2):** Request 2 asks for `(Home, Shops, Lists, Orders, Profile)` in the customer bottom bar, whereas the current layout has `(Home, Categories, Wishlist, Cart, Profile)`. I will update the bottom bar to `(Home, Shops, Lists, Orders, Profile)` and provide a floating/header Cart drawer trigger (bottom-sheet cart on mobile), while keeping `/c/wishlist` accessible from Profile/Header. Please confirm if that matches your intent.
