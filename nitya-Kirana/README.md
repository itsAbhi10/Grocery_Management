# Nitya — Monthly Kirana List Prototype

> Clickable, mobile-first Next.js 16 prototype with mock data only. No real payments, no real WhatsApp, and no backend database.

---

## How to Run

```bash
cd nitya-Kirana
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run i18n key parity, production lint, and build checks:

```bash
npm run i18n:check
npm run lint
npm run build
npm run start
```

---

## Key Architecture & Features

- **Visual Identity — Dukaan Signboard (`app/globals.css`):** High-contrast daylight enamel palette inspired by painted neighbourhood kirana shop boards — `Chalk Enamel` (`#F9FAF8`), `Counter White` (`#FFFFFF`), `Iron Teal` (`#132A2E`), `Slate Mist` (`#4A6163`), `Signboard Teal` (`#0F766E`), `Haldi Sticker` (`#F59E0B`), `Chilli Alert` (`#9A3412`), and `Enamel Wash` (`#E6F1EF`) — paired with **Palanquin Dark** (display) and **Hind** (UI/body) via `next/font/google` (`latin` + `devanagari`), flat `2px` signboard bands on key bills/headers, `8px` controls, and `4px` Haldi sticker badges.

- **Bilingual (English & Hindi):** Persistent language toggle (`EN / हिं`) at the far upper-right of the landing navbar (`/`), the unified module header (`/c`, `/s`, `/a`, `/whatsapp-sim`, `/login`, `/register`), and in Customer Profile via `lib/i18n.ts` and `lib/format.ts` (`en-IN` / `hi-IN-u-nu-latn` with ₹ and Latin digits). Run `npm run i18n:check` to verify EN/HI key parity.
- **Landing Navigation & Unified Module Header:** `/` uses `FloatingNavbar` (with `EN / हिं`, **"Try demo"** role switcher, Login, Register, and an accessible `< lg` mobile menu) with no extra top bar. All modules (`/c`, `/s`, `/a`, `/whatsapp-sim`) use the unified top header (`[Nitya Logo -> /]` → `Home` → `Customer` → `Shop` → `Admin` → `WhatsApp`), collapsing to a three-line hamburger drawer below `768px`. On Customer (`/c/*`) and Shop (`/s/*`) at desktop/tablet widths, the **Mobile view** header toggle previews the live app inside a scaled `<iframe>` phone frame (`360` / `390` / `430` px) with `?embed=1` and cross-window `localStorage` sync.
- **Role-Scoped Sessions & One-Login-One-Shop Guards:** Independent Customer, Shopkeeper, and Super Admin sessions with route guards, **Home** (`/`), **Back** (`router.back()` with parent-route fallback), and **Log out** in every role. Logged-in shopkeepers see only their own shop and cannot open `/s/register` or create a second shop.
- **Mobile-First Customer & Shopkeeper UX:** 360px/390px/768px responsive layouts with bottom tab bars, bottom-sheet cart, sticky bill approval/send bars, stacked mobile cards, and 44px+ touch targets.
- **Local Image Registry:** `/lib/images.ts` and `/public/images/CREDITS.md` manage local product, category, shop, and hero image metadata with neutral token fallback tiles when local image files have not yet been added.

---

## Demo Walkthroughs (End-to-End)

All four surfaces (**Customer** `/c`, **Shopkeeper** `/s`, **Super Admin** `/a`, and **WhatsApp Simulator** `/whatsapp-sim`) share one live in-browser `zustand` store persisted to `localStorage`. On `/`, use the **Try demo** menu in the navbar or Footer quick links; inside any module, use the top navigation bar to switch roles, toggle English / Hindi (`EN / हिं`), or click **Reset demo data**.

### Walkthrough 1: Customer List -> Shop Bill & Swap -> UPI Pay -> Delivery -> Claim -> Admin
1. Go to `/c/login` (or `/c`) as **Customer** (`Aarav Mehta`).
2. Tap **Send my list** on **Sharma General Store** (or use **Repeat last month** on `/c`).
3. Include an out-of-stock item (e.g. `Aashirvaad Shudh Chakki Atta 10 kg`) and send the list.
4. Switch to **Shop** in the Demo bar (`/s/requests`), open the new request, and use the split-pane **List Review** (`/s/requests/[requestId]`) to propose a swap and click **Send bill to customer**.
5. Switch back to **Customer** (`/c/requests/[requestId]`), tap **Accept** or **Skip** on the proposed swap, and tap **Approve bill and pay**.
6. On `/c/pay/[orderId]`, test **Simulate payment failure & retry state** (shows *"Payment pending — you will not be charged twice"*) and then complete payment with **Pay ₹X**.
7. Switch to **Shop** (`/s/orders`), advance the order through **Packing** -> **Out for delivery** -> **Delivered**.
8. Switch to **Customer** (`/c/orders/[orderId]`), rate the shop, and submit a **Something missing or wrong?** claim.
9. Switch to **Admin** (`/a/claims`) to credit the claim, and check `/a` to see live KPIs update.

### Walkthrough 2: Public Shopkeeper Self-Registration -> Admin Approval -> Live for Customers
1. While logged out of Shopkeeper (or from `/login` → **Seller** → **Register your shop**), open `/register?role=seller`, fill in store details, and submit.
2. Observe `/s` shows the pending-approval status screen (customers cannot see the shop yet).
3. Switch to **Admin** → **Approvals** (`/a/approvals`), tick the verification checklist, and click **Approve**.
4. Switch to **Customer** (`/c`) and `/whatsapp-sim`: the newly approved shop now appears immediately.

### Walkthrough 3: Admin Direct Add Shop -> Owner Sign-In -> Set Inactive
1. Switch to **Admin** → **Shops** (`/a/shops`) and click **Add shop** (`/a/shops/new`).
2. Enter English & Hindi shop names, owner name, phone number, address, delivery slots, tick mock KYC checklist, select **Active**, and click **Create shop**.
3. Switch to **Customer** (`/c`) and `/whatsapp-sim`: the new Active shop is immediately visible.
4. Go to `/login` → **Seller**, enter the phone number Admin entered and any 4-digit OTP, and sign in: the owner sees their own empty dashboard with the shop's name (and no dropdown or option to add another shop).
5. Switch to **Admin** → **Shops** (`/a/shops`), click **Set Inactive** on the shop. Verify it disappears from Customer (`/c`) and `/whatsapp-sim`, while `/s` displays `"Your shop is currently inactive. Contact the admin."`.

### Walkthrough 4: WhatsApp Simulator -> Shop Queue -> Bill Review & Admin Handoff
1. Open `/whatsapp-sim` and tap **Say Hi** (or type `Hi`).
2. Pick a shop -> tap **Send my list** -> enter items or tap **Use sample list**.
3. Switch to **Shop** (`/s/requests`) to see the WhatsApp order in the incoming queue, or tap **Simulate shop bill reply** in the chat and click **Open bill review** to jump straight to C7.
4. Tap **Help** -> **Talk to a person** in chat, then open **Admin** -> **WhatsApp Bot** (`/a/whatsapp`) to see and resolve the handoff ticket.

### Walkthrough 5: Customer Account Menu, Support Inbox, Addresses, Wishlist & Privacy
- **(a) Need help? (`/c/account/help`):** Open **Profile / Account** (`/c/account`) → **Need help?**, search the 24 bilingual FAQs, use topic shortcuts (including **Order status** and **Missing or wrong item**), and test **Was this helpful? Yes / No**.
- **(b) Customer support & Admin inbox (`/c/account/support` ↔ `/a/support`):** Raise a support request with category, optional order, and mock photo upload. Switch to **Admin** → **Support** (`/a/support`), open the ticket, change status to **In progress**, and send a reply. Switch back to **Customer** to see the unread reply badge on `/c/account` and `/c/account/support`, then mark resolved or reopen within 7 days.
- **(c) Order history & Reorder (`/c/orders` & `/c/orders/[orderId]`):** Filter the 12+ demo orders by status, date range, or shop, open an order detail, download the `.txt` invoice, or click **Order again** to preload items into `/c/list/new`.
- **(d) Address book & Wishlist (`/c/account/addresses` & `/c/account/wishlist`):** Add/edit addresses, test the active-order delete guard, set a default address (updating mock shop distances and the AddressPicker in `/c/list/new` and `/c/pay/[orderId]`). Tap the heart icon on any product or shop card to toggle Wishlist with an Undo toast, view **Products** / **Shops** tabs, and use **Add all available to list**.
- **(e) Account privacy (`/c/account/privacy`):** Toggle optional privacy preferences (locked choices remain explained), click **Download my data** for a JSON export, and verify **Delete my account** blocks while active orders exist and requires typed confirmation (`DELETE` / `हटाएं` / phone number) when clear.

---

## Customer Account & Admin Support Routes

- `/c/account` — Account hub (desktop split-pane / mobile full-screen list)
- `/c/account/help` — Need help? (FAQ search, topic shortcuts, helpfulness feedback)
- `/c/account/support` & `/c/account/support/[ticketId]` — Customer support requests & thread view
- `/c/orders` & `/c/orders/[orderId]` — Month-grouped Order history, filters, reorder, invoice download
- `/c/account/addresses` — Saved Address book (max 10, default selection, active-order guard)
- `/c/account/wishlist` — Your wishlist (Products & Shops tabs, unavailable state, bulk add to list)
- `/c/account/privacy`, `/c/account/privacy/policy`, `/c/account/privacy/terms` — Account privacy, JSON export, account deletion, and draft policy/terms
- `/a/support` & `/a/support/[ticketId]` — Super Admin Support inbox

---

## Data Model (`/lib/types.ts`)

Core entities in `lib/types.ts` and `lib/store.ts`:
- `Shop`, `Item` (everyday kirana staples, pulses, spices, dairy, and fresh vegetables & fruits across categories)
- `List`, `ListLine` (with `exact` / `likely` / `unmatched` confidence)
- `Bill`, `BillLine`, `Swap`
- `Order`, `Claim`, `Customer`, `CustomerAddress`, `PrivacySettings`
- `SupportTicket`, `TicketMessage`, `FaqItem`, and customer wishlist arrays (`wishlistItemIds`, `wishlistShopIds`)
- `ShopApproval`, `AdminSettings` (commission %, UPI/card fee %, delivery model, priority-slot threshold)
- `WhatsAppMessage`, `WhatsAppHandoff`, `AuditEntry`

---

## What Is Mocked (Replace Before Production)

- **Authentication:** Phone + 4-digit OTP accepts any 4 digits.
- **Payments:** UPI app selection, failure/retry, and card checkout are simulated in-browser.
- **WhatsApp Business API:** `/whatsapp-sim` is an interactive client-side chat simulator.
- **Document Verification (KYC):** Shop licence, Shop Act, FSSAI, GST, and ID proof uploads are mock file cards.
- **Delivery & Notifications:** Slot confirmations, Call/WhatsApp buttons, and monthly reminders are simulated.
- **Analytics Projections:** The Admin Settings **What-If** panel (`2% / 5% / 8%`) is explicitly labelled **Projection from demo data**, not a financial forecast.
- **Privacy & Legal Copy:** Consent explanations, data-retention rules, account-deletion copy, and `/c/account/privacy/policy` & `/c/account/privacy/terms` are **placeholders requiring legal review before production launch**.
