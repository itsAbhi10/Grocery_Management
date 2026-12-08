# AGENTS.md

## Project
Clickable prototype of a hyperlocal kirana ordering product ("Parchi", working name).
Customers send a grocery list to their chosen local shop, the shop confirms stock and sends an itemised bill, the customer approves swaps, pays by UPI (mock), picks a delivery slot. Shops and a super admin have dashboards. Mock data only.

## Stack
Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, lucide-react, recharts, zustand (persist to localStorage), zod. Node 20.9+.
No backend, no real payments, no real WhatsApp. Do not enable Cache Components.

## Design
Read DESIGN.md and DESIGN-OVERRIDES.md before any UI work. Overrides win over DESIGN.md.
Never use Starbucks logos, names, photos or fonts.

## Rules
- Next.js 16: params and searchParams are async; await them.
- Server components by default; add "use client" only where state or events need it.
- All money is rupees, formatted with Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).
- All mock data lives in /lib/mock; all state in /lib/store.ts. No component fetches anything.
- Every list and screen needs loading, empty, error and success states.
- Mobile-first for customer routes (360px up). Desktop-first for shop and admin routes (1280px up), still usable at 768px.
- Touch targets at least 44px. Text contrast at least WCAG AA.
- English plus Hindi labels via a small /lib/i18n dictionary and a language toggle.
- Product name comes from /lib/brand.ts only.
- Do not install packages beyond the stack above without asking.
- Run `npm run lint` and `npm run build`; fix errors before finishing a phase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
