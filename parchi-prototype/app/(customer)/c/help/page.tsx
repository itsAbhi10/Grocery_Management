"use client";

import Link from "next/link";
import { MessageCircle, HelpCircle, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FAQS = [
  {
    q: "When do I pay for my kirana order?",
    a: "Only after the shopkeeper checks stock, sends you an itemised bill, and you approve any proposed swaps.",
  },
  {
    q: "What if an item is missing or damaged?",
    a: "Open your delivered order in Nitya and tap 'Report issue'. Your shopkeeper or Nitya admin can credit that item directly.",
  },
  {
    q: "Can I compare prices from more than one shop?",
    a: "Yes! Choose 'Ask up to 3 shops for a quote' when sending your list. Once you pick one shop, the other requests close automatically.",
  },
  {
    q: "How do priority delivery slots work?",
    a: "Complete 3 monthly orders in a row to unlock reserved morning and evening slots at no extra cost.",
  },
];

export default function CustomerHelpPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-bold text-brand-green">Help & support</h1>

      <Card className="border-0 bg-brand-green-dark text-white parchi-card-shadow">
        <CardContent className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-lg font-bold">Need quick help on WhatsApp?</p>
            <p className="text-xs text-white/75">
              Check order status, report a missing item, or talk to a person.
            </p>
          </div>
          <Link
            href="/whatsapp-sim"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-green"
          >
            <MessageCircle className="size-4" /> Chat on WhatsApp
          </Link>
        </CardContent>
      </Card>

      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <Package className="size-4 text-brand-green" /> Order issue shortcuts
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Link
            href="/c/orders"
            className="inline-flex min-h-10 items-center rounded-full border border-brand-green px-4 text-xs font-semibold text-brand-green hover:bg-mint-wash"
          >
            Missing or wrong item
          </Link>
          <Link
            href="/c/orders"
            className="inline-flex min-h-10 items-center rounded-full border border-brand-green px-4 text-xs font-semibold text-brand-green hover:bg-mint-wash"
          >
            Check delivery slot
          </Link>
        </CardContent>
      </Card>

      <div className="space-y-2.5">
        <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2">
          <HelpCircle className="size-4 text-brand-green" /> Frequently asked questions
        </h2>
        {FAQS.map((faq) => (
          <Card key={faq.q} className="parchi-card-shadow">
            <CardContent className="space-y-1 py-3.5">
              <p className="text-sm font-semibold text-ink">{faq.q}</p>
              <p className="text-xs leading-relaxed text-ink-muted">{faq.a}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
