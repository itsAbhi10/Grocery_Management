"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Inbox, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatINR, timeAgo } from "@/lib/format";
import { slotLabel, statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopIncomingRequestsPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const orders = useParchiStore((s) => s.orders);
  const customers = useParchiStore((s) => s.customers);
  const lists = useParchiStore((s) => s.lists);

  const [filter, setFilter] = useState<"all" | "awaiting_shop" | "bill_ready" | "declined">("all");

  const queue = useMemo(() => {
    return orders
      .filter((o) => o.shopId === activeShopId)
      .filter((o) =>
        filter === "all"
          ? ["awaiting_shop", "bill_ready", "approved_unpaid", "declined"].includes(o.status)
          : o.status === filter
      )
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [orders, activeShopId, filter]);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "incomingRequestsTitle")}
        subtitle={t(language, "incomingRequestsSubtitle")}
      />

      <ShopApprovalGate>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: t(language, "allRequests") },
                { key: "awaiting_shop", label: t(language, "awaitingBill") },
                { key: "bill_ready", label: t(language, "billSent") },
                { key: "declined", label: t(language, "declinedFilter") },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`min-h-10 rounded-full px-4 text-xs font-semibold border transition-colors ${
                  filter === f.key
                    ? "border-[#609E31] bg-[#609E31] text-white"
                    : "border-[#C7B3A2] bg-[#FFFFFF] text-[#5C5B44] hover:bg-[#DFD3B1]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {queue.length === 0 ? (
            <Card className="parchi-card-shadow">
              <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
                <Inbox className="size-8 text-ink-muted" />
                <p className="font-semibold text-ink">{t(language, "allCaughtUp")}</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Mobile Card List (< 768px) */}
              <div className="space-y-3 md:hidden">
                {queue.map((req) => {
                  const cust = customers.find((c) => c.id === req.customerId);
                  const list = lists.find((l) => l.id === req.listId);
                  return (
                    <Card key={req.id} className="border-[#C7B3A2] bg-[#FFFFFF]">
                      <CardContent className="space-y-2.5 p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-[#609E31]">
                              {req.orderNumber} · {timeAgo(req.createdAt, language)}
                            </p>
                            <p className="font-display text-base font-bold text-[#31310F]">
                              {cust?.name ?? "Customer"}
                            </p>
                          </div>
                          <Badge className="rounded-full bg-[#DFD3B1] text-[#31310F] text-[10px]">
                            {statusLabel(req.status, language)}
                          </Badge>
                        </div>

                        <p className="text-xs text-[#5C5B44]">
                          {list?.lines.length ?? 0} items · {slotLabel(req.preferredSlot, language)}
                          {req.totalAmount > 0 ? ` · ${formatINR(req.totalAmount, language)}` : ""}
                        </p>

                        <Link
                          href={`/s/requests/${req.id}`}
                          className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#609E31] px-4 text-xs font-semibold text-white"
                        >
                          {req.status === "awaiting_shop" ? t(language, "reviewAndBill") : t(language, "viewBtn")}
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Desktop Table (>= 768px) */}
              <Card className="hidden md:block parchi-card-shadow overflow-hidden">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/60">
                      <TableRow className="h-10">
                        <TableHead>{t(language, "kpiOrders")}</TableHead>
                        <TableHead>{t(language, "navCustomers")}</TableHead>
                        <TableHead>Items</TableHead>
                        <TableHead>Slot</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {queue.map((req) => {
                        const cust = customers.find((c) => c.id === req.customerId);
                        const list = lists.find((l) => l.id === req.listId);
                        return (
                          <TableRow key={req.id} className="h-12">
                            <TableCell className="font-semibold">
                              <div className="flex items-center gap-1.5">
                                <span>{req.orderNumber}</span>
                                {req.isQuoteRequest && (
                                  <Badge className="rounded-full bg-[#BFAE56] text-[#31310F] text-[10px]">
                                    {t(language, "quoteCompeting")}
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5">
                                <span>{cust?.name ?? "Customer"}</span>
                                {req.isPrioritySlot && (
                                  <Sparkles className="size-3.5 text-[#BFAE56]" />
                                )}
                              </div>
                            </TableCell>
                            <TableCell>{list?.lines.length ?? 0}</TableCell>
                            <TableCell className="text-xs">
                              {slotLabel(req.preferredSlot, language)}
                            </TableCell>
                            <TableCell className="text-xs text-ink-muted">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="size-3" /> {timeAgo(req.createdAt, language)}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge className="rounded-full bg-[#DFD3B1] text-[#31310F]">
                                {statusLabel(req.status, language)}
                              </Badge>
                              {req.totalAmount > 0 && (
                                <span className="ml-2 text-xs font-semibold">
                                  {formatINR(req.totalAmount, language)}
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <Link
                                href={`/s/requests/${req.id}`}
                                className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#609E31] px-3.5 text-xs font-semibold text-white hover:bg-[#31310F]"
                              >
                                {req.status === "awaiting_shop"
                                  ? t(language, "reviewAndBill")
                                  : t(language, "viewBtn")}
                                <ArrowRight className="size-3.5" />
                              </Link>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </ShopApprovalGate>
    </div>
  );
}
