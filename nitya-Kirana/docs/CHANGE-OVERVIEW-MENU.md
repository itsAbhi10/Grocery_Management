# Nitya — Customer Account Menu & Six Screens Overview (Stage A)

> **Stage A Deliverable — No application code modified.**  
> **Baseline Commit:** `3d1f0728cdef4d19aada9c9a43c9f553359a2542` (with uncommitted Direction 2 redesign & Settings updates in the working tree at Stage A start).  
> **Design System:** Follows `docs/DESIGN-PLAN.md` (Direction 2 — *Dukaan Signboard*: `#F9FAF8`, `#FFFFFF`, `#132A2E`, `#4A6163`, `#0F766E`, `#F59E0B`, `#9A3412`, `#E6F1EF`; `Palanquin Dark` + `Hind`). Zero new npm packages, zero new colours/fonts. All new text uses `lib/i18n.ts` (`en` + `hi` marked `// HI: machine-translated, needs native review`).

---

## 1. Where the Menu Lives (Desktop & Mobile)

> **Screenshot Note:** Live headless browser screenshots at `390` and `1280` wide could not be captured automatically in this environment because Chrome DevTools remote debugging (`DevToolsActivePort`) is not active and `playwright` is not installed (`pw: none`). Below is the exact layout integration verified from `app/(customer)/c/layout.tsx`:

- **Customer Header (`app/(customer)/c/layout.tsx`, sticky top bar):**
  - The top-right Profile icon button (currently `href="/c/profile"`) will point to **`/c/account`** (with an unread-reply dot indicator if any support ticket has an unread admin reply).
  - The delivery location pill at the top-left of Customer's sticky bar (`defaultAddr.society`) will link to **`/c/account/addresses`** (or `/c/account`) so changing the default address updates the header immediately.
- **Mobile Bottom Tab Bar (`app/(customer)/c/layout.tsx`, `< 768px`):**
  - The 5th tab (**Profile**) will point to **`/c/account`** and highlight when `pathname.startsWith("/c/account") || pathname.startsWith("/c/profile")`.
- **Desktop Layout (`>= 768px`):**
  - `/c/account` and all `/c/account/*` sub-routes use a shared `AccountShell` (`components/customer/account-shell.tsx`): **left side menu** (`w-72 shrink-0`) showing the customer summary (`name`, `phone`), the 6 menu items with active highlight, counts/unread badge, and **Log out** at the bottom; **right pane** renders the active screen.
- **Mobile Layout (`< 768px`) & Mobile View `<iframe>`:**
  - `/c/account` shows the profile summary + 6-item full-screen menu + Logout.
  - Tapping any item opens its own full-screen route with the **Back** button returning to `/c/account`.

---

## 2. Menu Order, English Labels & Proposed Hindi Labels

At the top: Customer summary card (`Aarav Mehta` | `98200 11001`).

| # | English Label (Exact) | Proposed Hindi Label (Machine-translated) | Description & Truthful Count / Badge |
|---|---|---|---|
| 1 | **Need help?** | सहायता चाहिए? | Search FAQs & quick order shortcuts |
| 2 | **Customer support** | ग्राहक सहायता | Raise or track tickets (`openCount` + unread badge) |
| 3 | **Order history** | ऑर्डर इतिहास | Past & active orders (`orderCount`) |
| 4 | **Address book** | पता पुस्तिका | Saved delivery addresses (`addressCount`) |
| 5 | **Your wishlist** | आपकी पसंदीदा सूची | Saved products & shops (`wishlistCount`) |
| 6 | **Account privacy** | खाता गोपनीयता | Data controls, export & deletion |
| — | **Log out** *(existing)* | लॉग आउट | Existing `LogoutButton` with confirm dialog |

---

## 3. Route Map & Back-Button Parent Routes

| Route | Purpose | Parent Route (for `BackButton`) | Status |
|---|---|---|---|
| `/c/account` | Customer account hub (full-screen menu on mobile, default overview/side menu on desktop) | `/c` | **New** |
| `/c/account/help` | Need help? — searchable 24-item bilingual FAQ accordion + action shortcuts | `/c/account` | **New** |
| `/c/account/support` | Customer support — contact options, Raise a request form, Your requests list | `/c/account` | **New** |
| `/c/account/support/[ticketId]` | Support ticket conversation thread, reply box, Mark resolved / Reopen (7 days) | `/c/account/support` | **New** |
| `/c/orders` | Order history (search, status/date/shop filters, month grouping, pagination) | `/c/account` (from account) / `/c` | **Existing (Improved)** |
| `/c/orders/[orderId]` | Order detail (swaps, bill breakdown, Order again, Download invoice, Claim, Rate, Track) | `/c/orders` | **Existing (Improved)** |
| `/c/account/addresses` | Address book (add, edit, delete with active-order guard, set default, max 10) | `/c/account` | **New** |
| `/c/account/wishlist` | Your wishlist (Products & Shops tabs, unavailable state, Add all to list, sort) | `/c/account` | **New** (links/shares with `/c/wishlist`) |
| `/c/account/privacy` | Account privacy (plain summary, toggles, Download JSON, Delete account, legal links) | `/c/account` | **New** |
| `/c/account/privacy/policy` | Draft Privacy Policy placeholder page | `/c/account/privacy` | **New** |
| `/c/account/privacy/terms` | Draft Terms of Service placeholder page | `/c/account/privacy` | **New** |
| `/a/support` | Super Admin Support inbox (filter by status/category, unread marker) | `/a` | **New** |
| `/a/support/[ticketId]` | Super Admin Ticket detail (reply, quick replies, status change + audit log, order link) | `/a/support` | **New** |

*(Existing `/c/profile`, `/c/help`, and `/c/wishlist` remain valid routes so no existing links break; `/c/help` & `/c/wishlist` link cleanly or reuse the same components.)*

---

## 4. Data Model Additions (`lib/types.ts` & `lib/store.ts`)

1. **`CustomerAddress` (extended backward-compatibly):**
   - Keep `id`, `label` (`"Home" | "Work" | "Other"` or custom), `line1`, `society`, `area`, `isDefault`.
   - Add optional fields: `recipientName?: string`, `phone?: string`, `flat?: string`, `street?: string`, `landmark?: string`, `pincode?: string`, `distanceShiftKm?: number` (deterministic mock distance offset when default address changes).
2. **`Wishlist` (`wishlistIds` + `wishlistShopIds`):**
   - `wishlistIds: string[]` (already exists!) + `wishlistShopIds: string[]` (new, seeded with `["shop-sharma"]`) + `toggleShopWishlist(shopId)` action.
3. **`SupportTicket` & `TicketMessage`:**
   - `TicketCategory`: `"order_issue" | "payment" | "delivery" | "shop" | "account" | "other"`
   - `TicketStatus`: `"open" | "in_progress" | "resolved"`
   - `TicketMessage`: `{ id, sender: "customer" | "admin", text, timestamp }`
   - `SupportTicket`: `{ id, ticketNumber, customerId, orderId?, category, subject, status, hasPhotoMock?, unreadByCustomer, unreadByAdmin, createdAt, updatedAt, resolvedAt?, messages: TicketMessage[] }`
   - Initial demo customer (`cust-01`) starts with 2 mock tickets (1 `"in_progress"` with an unread admin reply so the unread badge is immediately testable, 1 `"resolved"`).
4. **`PrivacySettings`:**
   - Stored per customer or on `Customer`: `{ orderUpdates: true, whatsappOffers: false, personalisedSuggestions: true, shareContactOnlyOnOrder: true }`
5. **`Faq` (`lib/mock/faqs.ts`):**
   - 24 mock FAQs across the 7 required topics (`order_status`, `missing_item`, `payment_problem`, `delivery_slots`, `bill_swaps`, `my_shop`, `account_privacy`), each with `id`, `topic`, `questionEn`, `questionHi`, `answerEn`, `answerHi`.
   - `faqFeedback: Record<string, "yes" | "no">` in store + `recordFaqFeedback(faqId, value)`.
6. **Orders (`lib/mock/orders.ts`):**
   - Ensure `cust-01` starts with **at least 12 orders** across several shops and multiple months (`approved`, `delivered`, `cancelled`, `with_claim`, `out_for_delivery`, `bill_ready`) so Order history search, month grouping, filters, and pagination work out of the box.

---

## 5. Reuse vs New & Touch Points on Existing Screens

### Reused
- `/c/orders` & `/c/orders/[orderId]` (`OrderTrackerClient`) — enhanced with search, status/date/shop filters, month grouping, pagination, `"Order again"` (loading items into `/c/list/new` while flagging unavailable items), and mock `"Download invoice"`.
- Claims flow (inside `/c/orders/[orderId]`) — linked directly from **Need help?** (`"Missing or wrong item"` lets customer pick a delivered order and opens `/c/orders/[orderId]#claim`).
- `useParchiStore` `wishlistIds` & `toggleWishlist`, `ProductImageTile`, `/whatsapp-sim`.

### Minimal Touch Points on Existing Screens
1. **`app/(customer)/c/layout.tsx`:** Header Profile icon & bottom Profile tab point to `/c/account` (with unread support badge); delivery address pill links to `/c/account/addresses`.
2. **`app/(customer)/c/page.tsx` & `components/customer/shop-detail-client.tsx`:** Add Heart (`Heart`) toggle button on product cards, product bottom-sheet, and shop cards (`toggleWishlist` / `toggleShopWishlist`) with accessible `aria-label` and Undo toast.
3. **`components/customer/create-list-client.tsx` & `components/customer/pay-client.tsx`:** Add an Address Book chooser (pick a saved address or add a new one inline without leaving the flow); also support `?reorder=<orderId>` / `?items=...` in `create-list-client.tsx` flagging any unavailable items.
4. **`components/back-button.tsx`:** Add parent routes for `/c/account/*` and `/a/support/*`.
5. **Help / Support links** in existing screens (`/c/profile`, `/c/orders/[orderId]`) point to `/c/account/help` and `/c/account/support`.
6. **Super Admin (`app/(admin)/a/layout.tsx` + `/a/support` + `/a/support/[ticketId]`):** Add **Support** nav item with unread count badge, filterable ticket table, detail conversation view with quick replies, status updates (`In progress`, `Resolved`) logging to `auditLog`, and order link.

---

## 6. Regression Checklist & Open Confirmations

### Regression Checklist
- Walkthroughs 1–4 from R1–R4 still pass untouched (`Customer -> Shop -> Swap -> Pay -> Claim`, `Public shop reg -> Admin approve`, `Admin add shop -> Inactive banner`, `WhatsApp sim`).
- New walkthroughs (a)–(e) from Definition of Done pass in both EN and HI.
- No horizontal scroll at `360`, `390`, `768`, `1024`, `1280` wide; `44px+` touch targets; `16px+` mobile inputs; `npm run i18n:check`, `npm run lint`, and `npm run build` pass.
- Consent wording and account deletion rules explicitly marked as placeholders for legal review in code and `README.md`.

### Confirmations Needed Before Phase B1
1. **Super Admin Support Inbox:** Confirming we should include the small **Support** screen (`/a/support` & `/a/support/[ticketId]`) in the Admin menu (Phase B4) so Admin replies appear live in the Customer's ticket thread.
2. **Existing `/c/profile`, `/c/help`, `/c/wishlist` routes:** Confirming it is fine to keep those existing paths working (redirecting or rendering the shared view) while making `/c/account` and `/c/account/*` the primary menu and routes.
3. **12+ demo orders for `cust-01`:** Confirming we can expand `lib/mock/orders.ts` so `cust-01` has 12 orders across multiple shops and months (without breaking existing Walkthrough 1–4 order IDs).

Waiting for your approval to begin **Phase B1**.
