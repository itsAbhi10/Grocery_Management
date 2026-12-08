"use client";

import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useParchiStore } from "@/lib/store";

export default function CustomerPerksPage() {
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const settings = useParchiStore((s) => s.settings);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const threshold = settings.prioritySlotThreshold;
  const count = customer?.consecutiveMonthlyOrders ?? 0;
  const pct = Math.min(100, Math.round((count / threshold) * 100));

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-bold text-brand-green">
        Your neighbour perks
      </h1>

      {/* Turmeric rewards card (ONLY rewards moment) */}
      <Card className="border-0 bg-accent-turmeric text-ink parchi-card-shadow">
        <CardContent className="space-y-4 py-6">
          <div className="flex items-center gap-2.5">
            <Sparkles className="size-6 shrink-0" />
            <h2 className="font-display text-2xl font-bold">
              {customer?.hasPrioritySlotPerk
                ? "Priority delivery slots unlocked!"
                : `${threshold} monthly orders in a row unlocks priority slots`}
            </h2>
          </div>

          <p className="text-sm font-medium">
            No confusing coupons or funded discounts — regular monthly households get first pick of morning and evening delivery slots for free.
          </p>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span>Progress: {Math.min(count, threshold)} / {threshold} monthly orders</span>
              <span>{pct}%</span>
            </div>
            <Progress value={pct} className="h-3 bg-ink/15" />
          </div>

          <Link
            href="/c/list/new"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-6 text-sm font-semibold text-white hover:bg-brand-green-dark"
          >
            {customer?.hasPrioritySlotPerk ? "Send list with priority slot" : "Send this month's list"}
          </Link>
        </CardContent>
      </Card>

      <Card className="parchi-card-shadow">
        <CardContent className="space-y-2.5 py-4 text-sm">
          <p className="font-semibold text-ink">How priority slots work</p>
          <ul className="space-y-2 text-ink-muted text-xs">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-brand-green shrink-0 mt-0.5" />
              <span>Order your monthly kirana list {threshold} months in a row.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-brand-green shrink-0 mt-0.5" />
              <span>Your shopkeeper reserves early morning (7–9 AM) and evening slots for you.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-brand-green shrink-0 mt-0.5" />
              <span>Zero extra fee — a real service benefit instead of temporary discounts.</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
