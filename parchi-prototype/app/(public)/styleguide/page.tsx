"use client";

import { toast } from "sonner";
import { Sparkles, Check, AlertTriangle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BackButton } from "@/components/back-button";
import { HomeButton } from "@/components/home-button";
import { ParchiLogo } from "@/components/parchi-logo";
import { formatINR } from "@/lib/format";

const SWATCHES = [
  { name: "Warm Cream", hex: "#F1EEEA", className: "bg-[#F1EEEA] text-[#31310F] border border-[#C7B3A2]", note: "Main website background" },
  { name: "Deep Olive", hex: "#31310F", className: "bg-[#31310F] text-[#F1EEEA]", note: "Navigation, main headings, button hover" },
  { name: "Fresh Green", hex: "#609E31", className: "bg-[#609E31] text-white", note: "Primary action buttons" },
  { name: "Sand Beige", hex: "#DFD3B1", className: "bg-[#DFD3B1] text-[#31310F]", note: "Secondary sections, promo banners" },
  { name: "Soft Taupe", hex: "#C7B3A2", className: "bg-[#C7B3A2] text-[#31310F]", note: "Borders & dividers" },
  { name: "Muted Sage", hex: "#B1B69E", className: "bg-[#B1B69E] text-[#31310F]", note: "Secondary icons & UI elements" },
  { name: "Burnt Orange", hex: "#C74B13", className: "bg-[#C74B13] text-white", note: "Discount badges" },
  { name: "Golden Olive", hex: "#BFAE56", className: "bg-[#BFAE56] text-[#31310F]", note: "Special promotional highlights" },
  { name: "Pure White", hex: "#FFFFFF", className: "bg-[#FFFFFF] text-[#31310F] border border-[#C7B3A2]", note: "Product cards & search fields" },
];

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10">
      <div className="flex items-center justify-between gap-2">
        <BackButton fallbackHref="/" />
        <HomeButton variant="dark" />
      </div>
      <div className="space-y-2">
        <ParchiLogo size="lg" />
        <h1 className="font-display text-3xl font-bold text-[#302B25]">
          Nitya Design System & Styleguide
        </h1>
        <p className="text-sm text-[#81786C]">
          Warm Beige & Cream design system (#F7F3EA, #EFE7D8, #FFFCF6, #A77C4B, #302B25) with Baloo 2 + Noto Sans, pill buttons, 12px cards, and 44px touch targets.
        </p>
      </div>

      {/* Colours */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Colour Tokens</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {SWATCHES.map((sw) => (
            <div
              key={sw.name}
              className={`rounded-xl p-4 ${sw.className} parchi-card-shadow`}
            >
              <div className="flex items-center justify-between font-semibold text-sm">
                <span>{sw.name}</span>
                <span className="font-mono text-xs">{sw.hex}</span>
              </div>
              <p className="mt-1 text-xs opacity-85">{sw.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Typography (Baloo 2 + Noto Sans)</h2>
        <Card className="parchi-card-shadow">
          <CardContent className="space-y-3 pt-4">
            <p className="font-display text-3xl font-bold text-brand-green">
              Display H1 — आपकी महीने की किराना लिस्ट (Baloo 2)
            </p>
            <p className="font-display text-xl font-semibold text-ink">
              Section Heading H2 — Sharma General Store · 0.4 km
            </p>
            <p className="text-base text-ink">
              Body Copy (Noto Sans, 16px) — You pay only after you approve the itemised bill and any proposed swaps.
            </p>
            <p className="text-sm text-ink-muted">
              Muted Metadata (14px) — Minimum order {formatINR(200)} · Delivery fee {formatINR(20)}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Buttons & Toasts */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Buttons & Toasts</h2>
        <Card className="parchi-card-shadow">
          <CardContent className="flex flex-wrap items-center gap-3 pt-4">
            <Button onClick={() => toast.success("Bill approved! Ready for UPI payment.")}>
              Primary Pill (Toast)
            </Button>
            <Button variant="outline" onClick={() => toast.info("Checking shop availability...")}>
              Outline Pill
            </Button>
            <Button variant="secondary">Secondary Mint</Button>
            <Button variant="turmeric">
              <Sparkles className="size-4" /> Priority Slot (Turmeric)
            </Button>
            <Button variant="destructive" onClick={() => toast.error("UPI payment failed. Not charged twice.")}>
              Destructive
            </Button>
            <Button variant="ghost">Ghost</Button>
          </CardContent>
        </Card>
      </section>

      {/* Inputs */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Inputs (44px min height, 12px radius)</h2>
        <Card className="parchi-card-shadow">
          <CardContent className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="sg-phone">Phone number</Label>
              <Input id="sg-phone" placeholder="98200 11001" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sg-err">Invalid example</Label>
              <Input id="sg-err" aria-invalid="true" defaultValue="12" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Badges & Chips */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Badges & Status Chips</h2>
        <Card className="parchi-card-shadow">
          <CardContent className="flex flex-wrap gap-2.5 pt-4">
            <Badge className="rounded-full bg-mint-wash text-brand-green-dark px-3 py-1">
              <Check className="mr-1 size-3.5" /> Available
            </Badge>
            <Badge className="rounded-full bg-warning-wash text-warning-ink px-3 py-1">
              <AlertTriangle className="mr-1 size-3.5" /> Swap proposed
            </Badge>
            <Badge className="rounded-full bg-danger-wash text-danger px-3 py-1">
              <XCircle className="mr-1 size-3.5" /> Not available
            </Badge>
            <Badge className="rounded-full bg-accent-turmeric text-ink font-bold px-3 py-1">
              <Sparkles className="mr-1 size-3.5" /> Priority slot unlocked
            </Badge>
          </CardContent>
        </Card>
      </section>

      {/* Compact Table (Shop & Admin density) */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">Compact Dashboard Table (40px rows)</h2>
        <Card className="parchi-card-shadow overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle>Sample Kirana Catalogue</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow className="h-10">
                  <TableHead>Item</TableHead>
                  <TableHead>Pack</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="h-10">
                  <TableCell className="font-medium">Aashirvaad Shudh Chakki Atta</TableCell>
                  <TableCell>10 kg</TableCell>
                  <TableCell>{formatINR(455)}</TableCell>
                  <TableCell>
                    <span className="rounded-full bg-warning-wash px-2.5 py-0.5 text-xs font-medium text-warning-ink">
                      Swap proposed
                    </span>
                  </TableCell>
                </TableRow>
                <TableRow className="h-10">
                  <TableCell className="font-medium">Tata Sampann Toor Dal</TableCell>
                  <TableCell>1 kg</TableCell>
                  <TableCell>{formatINR(195)}</TableCell>
                  <TableCell>
                    <span className="rounded-full bg-mint-wash px-2.5 py-0.5 text-xs font-medium text-brand-green-dark">
                      In stock
                    </span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
