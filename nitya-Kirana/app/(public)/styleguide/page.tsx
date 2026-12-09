"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, Check, Inbox, Sparkles } from "lucide-react";
import { BackButton } from "@/components/back-button";
import { HomeButton } from "@/components/home-button";
import { ParchiLogo } from "@/components/parchi-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatINR } from "@/lib/format";
import { useParchiStore } from "@/lib/store";

const SWATCHES = [
  { name: "Chalk Enamel", hex: "#F9FAF8", className: "bg-canvas-cream text-ink border border-border", note: "Page background" },
  { name: "Counter White", hex: "#FFFFFF", className: "bg-surface-white text-ink border border-border", note: "Sheets, tables, inputs" },
  { name: "Iron Teal", hex: "#132A2E", className: "bg-ink text-canvas-cream", note: "Headings, signboard borders, dark rail" },
  { name: "Slate Mist", hex: "#4A6163", className: "bg-ink-muted text-white", note: "Secondary metadata" },
  { name: "Signboard Teal", hex: "#0F766E", className: "bg-primary text-white", note: "Primary interactive controls" },
  { name: "Haldi Sticker", hex: "#F59E0B", className: "bg-accent-turmeric text-ink", note: "Highlight stickers (dark text only)" },
  { name: "Chilli Alert", hex: "#9A3412", className: "bg-danger text-white", note: "Errors & alerts" },
  { name: "Enamel Wash", hex: "#E6F1EF", className: "bg-mint-wash text-ink border border-border", note: "Secondary tint" },
];

export default function StyleguidePage() {
  const language = useParchiStore((s) => s.language);
  const setLanguage = useParchiStore((s) => s.setLanguage);
  const [activeTab, setActiveTab] = useState<"en" | "hi">(language);
  const [selectVal, setSelectVal] = useState("slot-1");

  const isHi = activeTab === "hi";

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <BackButton fallbackHref="/" />
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={activeTab === "en" ? "default" : "outline"}
            onClick={() => {
              setActiveTab("en");
              setLanguage("en");
            }}
          >
            English
          </Button>
          <Button
            size="sm"
            variant={activeTab === "hi" ? "default" : "outline"}
            onClick={() => {
              setActiveTab("hi");
              setLanguage("hi");
            }}
          >
            हिन्दी
          </Button>
          <HomeButton variant="dark" />
        </div>
      </div>

      <div className="signboard-band bg-surface-white p-6 space-y-2">
        <ParchiLogo size="lg" />
        <h1 className="font-display text-3xl font-bold text-ink">
          {isHi ? "नित्या डिज़ाइन सिस्टम — दुकान साइनबोर्ड" : "Nitya Design System — Dukaan Signboard"}
        </h1>
        <p className="text-sm text-ink-muted max-w-[72ch]">
          {isHi
            ? "Palanquin Dark और Hind टाइपोग्राफ़ी, उच्च-कंट्रास्ट इनेमल रंग, और 44px स्पर्श लक्ष्य।"
            : "High-contrast daylight enamel palette with Palanquin Dark display + Hind UI typography, distinct sheets/controls/stickers, and 44px touch targets."}
        </p>
      </div>

      {/* Colours */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">
          {isHi ? "रंग टोकन" : "Colour Tokens"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-4">
          {SWATCHES.map((sw) => (
            <div key={sw.name} className={`rounded-[10px] p-4 ${sw.className}`}>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>{sw.name}</span>
                <span className="text-xs">{sw.hex}</span>
              </div>
              <p className="mt-1 text-xs opacity-85">{sw.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Typography (Bilingual) */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">
          {isHi ? "टाइपोग्राफ़ी (Palanquin Dark + Hind)" : "Typography (Palanquin Dark + Hind)"}
        </h2>
        <Card>
          <CardContent className="space-y-3 pt-4">
            <p className="font-display text-3xl font-bold text-primary">
              {isHi
                ? "आपकी महीने की किराना लिस्ट, पहले पक्का बिल"
                : "Your monthly kirana list, billed clearly first"}
            </p>
            <p className="font-display text-xl font-semibold text-ink">
              {isHi ? "शर्मा जनरल स्टोर (0.4 किमी)" : "Sharma General Store (0.4 km)"}
            </p>
            <p className="text-base text-ink max-w-[70ch]">
              {isHi
                ? "आप केवल तभी भुगतान करते हैं जब आप आइटम वाला बिल और प्रस्तावित बदलाव स्वीकार कर लेते हैं।"
                : "You pay only after reviewing the itemised bill and approving any proposed swaps."}
            </p>
            <p className="text-sm text-ink-muted">
              {isHi
                ? `न्यूनतम ऑर्डर ${formatINR(200, "hi")} | डिलीवरी शुल्क ${formatINR(20, "hi")}`
                : `Minimum order ${formatINR(200, "en")} | Delivery fee ${formatINR(20, "en")}`}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Buttons, Badges & Toasts */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">
          {isHi ? "बटन, स्टिकर और सूचनाएं" : "Buttons, Stickers & Toasts"}
        </h2>
        <Card>
          <CardContent className="space-y-4 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() =>
                  toast.success(
                    isHi ? "बिल मंज़ूर! UPI भुगतान के लिए तैयार।" : "Bill approved! Ready for UPI payment."
                  )
                }
              >
                {isHi ? "बिल मंज़ूर करें" : "Approve bill and pay"}
              </Button>
              <Button variant="outline">
                {isHi ? "लिस्ट भेजें" : "Send your list"}
              </Button>
              <Button variant="secondary">
                {isHi ? "बिल तैयार करें" : "Prepare bill"}
              </Button>
              <Button variant="turmeric">
                {isHi ? "प्राथमिकता स्लॉट" : "Priority slot"}
              </Button>
              <Button variant="destructive">
                {isHi ? "हटाएं" : "Remove"}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{isHi ? "सक्रिय" : "Approved"}</Badge>
              <Badge variant="sticker">
                <Sparkles className="size-3" /> {isHi ? "बदलाव उपलब्ध" : "Swap proposed"}
              </Badge>
              <Badge variant="secondary">{isHi ? "लंबित" : "Pending"}</Badge>
              <Badge variant="destructive">{isHi ? "स्टॉक खत्म" : "Out of stock"}</Badge>
              <Badge variant="outline">
                <Check className="size-3" /> {isHi ? "सत्यापित" : "Verified"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Inputs, Selects, Dialogs & Sheets */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">
          {isHi ? "फॉर्म, डायलॉग और शीट" : "Inputs, Selects, Dialogs & Sheets"}
        </h2>
        <Card>
          <CardContent className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="sg-input">{isHi ? "दुकान का नाम" : "Shop name"}</Label>
              <Input
                id="sg-input"
                placeholder={isHi ? "शर्मा जनरल स्टोर" : "Sharma General Store"}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sg-select">{isHi ? "डिलीवरी स्लॉट" : "Delivery slot"}</Label>
              <select
                id="sg-select"
                value={selectVal}
                onChange={(e) => setSelectVal(e.target.value)}
                className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-sm text-ink"
              >
                <option value="slot-1">{isHi ? "सुबह 9:00 - 12:00" : "9:00 AM - 12:00 PM"}</option>
                <option value="slot-2">{isHi ? "शाम 4:00 - 7:00" : "4:00 PM - 7:00 PM"}</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>
                  {isHi ? "डायलॉग खोलें" : "Open dialog"}
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{isHi ? "ऑर्डर की पुष्टि करें" : "Confirm order"}</DialogTitle>
                    <DialogDescription>
                      {isHi
                        ? "भुगतान से पहले कृपया कुल राशि जांचें।"
                        : "Please verify the itemised total before proceeding."}
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger render={<Button variant="secondary" />}>
                  {isHi ? "नीचे की शीट खोलें" : "Open bottom sheet"}
                </SheetTrigger>
                <SheetContent side="bottom" className="bg-canvas-cream">
                  <SheetHeader>
                    <SheetTitle>{isHi ? "आपकी किराना टोकरी" : "Your grocery basket"}</SheetTitle>
                  </SheetHeader>
                  <p className="px-4 pb-6 text-sm text-ink-muted">
                    {isHi ? "3 सामान चुने गए" : "3 items selected for your monthly list"}
                  </p>
                </SheetContent>
              </Sheet>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Table + Empty & Error States */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-ink">
          {isHi ? "तालिका, खाली और त्रुटि स्थितियां" : "Table, Empty & Error States"}
        </h2>
        <Card>
          <CardHeader>
            <CardTitle>{isHi ? "नमूना बिल" : "Sample Bill"}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-mint-wash/60">
                <TableRow>
                  <TableHead>{isHi ? "सामान" : "Item"}</TableHead>
                  <TableHead>{isHi ? "मात्रा" : "Qty"}</TableHead>
                  <TableHead className="text-right">{isHi ? "राशि" : "Amount"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-semibold">
                    {isHi ? "टाटा संपन्न तूर दाल" : "Tata Sampann Toor Dal"}
                  </TableCell>
                  <TableCell>2 kg</TableCell>
                  <TableCell className="text-right font-semibold">
                    {formatINR(390, activeTab)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-semibold">
                    {isHi ? "फॉर्च्यून सनलाइट तेल" : "Fortune Sunlite Oil"}
                  </TableCell>
                  <TableCell>1 L</TableCell>
                  <TableCell className="text-right font-semibold">
                    {formatINR(142, activeTab)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[10px] border border-dashed border-border bg-surface-white p-6 text-center space-y-2">
            <Inbox className="mx-auto size-7 text-ink-muted" />
            <p className="font-display text-base font-bold text-ink">
              {isHi ? "अभी कोई ऑर्डर नहीं" : "No orders yet"}
            </p>
            <p className="text-xs text-ink-muted">
              {isHi
                ? "शुरू करने के लिए अपनी पास की दुकान को लिस्ट भेजें।"
                : "Send your grocery list to a nearby shop to start."}
            </p>
          </div>

          <div
            role="alert"
            className="rounded-[10px] border border-danger/30 bg-danger-wash p-5 space-y-1.5 text-danger"
          >
            <p className="inline-flex items-center gap-1.5 font-display text-base font-bold">
              <AlertTriangle className="size-4" />
              {isHi ? "यह नंबर पंजीकृत नहीं है" : "No shop found for this number"}
            </p>
            <p className="text-xs">
              {isHi
                ? "सही 10-अंकीय नंबर जांचें या अपनी नई दुकान पंजीकृत करें।"
                : "Check the 10-digit phone number or register your shop first."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
