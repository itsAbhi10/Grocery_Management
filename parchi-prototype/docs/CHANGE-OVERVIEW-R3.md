# Nitya — Change Overview (R3)

> **Stage A Deliverable — No application code modified.**  
> **Baseline Commit:** `687e17ba1f8e3c19131db13008b5949c15681f88`  
> **Working Tree Note:** `git status` at Stage A start showed uncommitted changes in `d:\Grocerry\parchi-prototype` from the previously completed R2 phases (`README.md`, `package.json`, `lib/*`, `components/*`, `app/*`). No files were modified during Stage A aside from creating this document.  
> **Design Tokens & Constraints:** `AGENTS.md`, `DESIGN.md`, `DESIGN-OVERRIDES.md`, and `app/globals.css` (`#F1EEEA`, `#31310F`, `#609E31`, `#DFD3B1`, `#C7B3A2`, `#C74B13`, `#BFAE56`, `#B1B69E`, `Baloo 2`, `Noto Sans`, spacing scale) remain **100% untouched**. No new npm packages will be added. All new/changed text goes through `lib/i18n.ts` (`en` + `hi` marked `// HI: machine-translated, needs native review`), and `npm run i18n:check` must pass.

---

## 1. Current Global Header & Role Headers (Baseline Inventory)

> **Screenshot Note:** Live headless browser screenshots at `1280` and `390` wide could not be captured automatically in this environment because Chrome DevTools remote debugging (`DevToolsActivePort`) is not active and Playwright is not installed (`pw: none`). Below is the exact component-by-component structural inventory observed in code:

1. **Global Role-Switcher Bar — `components/demo-bar.tsx`** (mounted in `app/(customer)/c/layout.tsx`, `app/(shop)/s/layout.tsx`, `app/(admin)/a/layout.tsx`, and landing):
   - Left: `DEMO` badge (`bg-accent-turmeric`) + role links: `Customer` (`/c`), `Shop` (`/s`), `Admin` (`/a`), `WhatsApp` (`/whatsapp-sim`) — **missing `Home` (`/`) and missing `[logo + app name]`**.
   - Right: Language toggle button (`EN / हिं` — duplicates the role header toggles), `Reset demo data` button, and `X` dismiss button.
2. **Landing Page Header — `components/landing/floating-navbar.tsx`**:
   - Left: `<NityaLogo href="/" />`.
   - Center (`lg:flex`): in-page anchor links (`#top`, `#featured`, `#categories`, `#deals`, `#why-us`).
   - Right: `<LanguageToggle variant="light" />`, search toggle, cart sheet trigger, `"Continue to my dashboard"` / Sign in CTA, and mobile Sheet menu (`< lg`).
3. **Customer Header — `app/(customer)/c/layout.tsx`**:
   - Top bar (`sticky top-0`): `<HomeButton />` + `<NityaLogo href="/c" />` + delivery address pill + `<LanguageToggle />` + Cart Sheet trigger + Profile icon link.
   - Bottom tab bar (`md:hidden`): `Home`, `Shops`, `Lists`, `Orders`, `Profile`.
4. **Shopkeeper Header & Sidebar — `app/(shop)/s/layout.tsx` & `components/shop/shop-gate.tsx`**:
   - Mobile header (`< 768px`): `<HomeButton />` + `<NityaLogo href="/s" />` on left; `<LanguageToggle />` on right.
   - Desktop sidebar (`>= 768px`): `<HomeButton />` + `<NityaLogo href="/s" />` + `<LanguageToggle />` at top, active shop summary, 9 nav links (including `/s/register`), `<LogoutButton />`.
   - Every `/s/*` page renders `<ShopHeaderBar />` (`components/shop/shop-gate.tsx`) containing the **Active Shop `<select>` dropdown** and **`+ Register shop` link** (`/s/register`).
5. **Admin Header & Sidebar — `app/(admin)/a/layout.tsx`**:
   - Sidebar (`md:w-64`): `<HomeButton />` + `<ParchiLogo href="/a" />` + `<LanguageToggle />` at top, 9 admin nav links, `<LogoutButton />`.
6. **WhatsApp Simulator Header — `app/whatsapp-sim/page.tsx`**:
   - Above phone frame: `<HomeButton />`, `<BackButton fallbackHref="/" />`, `<LanguageToggle />`.

> **Target Unified Global Header (Requests 4, 5, 6, 7, 9):**
> Replace/upgrade the top navigation bar into a unified, responsive global header (`components/global-header.tsx` or updated `components/demo-bar.tsx` integrated cleanly across all layouts) with:
> - **Left:** `[Logo + Nitya name]` (links to `/`)
> - **Inline desktop nav (`>= 768px`):** `Home` (`/`) → `Customer` (`/c`) → `Shop` (`/s`) → `Admin` (`/a`) → `WhatsApp` (`/whatsapp-sim`), with active token highlight.
> - **Right:** `[Mobile view]` toggle button (only when on `/c/*` or `/s/*` and viewport `>= 768px`) + `[EN / हिं]` Language toggle at far upper-right + (below `768px`) three-line Hamburger button (`aria-label`, `aria-expanded`, opens accessible drawer/panel with `Home`, `Customer`, `Shop`, `Admin`, `WhatsApp`).
> - Remove duplicate Language toggles from the role sidebar/mobile headers where they sit next to logos, while keeping Profile-menu language toggle if already present.

---

## 2. Shop Creation, Registration & Switching Inventory (`STAYS` vs `GOES`)

| Location | File / Symbol | Current Behaviour | Action |
|---|---|---|---|
| Public registration page | `app/(public)/register/page.tsx` (`role === "seller"`) | Public registration with `registerShop(...)` + sets pending state | **STAYS** (for logged-out visitors; also linked from `/login` as `"New shopkeeper? Register"`) |
| Shop sign-in page | `app/(public)/login/page.tsx` | Seller tab has shop `<select>` dropdown + email/password | **CHANGES** (Request 1: sign-in by registered phone + mock 4-digit OTP; demo phone hints; if not found: `"No shop is registered with this number."` + `"Register your shop"` & `"Contact admin"` actions) |
| Shop module `/s/register` route | `app/(shop)/s/register/page.tsx` | Form to register a new shop from inside `/s`, plus `"View / update documents"` link from pending gate | **GOES / GUARDED** (If `shopSessionActive === true`, immediately redirect to `/s` with toast/banner: `"You already have a shop. To add another, please contact the admin."`. Logged-out visitors are redirected to `/register?role=seller` or public registration) |
| Shop sidebar & mobile "More" nav | `app/(shop)/s/layout.tsx` (`navItems` item `/s/register`) | Shows `"Onboarding"` (`/s/register`) link in sidebar & mobile More sheet | **GOES** (Removed completely from Shopkeeper navigation) |
| Per-page Shop header bar | `components/shop/shop-gate.tsx` (`ShopHeaderBar`) | Shows `"Active shop:"` `<select>` dropdown + `"+ Register shop"` button on all 8 `/s/*` pages | **GOES** (Dropdown and Register button removed; replaced with clean page title/subtitle + active shop's own name/status badge) |
| Pending / Approval gate | `components/shop/shop-gate.tsx` (`ShopApprovalGate`) | Shows pending / `needs_more_info` / `rejected` timeline + `"View / update documents"` (`/s/register`) | **STAYS (adapted)** — Status screen stays for pending / `needs_more_info` / `rejected`; remove `/s/register` link so logged-in shopkeeper cannot open registration; add Inactive (`suspended`) banner (`"Your shop is currently inactive. Contact the admin."`) |
| Store action `registerShop` | `lib/store.ts` (`registerShop`) | Unconditionally creates a new shop and sets `activeShopId` | **GUARDED** — Rejects call if `shopSessionActive === true` (returns `null` / throws no-op); only succeeds when logged out (`!shopSessionActive`) or via new `adminCreateShop` action |
| Store action `setActiveShop` | `lib/store.ts` (`setActiveShop`) | Exposed in UI dropdowns inside `/s` | **RESTRICTED** — Removed from all `/s` UI; only set by sign-in (`loginShopByPhone`) or public registration / demo reset |
| Admin Approval Queue | `app/(admin)/a/approvals/page.tsx` | Approves, requests more info, or rejects pending shop registrations | **STAYS** (Unchanged) |
| Admin Shops Directory & Detail | `app/(admin)/a/shops/page.tsx`, `components/admin/shop-detail-client.tsx` | Lists shops; Detail page has Suspend/Reactivate | **ENHANCED** (Add `"Add shop"` button + `/a/shops/new` page + Edit shop modal/drawer + Active/Inactive toggle from both directory and detail page) |

---

## 3. Shop Visibility Matrix (After Changes)

| Shop Status | Customer (`/c`, search, quote requests) | WhatsApp Simulator (`/whatsapp-sim`) | Shopkeeper (`/s`) | Super Admin (`/a/shops`, `/a/approvals`) |
|---|---|---|---|---|
| **Pending** (`pending`) | Hidden | Hidden | Sees **only own shop** on pending-approval status screen | Visible in Directory & Approvals Queue |
| **Needs more info** (`needs_more_info`) | Hidden | Hidden | Sees **only own shop** on status screen with admin remarks | Visible in Directory & Approvals Queue |
| **Rejected** (`rejected`) | Hidden | Hidden | Sees **only own shop** on rejected status screen | Visible in Directory & Approvals Queue |
| **Active** (`approved`) | **Visible** & orderable | **Visible** & selectable | Sees **only own shop** full dashboard & orders | Visible in Directory (can edit / set Inactive) |
| **Inactive** (`suspended`) | Hidden (cannot send new lists/quotes; `/c/shops/[id]` blocked) | Hidden | Sees **only own shop** + banner `"Your shop is currently inactive. Contact the admin."` + existing orders still visible to complete; no new requests | Visible in Directory (can edit / set Active) |

---

## 4. Detailed Plan for Each of the 9 Requests

### Request 1: Shop Onboarding (Self-Reg Stays, Admin Can Add, No 2nd Shop From Login)
- **What changes:**
  - Keep `app/(public)/register/page.tsx` (support `?role=seller` pre-selection) and `app/(admin)/a/approvals/page.tsx` intact.
  - Guard `app/(shop)/s/register/page.tsx` (redirect to `/s` with message if `shopSessionActive`) and guard `registerShop` in `lib/store.ts`.
  - Update `app/(public)/login/page.tsx` Seller mode: replace shop `<select>` with **Registered phone number** + **4-digit OTP** (any 4 digits), plus a small clearly-labelled **Demo shop phone numbers** hint box. If phone not found, display `"No shop is registered with this number."` with `"Register your shop"` (`/register?role=seller`) and `"Contact admin"` (mock contact details modal/card). If shop is `pending` / `needs_more_info` / `rejected`, sign-in routes to `/s` showing `ShopApprovalGate` status screen; if `approved` or `suspended` (Inactive), routes to `/s` dashboard (with Inactive banner if `suspended`).
  - Add Admin **Add shop** flow (`app/(admin)/a/shops/new/page.tsx` + `"Add shop"` button in `app/(admin)/a/shops/page.tsx`) with: Shop name (EN & HI), Owner name, Owner phone, Address + map placeholder, Delivery radius, Opening hours, Delivery slots, mock KYC upload cards (Municipal Shop Licence, Shop Act, FSSAI, GST optional, Owner ID Proof) + verification checklist, and Status (`Active` / `approved` or `Inactive` / `suspended`). Saves via `adminCreateShop` in `lib/store.ts`, writes an `AuditEntry`, shows toast, and appears immediately in `/a/shops` (and `/c` + `/whatsapp-sim` if Active).
  - Add Admin **Edit shop** + **Active / Inactive** toggle on `app/(admin)/a/shops/page.tsx` and `components/admin/shop-detail-client.tsx`.
- **What does NOT change:** Public registration form logic, pending approval timeline, Admin Approvals Queue workflow.
- **Risks:** Phone formatting differences (`98101 23401` vs `9810123401`) on login lookup. **Mitigation:** Normalize phone strings by stripping spaces/dashes/`+91` during lookup.
- **Verification:** Walkthrough 2 (public reg → admin approve → customer visible) and New Walkthrough 3 (admin add Active → customer & WA visible → owner sign-in → admin set Inactive → hidden from customer, banner shown).

### Request 2: Shop Visibility Rules
- **What changes:**
  - Verify every Customer & WhatsApp selector filters strictly by `s.status === "approved"` (`app/(customer)/c/page.tsx`, `components/customer/create-list-client.tsx`, `components/customer/shop-detail-client.tsx`, `app/whatsapp-sim/page.tsx`).
  - In `app/(shop)/s/*`, when `activeShop.status === "suspended"` (Inactive), show a prominent banner `"Your shop is currently inactive. Contact the admin."` while keeping existing orders accessible in `/s/orders` so they can be fulfilled, and block new list creation from customers.
- **What does NOT change:** Super Admin continues to see all shops across all statuses.
- **Risks:** Customer holding an existing link to `/c/shops/[shopId]` when shop becomes Inactive. **Mitigation:** `ShopDetailClient` checks `shop.status !== "approved"` and renders `"Shop not available"`.
- **Verification:** Toggle a shop to Inactive in Admin, confirm disappearance in `/c`, `/c/list/new`, `/c/shops/[id]`, and `/whatsapp-sim`, while existing orders remain visible in `/s/orders`.

### Request 3: Remove "Active shop" Dropdown and "Register shop" From Shop Module
- **What changes:**
  - Edit `components/shop/shop-gate.tsx` (`ShopHeaderBar`) to remove the `<select id="shop-switcher">` dropdown and `<Link href="/s/register">` button. Display the page title, subtitle, and a read-only pill showing the logged-in shop's name + status.
  - Edit `app/(shop)/s/layout.tsx` to remove `/s/register` from `navItems` and `moreItems`.
  - Check desktop & mobile header alignment on `/s/*` after removal.
- **What does NOT change:** Page titles, subtitles, and core tab/sidebar structure.
- **Verification:** Inspect all `/s/*` routes at 360px and 1280px to confirm zero dropdowns, zero register links, and aligned header.

### Requests 4 & 5: Header Order + Logo & Name at Upper Left
- **What changes:**
  - In the top global navigation (`components/demo-bar.tsx` refactored or paired with a unified `GlobalHeader`), enforce exact left-to-right order:
    `[Nitya Logo + Name -> /]` → `Home` (`/`) → `Customer` (`/c`) → `Shop` (`/s`) → `Admin` (`/a`) → `WhatsApp` (`/whatsapp-sim`).
  - Highlight active route using existing FreshCart tokens (`bg-surface-white text-ink` or `bg-brand-green text-white` on `#31310F` bar).
- **What does NOT change:** Existing role-switching behavior when clicking `Customer`, `Shop`, `Admin`, `WhatsApp`.
- **Verification:** Check order and active highlight across `/`, `/c`, `/s`, `/a`, `/whatsapp-sim`.

### Request 6: Language Toggle at Upper Right
- **What changes:**
  - Place `<LanguageToggle />` at the far upper-right corner of the main global header.
  - Remove duplicate language toggles from `app/(customer)/c/layout.tsx` header, `app/(shop)/s/layout.tsx` mobile/sidebar header, `app/(admin)/a/layout.tsx` sidebar header, and `components/landing/floating-navbar.tsx` (in front of logo/menu), keeping the toggle in Customer Profile (`app/(customer)/c/profile/page.tsx`) if already there.
- **What does NOT change:** Persistence in `zustand` store and `<html lang>` sync via `HtmlLangSync`.
- **Verification:** Toggle EN ↔ HI from upper right, reload page, log out, confirm persistence and `<html lang>`.

### Request 7: Responsive Hamburger Menu (< 768px)
- **What changes:**
  - Breakpoint: **`768px` (`md`)**. Below `768px`, collapse inline links into a three-line Menu button (`Menu` icon, switches to `X` when open) at the upper right beside the Language toggle; `[Logo + Name]` stays on the left.
  - Opening the panel shows `Home`, `Customer`, `Shop`, `Admin`, `WhatsApp` in that order, each `min-h-11` (44px+), active item highlighted, `max-h-dvh overflow-y-auto`, safe-area padding, Hindi text non-clipping.
  - Accessibility: `aria-label`, `aria-expanded`, closes on `Escape`, outside tap, or link click; focus moves into panel and returns to trigger button on close; background body scroll locked while open; `prefers-reduced-motion` respected.
- **Verification:** Test keyboard (`Tab`, `Escape`), focus return, scroll lock, and EN/HI rendering at `360` and `390` wide.

### Request 8: Fit Everything to the Screen
- **What changes:**
  - Audit and apply layout-only fixes across routes (`min-h-dvh`, `max-w-full`, `min-w-0` on flex/grid children, wrapping for long EN/HI labels, `overflow-x-auto` wrappers around every `<Table>`, `max-h-[90dvh] overflow-y-auto` on dialogs/sheets, `text-base` inputs on mobile, `min-h-11` touch targets).
  - Fix specific code risks found in Stage A audit (see Section 6 below).
- **What does NOT change:** Colours, font sizes scale, spacing tokens in `app/globals.css`.
- **Verification:** `document.documentElement.scrollWidth <= window.innerWidth` across routes at `360`, `390`, `768`, `1024`, `1280` in both EN and HI.

### Request 9: Mobile View Button for Customer and Shop
- **What changes:**
  - Add a `"Mobile view"` toggle button (phone icon + translated label, `aria-pressed`) in the upper-right global header next to Language toggle, shown **only** when `pathname.startsWith("/c") || pathname.startsWith("/s")` AND viewport `>= 768px` (`hidden md:inline-flex`), and **never** inside the hamburger menu, `/`, `/a`, or `/whatsapp-sim`.
  - When enabled (`mobileViewEnabled` + `mobileViewWidth: 360 | 390 | 430` persisted in store per module `customer` / `shop`), render the normal desktop global header + demo controls around a centred plain rounded-rectangle bezel (`border-[#C7B3A2] bg-[#31310F]` notchless frame using existing tokens only) containing an `<iframe>` pointing to the current route with `?embed=1`.
  - Add width selector chips (`360 px`, `390 px` default, `430 px`) with matching heights (`740` / `844` / `932` px), and proportional `transform: scale(...)` down-scaling (with wrapper height adjusted, never `> 1`) when viewport height is shorter than the frame, plus `"Exit mobile view"` on the button and `Escape` key support.
  - Inside `?embed=1`, `DemoBar` / global header is hidden so the iframe renders only the mobile app shell (its own Home/Back/Logout/bottom tabs).
  - Sync between parent & iframe:
    - Same-origin `window` `"storage"` event listener triggers `useParchiStore.persist.rehydrate()` so login, logout, language, cart, and order updates sync immediately.
    - `postMessage` (`type: "nitya:route"`, `pathname`) from iframe keeps parent URL in sync (`window.history.replaceState` or `router.replace`) so reload reopens the same screen in mobile view.
    - Switching global header to Admin or WhatsApp turns Mobile view off automatically.
- **Iframe Risks & Mitigations:**
  - *Security headers:* Checked `next.config.ts` — no `X-Frame-Options: DENY` or `frame-ancestors 'none'` header is configured, so same-origin `<iframe>` is permitted without weakening any security header.
  - *Storage / Cookies:* Same-origin `localStorage` is shared, though Zustand only hydrates once on mount unless notified. **Mitigation:** Listen to `window.addEventListener("storage", ...)` and call `useParchiStore.persist.rehydrate()`.
  - *Route guards inside iframe:* If a user logs out inside the iframe, `useEffect` in `/c/layout.tsx` or `/s/layout.tsx` redirects to `/c/login` or `/login` inside the frame, and the `storage` rehydrate logs out the parent too (or syncs session state).
  - *Focus trapping:* Add translated `title` to `<iframe>`; `Escape` on parent `window` exits mobile view; focus stays reachable on parent controls.

---

## 5. Walkthroughs & Regression Checklist

- **Walkthrough 1 (Unchanged):** Customer sends list with out-of-stock item → Shop sends bill with swap → Customer approves & pays → Shop delivers → Customer raises claim → Admin credits → Dashboard KPIs update.
- **Walkthrough 2 (Unchanged):** New shopkeeper registers on `/register?role=seller` → sees pending screen on `/s` → Admin approves in `/a/approvals` → shop appears in Customer `/c` and `/whatsapp-sim`.
- **New Walkthrough 3:** Admin adds a new shop directly as **Active** via `/a/shops/new` → shop appears immediately in Customer `/c` and `/whatsapp-sim` → Owner signs in on `/login` with the phone number Admin entered (any 4-digit OTP) → sees empty dashboard with the shop's name → Admin sets shop **Inactive** → shop disappears from Customer `/c` & `/whatsapp-sim` → Owner sees `"Your shop is currently inactive. Contact the admin."` banner.

---

## 6. Viewport Fit Audit (Code-Level Findings Across 360 / 390 / 768 / 1024 / 1280)

1. `app/(admin)/a/shops/page.tsx`, `customers/page.tsx`, `orders/page.tsx`, `settings/page.tsx`, `audit/page.tsx`, `page.tsx`: `<Table>` components sit directly inside `<CardContent className="p-0">` without an explicit `overflow-x-auto` wrapper on all outer containers, and `min-w-60` on search inputs can squeeze narrow viewports (`360px`).
2. `app/(shop)/s/requests/page.tsx`, `catalogue/page.tsx`, `customers/page.tsx`, `payouts/page.tsx`: Desktop `<Table>` needs guaranteed `overflow-x-auto` inside its container at `768px`–`1024px`.
3. `app/whatsapp-sim/page.tsx`: Phone frame uses fixed `h-[640px]`, which can overflow vertically on short mobile viewports (`< 700px` height); change to `h-[min(640px,calc(100dvh-11rem))]` or `max-h-[640px] min-h-[420px]`.
4. `app/(shop)/s/layout.tsx` & `app/(admin)/a/layout.tsx`: Use `min-h-screen` and `md:min-h-[calc(100vh-44px)]` — convert to `min-h-dvh` for mobile Safari/Chrome address-bar safety.
5. Long Hindi / English shop names and button labels in `ShopHeaderBar`, `FloatingNavbar`, and `DemoBar`: verify `min-w-0`, `truncate` / `whitespace-normal`, and `text-wrap` so 30% longer Hindi strings never cause horizontal page overflow.

---

## 7. Ambiguities & Questions Before Starting Stage B

Please confirm these points (or tell me if you prefer something else):
1. **Multi-shop owner:** Per your default, **1 phone login = 1 shop**. If an owner has a second shop, the Admin adds it as a separate shop with its own phone number. Confirmed?
2. **Shop sign-in (`app/(public)/login/page.tsx`) vs Password:** Request 1 says *"The owner can then sign in with the phone number the admin entered (mock OTP, any 4 digits)."* Currently `/login` uses a unified email/phone + password form for Customer, Seller, and Admin. For the Seller tab on `/login`, should we switch the Seller tab specifically to **Registered phone number + 4-digit OTP (any 4 digits)** while keeping Customer & Admin as they are?
3. **Uncommitted working tree:** `git status` had uncommitted changes from R2 at the start of Stage A. Should I leave them as-is while implementing R3, or commit R2 first before Phase B1?
