# Nitya — Change Overview (R4)

> **Stage A Deliverable — No application code modified.**  
> **Baseline Commit:** `687e17ba1f8e3c19131db13008b5949c15681f88`  
> **Working Tree Note:** `git status` at Stage A start showed uncommitted changes from R2/R3 in `d:\Grocerry\parchi-prototype`. No files were edited during Stage A other than creating this overview.  
> **Design Tokens & Constraints:** `AGENTS.md`, `DESIGN.md`, `DESIGN-OVERRIDES.md`, and `app/globals.css` stay **100% untouched**. No new npm packages will be added. All new/changed text uses `lib/i18n.ts` (`en` + `hi` marked `// HI: machine-translated, needs native review`) and `npm run i18n:check` must pass.

---

## 1. Component Mapping for Screenshot A & Screenshot B

> **Screenshot Note:** Live headless browser screenshots could not be captured automatically in this environment because Chrome DevTools remote debugging (`DevToolsActivePort`) is not active and `playwright` is not installed (`pw: none`). Component structure and DOM hierarchy below were verified directly from the source files alongside your uploaded screenshots.

### Screenshot A — Dark Top Bar on Landing Page (`/`)
- **Component:** `DemoBar` (`components/demo-bar.tsx`), mounted globally in `app/layout.tsx` above `<MobileViewShell>{children}</MobileViewShell>`.
- **Why it renders on `/`:** `DemoBar` only checks `if (isEmbed) return null;` (`?embed=1`), so it renders on every route including `/`, sitting directly above `FloatingNavbar` (`components/landing/floating-navbar.tsx`).

### Screenshot B — Redundant `Home` + `Nitya` Logo Block in Module Side Menus / Headers
1. **Shopkeeper (`app/(shop)/s/layout.tsx`):**
   - **Desktop sidebar top (`>= 768px`, lines 94–100):** `<div className="flex items-center justify-between border-b border-white/15 px-3 py-3.5">` containing `<HomeButton variant="light" />` + `<NityaLogo href="/s" variant="light" size="sm" />` directly above the `activeShop` name/status block.
   - **Mobile top bar (`< 768px`, lines 80–87):** `<header className="sticky top-0 z-30 ... md:hidden">` containing only `<HomeButton variant="light" />` + `<NityaLogo href="/s" variant="light" size="sm" />`.
2. **Admin (`app/(admin)/a/layout.tsx`):**
   - **Sidebar top (lines 63–69):** `<div className="flex items-center justify-between border-b border-white/15 px-3 py-3.5">` containing `<HomeButton variant="light" />` + `<ParchiLogo href="/a" variant="light" size="sm" />` directly above `<nav aria-label="Admin navigation">`.
3. **Customer (`app/(customer)/c/layout.tsx`):**
   - **Equivalent block in sticky Customer top bar (lines 125–140):** Customer has no sidebar; its secondary sticky top bar has `<HomeButton variant="light" />` + `<NityaLogo href="/c" variant="light" size="sm" className="hidden sm:inline-flex" />` on the left alongside the delivery address pill.

---

## 2. What Screenshot A (`DemoBar`) Provides on `/` & Where Each Goes

| Capability in `DemoBar` | Destination After Removal from `/` |
|---|---|
| **(a) Language switch (`EN / हिं`)** | Placed at the far upper-right of `FloatingNavbar` (`components/landing/floating-navbar.tsx`) right before **Login** and **Register** (and included in the mobile menu panel below `lg` / `768px`). Persists in `zustand` and syncs `<html lang>`. |
| **(b) Customer / Shop / Admin / WhatsApp demo entry** | Keep existing Footer Quick Links (`/c`, `/s`, `/a`, `/whatsapp-sim`) + add a compact **"Try demo"** dropdown menu in `FloatingNavbar` (and in its mobile menu) linking to Customer (`/c`), Shop (`/s`), Admin (`/a`), and WhatsApp (`/whatsapp-sim`), plus existing `/login` & `/register`. |
| **(c) `"Reset demo data"`** | **Stays inside all modules** (`/c`, `/s`, `/a`, `/whatsapp-sim`, `/login`, `/register`) where `DemoBar` continues to render. It will **not** be shown on `/` to keep the landing header clean. |
| **(d) `Home` link** | Already provided by `<NityaLogo href="/" />` on the left of `FloatingNavbar` and the `Home` link (`#top`). |

---

## 3. Dependency Check on Screenshot B Block (Navigation, Mobile, `?embed=1`, Home/Back/Logout)

- **Desktop & Real Mobile (`360`, `390`, `768`, `1024`, `1280`):** Inside `/c/*`, `/s/*`, and `/a/*`, `DemoBar` remains mounted at the very top of the viewport with `[Nitya Logo -> /]`, `Home` (`/`), `Customer`, `Shop`, `Admin`, `WhatsApp` (inline `>= 768px`, and inside the `< 768px` three-line hamburger drawer). Therefore, removing the redundant `Home` + `Nitya` block from the module sidebars/sub-headers **never** strands a user — landing page `/` is always 1 click away via `DemoBar`'s Logo or `Home`.
- **Back & Logout:** `<BackButton />` (inside module `<main>`) and `<LogoutButton />` (at the bottom of Shop/Admin sidebars, Shop mobile More sheet, and Customer Profile) are completely untouched and remain reachable on every screen.
- **Embedded Mobile View Frame (`?embed=1` in `MobileViewShell`):** Inside the `<iframe>`, `DemoBar` is hidden (`?embed=1`), while the parent desktop shell **still** renders `DemoBar` (`[Nitya Logo -> /]`, `Home`, `Exit mobile view`, `Reset demo data`, `EN / हिं`) directly above the phone frame. Bottom tabs (`Home`, `Shops`, `Lists`, `Orders`, `Profile` in Customer; `Home`, `Requests`, `Orders`, `Catalogue`, `More` in Shop) and `<BackButton />` + `<LogoutButton />` inside the iframe continue working normally.

---

## 4. Layout Side Effects & Spacing Plan

1. **Landing Page (`/`):**
   - `DemoBar` is in-flow (`sticky top-0`). Returning `null` from `DemoBar` when `pathname === "/"` removes the bar with zero leftover top gap.
   - `FloatingNavbar` (`sticky top-0 z-40 pt-3`) becomes the top of the page naturally without overlapping hero content (`hero` has `pt-8 md:pt-12`).
   - `FloatingNavbar` mobile menu (currently `lg:hidden`) will be verified at `< 768px` and `< 1024px` to ensure it includes the same links, `<LanguageToggle variant="light" />`, `"Try demo"` role links, `Login`, and `Register`, `min-h-11` (44px+) touch targets, and `Escape` / outside-tap / link-click close behavior.
2. **Shopkeeper (`app/(shop)/s/layout.tsx`):**
   - Removing the desktop sidebar top logo block starts the sidebar directly with `activeShop` name & status (`px-4 py-3.5 border-b border-white/15`), with `md:min-h-dvh` (since `DemoBar` above is `sticky top-0`).
   - Removing the redundant mobile `<header ... md:hidden>` (which only held `<HomeButton /> + <NityaLogo />`) eliminates the double dark header bar on mobile `/s`!
3. **Admin (`app/(admin)/a/layout.tsx`):**
   - Removing the sidebar top logo block starts the Admin sidebar cleanly with `<nav aria-label="Admin navigation">` (`p-2 md:p-3`).
4. **Customer (`app/(customer)/c/layout.tsx`):**
   - Removing `<HomeButton />` and `<NityaLogo />` from Customer's secondary sticky bar keeps the delivery address pill on the left and Orders / Monthly Lists / Cart / Profile on the right cleanly aligned.

---

## 5. Regression Checklist (Stage B Verification)

1. `git diff 687e17ba1f8e3c19131db13008b5949c15681f88 -- app/globals.css DESIGN-OVERRIDES.md` is empty.
2. `npm run i18n:check`, `npm run lint`, and `npm run build` pass with 0 errors after each phase.
3. `/` has no dark `DemoBar`, shows `LanguageToggle` in `FloatingNavbar` before Login/Register, has `"Try demo"` role links, and mobile menu closes on `Escape`, outside tap, and link click with `44px+` targets.
4. `/s`, `/c`, `/a` have no redundant `Home` + `Nitya` block in sidebars/sub-headers, keep `DemoBar` at top, keep Shop name/status + all nav items + Back + Logout, and have no empty gap or horizontal scroll at `360`, `390`, `768`, `1024`, `1280` in both EN and HI.
5. All 4 walkthroughs (Customer->Shop->Pay->Claim, Public Shop Reg->Admin Approve, Admin Direct Add->Sign-In->Inactive, WhatsApp Sim) remain intact.

---

## 6. Ambiguities / Confirmations Needed Before Phase B1

1. **Customer secondary top bar (`app/(customer)/c/layout.tsx`):** Customer does not have a sidebar; its redundant `<HomeButton />` + `<NityaLogo />` sits at the left of Customer's sticky sub-bar (with the delivery address pill beside it). Confirming we should remove `<HomeButton />` + `<NityaLogo />` from that Customer sub-bar as the Customer equivalent of Screenshot B?
2. **`"Try demo"` entry point on `/` (`FloatingNavbar`):** Placing a compact `"Demo"` dropdown button (linking to Customer, Shop, Admin, WhatsApp) in `FloatingNavbar` (plus keeping the Footer Quick Links) keeps the navbar uncrowded while making all 4 demos reachable from the top of `/`. Confirmed?
