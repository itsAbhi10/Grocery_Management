"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Send, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { BillLine, BillLineStatus, DeliverySlot } from "@/lib/types";

const SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

export function ListReviewClient({ requestId }: { requestId: string }) {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const lists = useParchiStore((s) => s.lists);
  const items = useParchiStore((s) => s.items);
  const customers = useParchiStore((s) => s.customers);
  const bills = useParchiStore((s) => s.bills);
  const sendBillForRequest = useParchiStore((s) => s.sendBillForRequest);
  const declineRequest = useParchiStore((s) => s.declineRequest);

  const order = orders.find((o) => o.id === requestId);
  const shop = shops.find((s) => s.id === order?.shopId);
  const list = lists.find((l) => l.id === order?.listId);
  const customer = customers.find((c) => c.id === order?.customerId);
  const existingBill = bills.find((b) => b.id === order?.billId);

  const initialLines = useMemo<BillLine[]>(() => {
    if (existingBill) return structuredClone(existingBill.lines);
    return (list?.lines ?? []).map((ll, idx) => {
      const matched = items.find((i) => i.id === ll.matchedItemId);
      const isOut = matched && shop?.outOfStockIds.includes(matched.id);
      const price = matched
        ? shop?.priceOverrides?.[matched.id] ?? matched.price
        : 60;

      if (isOut) {
        const swapAlt =
          items.find((i) => i.id !== matched.id && i.category === matched.category) ??
          items[2];
        return {
          id: `sbl-${idx}`,
          listLineId: ll.id,
          itemId: matched.id,
          name: matched.name,
          packSize: matched.packSize,
          quantity: ll.quantity,
          unitPrice: price,
          status: "swap_proposed",
          swap: {
            id: `ssw-${idx}`,
            proposedItemId: swapAlt.id,
            proposedItemName: swapAlt.name,
            proposedPackSize: swapAlt.packSize,
            proposedPrice: swapAlt.price,
            reason: "Out of stock on shelf today",
            decision: "pending",
          },
        };
      }

      return {
        id: `sbl-${idx}`,
        listLineId: ll.id,
        itemId: matched?.id,
        name: matched?.name ?? ll.rawText,
        packSize: matched?.packSize ?? ll.unit,
        quantity: ll.quantity,
        unitPrice: price,
        status: "available",
      };
    });
  }, [existingBill, list, items, shop]);

  const [billLines, setBillLines] = useState<BillLine[]>(initialLines);
  const [estimatedDate, setEstimatedDate] = useState(
    order?.preferredDate ?? "2026-12-05"
  );
  const [estimatedSlot, setEstimatedSlot] = useState<DeliverySlot>(
    order?.preferredSlot ?? "4:00 PM - 7:00 PM"
  );
  const [shopNote, setShopNote] = useState(
    "All items checked. Proposed swaps are fresh stock."
  );
  const [declineReason, setDeclineReason] = useState("");
  const [showDecline, setShowDecline] = useState(false);

  if (!order || !shop) {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="py-10 text-center space-y-3">
          <p className="font-display text-lg font-bold">Request not found</p>
          <Link
            href="/s/requests"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
          >
            Back to requests
          </Link>
        </CardContent>
      </Card>
    );
  }

  const subtotal = billLines.reduce((sum, l) => {
    if (l.status === "available") return sum + l.unitPrice * l.quantity;
    if (l.status === "swap_proposed" && l.swap) {
      return sum + l.swap.proposedPrice * l.quantity;
    }
    return sum;
  }, 0);
  const total = subtotal + shop.deliveryFee;

  function updateLine(lineId: string, patch: Partial<BillLine>) {
    setBillLines((prev) =>
      prev.map((l) => (l.id === lineId ? { ...l, ...patch } : l))
    );
  }

  function handleStatusChange(line: BillLine, nextStatus: BillLineStatus) {
    if (nextStatus === "swap_proposed" && !line.swap) {
      const alt = items.find((i) => i.id !== line.itemId) ?? items[0];
      updateLine(line.id, {
        status: "swap_proposed",
        swap: {
          id: `sw-${Date.now()}`,
          proposedItemId: alt.id,
          proposedItemName: alt.name,
          proposedPackSize: alt.packSize,
          proposedPrice: alt.price,
          reason: "Out of stock today",
          decision: "pending",
        },
      });
    } else {
      updateLine(line.id, { status: nextStatus });
    }
  }

  function handleSendBill() {
    sendBillForRequest({
      orderId: order!.id,
      shopId: shop!.id,
      lines: billLines,
      estimatedDate,
      estimatedSlot,
      shopNote: shopNote.trim() || undefined,
    });
    toast.success(`Bill (${formatINR(total)}) sent to ${customer?.name ?? "customer"}!`);
    router.replace("/s/requests");
  }

  function handleDecline() {
    if (!declineReason.trim()) {
      toast.error("Please enter a short reason for declining.");
      return;
    }
    declineRequest(order!.id, declineReason.trim());
    toast.info("Request declined.");
    router.replace("/s/requests");
  }

  return (
    <div className="space-y-5">
      <ShopHeaderBar
        title={`Review list · ${order.orderNumber}`}
        subtitle={`${customer?.name ?? "Customer"} · ${list?.lines.length ?? 0} items`}
      />

      <Link
        href="/s/requests"
        className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to incoming queue
      </Link>

      {/* Split-pane: Left = Customer List, Right = Shop Matching & Bill */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left Pane */}
        <Card className="parchi-card-shadow lg:col-span-4 h-fit">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">Customer&apos;s parchi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {order.customerNote && (
              <div className="rounded-xl bg-warning-wash px-3 py-2 text-xs text-warning-ink">
                <strong>Customer note:</strong> {order.customerNote}
              </div>
            )}
            {(list?.lines ?? []).map((ll, i) => (
              <div
                key={ll.id}
                className="rounded-xl border border-border bg-canvas-cream/60 px-3 py-2 text-xs space-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">
                    {i + 1}. {ll.rawText}
                  </span>
                  <Badge className="rounded-full bg-muted text-ink-muted text-[10px]">
                    {ll.confidence}
                  </Badge>
                </div>
                <p className="text-ink-muted">
                  Qty: {ll.quantity} ({ll.unit})
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right Pane */}
        <Card className="parchi-card-shadow lg:col-span-8">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">
              Match items, set prices & propose swaps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {billLines.map((line) => (
                <div
                  key={line.id}
                  className="rounded-xl border border-border bg-surface-white p-3 space-y-2.5"
                >
                  <div className="grid gap-2 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-5">
                      <p className="text-sm font-semibold text-ink">{line.name}</p>
                      <p className="text-xs text-ink-muted">{line.packSize}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <Label className="text-[11px]">Qty</Label>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        value={line.quantity}
                        onChange={(e) =>
                          updateLine(line.id, {
                            quantity: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        className="min-h-10 text-base sm:text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label className="text-[11px]">Price (₹)</Label>
                      <Input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={line.unitPrice}
                        onChange={(e) =>
                          updateLine(line.id, {
                            unitPrice: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="min-h-10 text-base sm:text-xs"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <Label className="text-[11px]">Stock status</Label>
                      <select
                        value={line.status}
                        onChange={(e) =>
                          handleStatusChange(line, e.target.value as BillLineStatus)
                        }
                        className="min-h-9 w-full rounded-xl border border-input bg-surface-white px-2 text-xs"
                      >
                        <option value="available">Available</option>
                        <option value="swap_proposed">Propose swap</option>
                        <option value="not_available">Not available</option>
                      </select>
                    </div>
                  </div>

                  {line.status === "swap_proposed" && line.swap && (
                    <div className="rounded-xl bg-warning-wash/40 border border-accent-turmeric/50 p-2.5 grid gap-2 sm:grid-cols-12 sm:items-center">
                      <div className="sm:col-span-6">
                        <Label className="text-[11px]">Swap with</Label>
                        <select
                          value={line.swap.proposedItemId}
                          onChange={(e) => {
                            const picked = items.find((i) => i.id === e.target.value);
                            if (!picked) return;
                            updateLine(line.id, {
                              swap: {
                                ...line.swap!,
                                proposedItemId: picked.id,
                                proposedItemName: picked.name,
                                proposedPackSize: picked.packSize,
                                proposedPrice: picked.price,
                              },
                            });
                          }}
                          className="min-h-9 w-full rounded-xl border border-input bg-surface-white px-2 text-xs"
                        >
                          {items.map((it) => (
                            <option key={it.id} value={it.id}>
                              {it.name} ({it.packSize}) — {formatINR(it.price)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-6">
                        <Label className="text-[11px]">Reason</Label>
                        <Input
                          value={line.swap.reason}
                          onChange={(e) =>
                            updateLine(line.id, {
                              swap: { ...line.swap!, reason: e.target.value },
                            })
                          }
                          className="min-h-9 text-xs bg-surface-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Delivery Estimate & Note */}
            <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-border">
              <div className="space-y-1.5">
                <Label htmlFor="est-date">Estimated delivery date</Label>
                <Input
                  id="est-date"
                  type="date"
                  value={estimatedDate}
                  onChange={(e) => setEstimatedDate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-slot">Delivery slot</Label>
                <select
                  id="est-slot"
                  value={estimatedSlot}
                  onChange={(e) => setEstimatedSlot(e.target.value as DeliverySlot)}
                  className="min-h-11 w-full rounded-xl border border-input bg-surface-white px-3 text-sm"
                >
                  {SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="shop-note">Note to customer</Label>
                <Textarea
                  id="shop-note"
                  rows={2}
                  value={shopNote}
                  onChange={(e) => setShopNote(e.target.value)}
                />
              </div>
            </div>

            {/* Sticky Bill Total & Send Bar */}
            <div className="sticky bottom-16 md:bottom-2 z-20 rounded-2xl border border-[#C7B3A2] bg-[#DFD3B1]/95 backdrop-blur p-4 shadow-lg flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm space-y-0.5">
                <p className="text-[#5C5B44]">
                  {t(language, "itemsSubtotal")}: {formatINR(subtotal, language)} + {t(language, "deliveryFee")}: {formatINR(shop.deliveryFee, language)}
                </p>
                <p className="font-display text-2xl font-bold text-[#31310F]">
                  {t(language, "billTotalLabel")}: {formatINR(total, language)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDecline((v) => !v)}
                >
                  <XCircle className="size-4" /> {t(language, "declineBtn")}
                </Button>
                <Button type="button" onClick={handleSendBill}>
                  <Send className="size-4" /> {t(language, "sendBillToCustomer")}
                </Button>
              </div>
            </div>

            {showDecline && (
              <div className="rounded-xl border border-danger/30 bg-danger-wash p-3.5 space-y-2.5">
                <Label htmlFor="dec-reason">Reason for declining</Label>
                <Input
                  id="dec-reason"
                  value={declineReason}
                  onChange={(e) => setDeclineReason(e.target.value)}
                  placeholder="e.g. Shop closed for maintenance today"
                  className="bg-surface-white"
                />
                <Button variant="destructive" size="sm" onClick={handleDecline}>
                  Confirm decline
                </Button>
              </div>
            )}

            {existingBill && (
              <p className="text-xs text-brand-green font-medium flex items-center gap-1.5">
                <CheckCircle2 className="size-4" />
                A bill has already been sent for this request. Sending again updates it.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
