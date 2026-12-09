# Rename Report: `parchi-prototype` → `nitya-kirana`

**Generated:** Stage A (discovery only — no code edits applied)  
**Baseline Commit:** `3d1f0728cdef4d19aada9c9a43c9f553359a2542` (git root `d:\Grocerry`)  
**Files Scanned:** 140 non-binary files (excluding `node_modules`, `.git`, `.next`, `out`, `dist`, `coverage`)

---

## 1. Exact Matches of `parchi-prototype` (6 occurrences across 4 files)

| File | Line | Surrounding Line | Kind of Reference |
| :--- | :---: | :--- | :--- |
| `package.json` | 2 | `"name": "parchi-prototype",` | Package name |
| `package-lock.json` | 2 | `"name": "parchi-prototype",` | Lockfile root package name |
| `package-lock.json` | 8 | `"name": "parchi-prototype",` | Lockfile `packages[""]` name |
| `lib/store.ts` | 1221 | `name: "parchi-prototype-store-v1",` | `localStorage` key (Zustand `persist`) |
| `docs/CHANGE-OVERVIEW-R3.md` | 5 | `> **Working Tree Note:** \`git status\` at Stage A start showed uncommitted changes in \`d:\Grocerry\parchi-prototype\` ...` | Docs text (historical working tree note) |
| `docs/CHANGE-OVERVIEW-R4.md` | 5 | `> **Working Tree Note:** \`git status\` at Stage A start showed uncommitted changes from R2/R3 in \`d:\Grocerry\parchi-prototype\`. ...` | Docs text (historical working tree note) |

*(Note: No `sessionStorage` keys, cookies, IndexedDB names, service workers, cache names, download filenames, or `<title>` / metadata strings contain `parchi-prototype`. Download filenames in `app/(customer)/c/account/privacy/page.tsx` and `components/customer/order-tracker-client.tsx` already use `nitya-data-*.json` and `${order.orderNumber}-invoice.txt`, and `sessionStorage` uses `nitya-intro-played`.)*

---

## 2. Files or Folders Named with `parchi-prototype` or `parchi`

- **Named with `parchi-prototype`:** `0` files or folders inside the project.
- **Named with bare `parchi` (variant, NOT approved yet):**
  - `components/parchi-logo.tsx` (file) — proposed replacement if approved: `components/nitya-logo.tsx` (with all imports updated).

---

## 3. Unapproved Variants Found

| Variant | Count | Where Found | Proposed Replacement / Recommendation |
| :--- | :---: | :--- | :--- |
| `Parchi-Prototype` | 0 | — | — |
| `parchi_prototype` | 0 | — | — |
| `parchi prototype` | 0 | — | — |
| `ParchiPrototype` | 0 | — | — |
| `PARCHI_PROTOTYPE` | 0 | — | — |
| Bare `parchi` / `Parchi` | 521 (across 75 files) | Split into 3 categories below | See breakdown below — **ask for approval before touching** |

### Breakdown of Bare `parchi` / `Parchi` (521 occurrences)

1. **Code symbols, file name, and CSS class (~490 occurrences):**
   - `useParchiStore` (Zustand hook in `lib/store.ts` and ~60 `app/` & `components/` files) -> proposed: `useNityaStore` (or keep internal symbol untouched to minimize diff).
   - `ParchiStoreState` (`lib/store.ts`) -> proposed: `NityaStoreState` (or leave untouched).
   - `ParchiLogo` alias (`components/parchi-logo.tsx`, `app/(public)/styleguide/page.tsx`, `app/whatsapp-sim/page.tsx`, `docs/CHANGE-OVERVIEW-R3.md`) -> proposed: `NityaLogo`.
   - `.parchi-card-shadow` (`app/globals.css`, `app/(customer)/c/help/page.tsx`, `components/customer/*.tsx`, etc.) -> paired with `.nitya-card-shadow` in `app/globals.css`; proposed: `.nitya-card-shadow` (or leave untouched).
   - `components/parchi-logo.tsx` -> proposed: `components/nitya-logo.tsx`.
2. **Normal English/Hindi domain word ("parchi" = handwritten grocery list/slip) (~6 occurrences):**
   - `lib/i18n.ts` line 76 (`"Tap a shelf to add staples to your monthly parchi."`) -> **Keep untouched** (domain word, not old app name; also protected by Hard Constraint 3).
   - `components/customer/create-list-client.tsx` (`"Sample handwritten parchi (mock)"`) -> **Keep untouched** (domain word).
   - `docs/DESIGN-PLAN.md` (`"behaves like a clean digital *parchi*"`) -> **Keep untouched** (domain word).
3. **Historical working-name references in docs (~25 occurrences):**
   - `AGENTS.md` line 4 (`"Parchi", working name`), `DESIGN-OVERRIDES.md`, `docs/CHANGE-OVERVIEW.md` (`# Nitya (Parchi)`), `docs/CHANGE-OVERVIEW-MENU.md`, `docs/CHANGE-OVERVIEW-R3.md`, `docs/CHANGE-OVERVIEW-R4.md` -> **Keep untouched** as historical records, or update only if requested.

---

## 4. Behaviour-Impacting Reference: Persisted Store Key

- **File:** `lib/store.ts` line 1221
- **Current value:** `name: "parchi-prototype-store-v1"` (Zustand `persist` `localStorage` key)
- **After rename:** `name: "nitya-kirana-store-v1"`
- **Impact on existing browsers:** Any browser that already ran the demo has saved orders, custom shops, addresses, wishlist items, and support tickets under `localStorage["parchi-prototype-store-v1"]`. Switching the key alone will cause those browsers to start fresh with default seed data unless migrated.
- **Options:**
  - **Option A (Recommended): One-time migration.** Before Zustand initializes persistence in `lib/store.ts`, copy `localStorage.getItem("parchi-prototype-store-v1")` to `"nitya-kirana-store-v1"` (only if `"nitya-kirana-store-v1"` does not already exist) and remove `"parchi-prototype-store-v1"`. Small, clearly commented, and easy to remove later.
  - **Option B: Clean reset.** Change only the key string and accept that existing browsers reset to fresh demo seed data.

---

## 5. `package.json` and `package-lock.json` Plan

- `package.json` line 2: `"name": "parchi-prototype"` → `"name": "nitya-kirana"`
- `package-lock.json` line 2: `"name": "parchi-prototype"` → `"name": "nitya-kirana"`
- `package-lock.json` line 8 (`packages[""].name`): `"parchi-prototype"` → `"nitya-kirana"`
- After editing those 3 lines directly (preserving UTF-8 and line endings), verify lockfile consistency with `npm ls` and `npm ci --dry-run` without running a full reinstall.

---

## 6. Manual Steps Outside This Project (For You After Stage B)

1. **Folder name on disk:** Ensure the local root folder name (`d:\Grocerry\nitya-Kirana` vs `nitya-kirana`) matches your preferred casing, and update git tracking (`git add` / `git mv`) from `d:\Grocerry`.
2. **Git remote / repository name:** Rename the GitHub/GitLab repository if it is still named `parchi-prototype` and update `git remote set-url origin ...`.
3. **Deployment project name:** Rename the Vercel / Netlify / hosting project if applicable.
4. **Bookmarks & external scripts:** Update any browser bookmarks or personal scripts that `cd` into `parchi-prototype`.
