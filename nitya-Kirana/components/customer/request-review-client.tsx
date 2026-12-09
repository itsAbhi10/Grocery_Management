"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  RefreshCw,
  ShieldCheck,
  Store,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDateShort, formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { ProductImageTile } from "@/components/product-image-tile";
import { useParchiStore } from "@/lib/store";
import type { BillLine } from "@/lib/types";

export function RequestReviewClient({ requestId }: { requestId: string }) {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const orders = useParchiStore((s) => s.orders);
  const bills = useParchiStore((s) => s.bills);
  const shops = useParchiStore((s) => s.shops);
  const lists = useParchiStore((s) => s.lists);
  const items = useParchiStore((s) => s.items);
  const sendBillForRequest = useParchiStore((s) => s.sendBillForRequest);
  const decideSwap = useParchiStore((s) => s.decideSwap);
  const chooseQuoteShop = useParchiStore((s) => s.chooseQuoteShop);

  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 25);

  const order = orders.find((o) => o.id === requestId);
  const quoteGroupOrders = useMemo(() => {
    if (!order?.requestGroupId) return [];
    return orders.filter(
      (o) => o.requestGroupId === order.requestGroupId && o.status !== "cancelled"
    );
  }, [orders, order]);

  const [selectedOrderId, setSelectedOrderId] = useState(requestId);
  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) ?? order;
  const shop = shops.find((s) => s.id === activeOrder?.shopId);
  const bill = bills.find((b) => b.id === activeOrder?.billId);
  const list = lists.find((l) => l.id === activeOrder?.listId);

  useEffect(() => {
    if (activeOrder?.status !== "awaiting_shop") return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [activeOrder?.status]);

  if (!order || !activeOrder) {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <AlertTriangle className="size-8 text-warning-ink" />
          <p className="font-display text-lg font-bold">Request not found</p>
          <Link
            href="/c"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
          >
            Back to Home
          </Link>
        </CardContent>
      </Card>
    );
  }

  function buildSimulatedBillLines(targetShopId: string): BillLine[] {
    const targetShop = shops.find((s) => s.id === targetShopId);
    const listLines = list?.lines ?? [];
    return listLines.map((ll, idx) => {
      const matched = items.find((i) => i.id === ll.matchedItemId);
      const isOut = matched && targetShop?.outOfStockIds.includes(matched.id);
      const price = matched
        ? targetShop?.priceOverrides?.[matched.id] ?? matched.price
        : 65;

      if (isOut || idx === 0) {
        const swapItem =
          items.find((i) => i.id !== matched?.id && i.category === matched?.category) ??
          items[2];
        return {
          id: `sim-bl-${Date.now()}-${idx}`,
          listLineId: ll.id,
          itemId: matched?.id,
          name: matched?.name ?? ll.rawText,
          packSize: matched?.packSize ?? ll.unit,
          quantity: ll.quantity,
          unitPrice: price,
          status: "swap_proposed",
          swap: {
            id: `sim-sw-${Date.now()}-${idx}`,
            proposedItemId: swapItem.id,
            proposedItemName: swapItem.name,
            proposedPackSize: swapItem.packSize,
            proposedPrice: swapItem.price,
            reason: `${matched?.brand ?? "Requested"} pack out of stock today`,
            decision: "pending",
          },
        };
      }

      return {
        id: `sim-bl-${Date.now()}-${idx}`,
        listLineId: ll.id,
        itemId: matched?.id,
        name: matched?.name ?? ll.rawText,
        packSize: matched?.packSize ?? ll.unit,
        quantity: ll.quantity,
        unitPrice: price,
        status: "available",
      };
    });
  }

  function handleSimulateShopReply(targetOrderId: string, targetShopId: string) {
    const targetShop = shops.find((s) => s.id === targetShopId);
    sendBillForRequest({
      orderId: targetOrderId,
      shopId: targetShopId,
      lines: buildSimulatedBillLines(targetShopId),
      estimatedDate: activeOrder!.preferredDate,
      estimatedSlot: targetShop?.deliverySlots[0] ?? activeOrder!.preferredSlot,
      shopNote: "Items checked and ready. Please approve the proposed swap.",
    });
    toast.success(`${targetShop?.name ?? "Shop"} sent an itemised bill!`);
  }

  function handleSimulateAllQuotes() {
    quoteGroupOrders.forEach((qo) => {
      if (qo.status === "awaiting_shop") {
        handleSimulateShopReply(qo.id, qo.shopId);
      }
    });
  }

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const pendingSwapsCount =
    bill?.lines.filter(
      (l) => l.status === "swap_proposed" && l.swap?.decision === "pending"
    ).length ?? 0;

  return (
    <div className="space-y-5 pb-10">
      <Link
        href="/c"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to Home
      </Link>

      {/* C8: Quote Comparison when multiple shops were asked */}
      {quoteGroupOrders.length > 1 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-2xl font-bold text-brand-green">
                Compare shop quotes ({quoteGroupOrders.length})
              </h1>
              <p className="text-xs text-ink-muted">
                Choose one shop to proceed. Other requests close automatically.
              </p>
            </div>
            {quoteGroupOrders.some((q) => q.status === "awaiting_shop") && (
              <Button size="sm" variant="outline" onClick={handleSimulateAllQuotes}>
                <RefreshCw className="size-3.5" /> Simulate all replies
              </Button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {quoteGroupOrders.map((qo) => {
              const qShop = shops.find((s) => s.id === qo.shopId);
              const qBill = bills.find((b) => b.id === qo.billId);
              const isSelected = qo.id === activeOrder.id;
              const availCount =
                qBill?.lines.filter((l) => l.status === "available").length ?? 0;
              const swapCount =
                qBill?.lines.filter((l) => l.status === "swap_proposed").length ?? 0;

              return (
                <Card
                  key={qo.id}
                  className={`parchi-card-shadow cursor-pointer transition-all ${
                    isSelected ? "ring-2 ring-brand-green bg-mint-wash/40" : ""
                  }`}
                  onClick={() => setSelectedOrderId(qo.id)}
                >
                  <CardContent className="space-y-2.5 py-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-bold text-sm text-ink">
                        {qShop?.name}
                      </p>
                      <Badge
                        className={
                          qBill
                            ? "rounded-full bg-mint-wash text-brand-green-dark text-[10px]"
                            : "rounded-full bg-warning-wash text-warning-ink text-[10px]"
                        }
                      >
                        {qBill ? "Bill ready" : "Waiting"}
                      </Badge>
                    </div>
                    {qBill ? (
                      <>
                        <p className="font-display text-xl font-bold text-brand-green">
                          {formatINR(qBill.total)}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {availCount} available | {swapCount} swap | {qBill.estimatedSlot}
                        </p>
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            chooseQuoteShop(qo.id);
                            setSelectedOrderId(qo.id);
                            toast.success(`Selected ${qShop?.name}. Other quote requests closed.`);
                          }}
                        >
                          Choose this shop
                        </Button>
                      </>
                    ) : (
                      <p className="text-xs text-ink-muted">
                        Checking stock & prices...
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* C6: Waiting State */}
      {activeOrder.status === "awaiting_shop" && (
        <Card className="parchi-card-shadow">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <Badge className="rounded-full bg-warning-wash text-warning-ink">
                <Clock className="mr-1 size-3.5" /> Waiting for shop
              </Badge>
              <span className="tabular-nums text-xs font-semibold text-ink-muted">
                {mins}:{secs}
              </span>
            </div>
            <CardTitle className="font-display text-2xl text-brand-green pt-1">
              Sent to {shop?.name ?? "your shop"}, waiting for confirmation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-ink-muted">
              {shop?.ownerName ?? "The shopkeeper"} is checking shelf stock and preparing your itemised bill. You will only pay after you review and approve the bill.
            </p>

            <div className="rounded-xl bg-canvas-cream p-3.5 text-xs text-ink-muted space-y-1">
              <p>
                <strong>Order:</strong> {activeOrder.orderNumber}
              </p>
              <p>
                <strong>Preferred slot:</strong> {formatDateShort(activeOrder.preferredDate)} |{" "}
                {activeOrder.preferredSlot}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button
                variant="default"
                className="flex-1"
                onClick={() => handleSimulateShopReply(activeOrder.id, activeOrder.shopId)}
              >
                <Store className="size-4" /> Simulate shop reply with bill & swap
              </Button>
              <Link
                href="/c/list/new"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-green px-5 text-sm font-semibold text-brand-green hover:bg-mint-wash"
              >
                Try another shop
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* C7: Bill Review (The Signature Screen) */}
      {(activeOrder.status === "bill_ready" || activeOrder.status === "approved_unpaid") &&
        bill && (
          <div className="space-y-4">
            {/* Pay-after-approval reassurance */}
            <div className="flex items-center gap-2.5 rounded-xl bg-mint-wash px-4 py-3 text-sm font-semibold text-brand-green-dark">
              <ShieldCheck className="size-5 text-brand-green shrink-0" />
              <span>{t(language, "payAfterApproval")}</span>
            </div>

            {/* Signboard Bill Header & Body (The Signature Screen) */}
            <div className="signboard-band overflow-hidden bg-surface-white">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-ink px-4 py-3.5 text-canvas-cream">
                <div>
                  <p className="text-xs font-medium text-canvas-cream/80">
                    {activeOrder.orderNumber} | {language === "hi" && shop?.nameHi ? shop.nameHi : shop?.name}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold">
                    {language === "hi" ? "आइटम के अनुसार बिल जांचें" : "Review your itemised bill"}
                  </h2>
                </div>
                <Badge variant="sticker">
                  {bill.lines.length} {language === "hi" ? "सामान" : "items"}
                </Badge>
              </div>
              {bill.shopNote && (
                <p className="border-b border-border bg-mint-wash/50 px-4 py-2.5 text-xs text-ink">
                  <strong>{language === "hi" ? "दुकानदार नोट:" : "Shop note:"}</strong> {bill.shopNote}
                </p>
              )}

              <div className="space-y-3 p-4">
                {bill.lines.map((line) => {
                  const isSwap = line.status === "swap_proposed" && line.swap;
                  const swapDecision = line.swap?.decision;
                  const matchedItem = line.itemId
                    ? items.find((it) => it.id === line.itemId)
                    : undefined;

                  return (
                    <div
                      key={line.id}
                      className={`rounded-xl border p-3.5 space-y-2.5 ${
                        isSwap
                          ? "border-accent-turmeric/70 bg-warning-wash/35"
                          : "border-border bg-surface-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {matchedItem && (
                            <ProductImageTile
                              slug={matchedItem.imageSlug}
                              fallbackLabel={line.name}
                              sizes="44px"
                              className="size-11 shrink-0 rounded-lg"
                            />
                          )}
                          <div className="space-y-0.5 min-w-0">
                            <p
                              className={`text-sm font-semibold ${
                                isSwap && swapDecision === "accepted"
                                  ? "line-through text-ink-muted"
                                  : "text-ink"
                              }`}
                            >
                              {line.name}
                            </p>
                            <p className="text-xs text-ink-muted">
                              {line.packSize} × {line.quantity}
                            </p>
                          </div>
                        </div>

                        <div className="text-right space-y-1">
                          {line.status === "available" && (
                            <>
                              <p className="text-sm font-bold text-ink">
                                {formatINR(line.unitPrice * line.quantity)}
                              </p>
                              <Badge className="rounded-full bg-mint-wash text-brand-green-dark text-[10px]">
                                {t(language, "available")}
                              </Badge>
                            </>
                          )}
                          {line.status === "not_available" && (
                            <Badge className="rounded-full bg-danger-wash text-danger text-[10px]">
                              {t(language, "notAvailable")}
                            </Badge>
                          )}
                          {isSwap && (
                            <Badge className="rounded-full bg-warning-wash text-warning-ink text-[10px]">
                              {t(language, "swapProposed")}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {isSwap && line.swap && (
                        <div className="rounded-xl bg-surface-white border border-border p-3 space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-semibold text-brand-green">
                                Proposed swap: {line.swap.proposedItemName} (
                                {line.swap.proposedPackSize})
                              </p>
                              <p className="text-xs text-ink-muted">{line.swap.reason}</p>
                            </div>
                            <p className="text-sm font-bold text-ink shrink-0">
                              {formatINR(line.swap.proposedPrice * line.quantity)}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              type="button"
                              size="sm"
                              variant={swapDecision === "accepted" ? "default" : "outline"}
                              className="flex-1 min-h-11"
                              onClick={() => decideSwap(bill.id, line.id, "accepted")}
                            >
                              <Check className="size-4" /> {t(language, "acceptSwap")}
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant={swapDecision === "skipped" ? "destructive" : "outline"}
                              className="flex-1 min-h-11"
                              onClick={() => decideSwap(bill.id, line.id, "skipped")}
                            >
                              <X className="size-4" /> {t(language, "skipSwap")}
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <Separator />

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ink-muted">
                    <span>Items subtotal</span>
                    <span>{formatINR(bill.itemsSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>Delivery fee</span>
                    <span>
                      {bill.deliveryFee === 0 ? "Free" : formatINR(bill.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-ink pt-1">
                    <span>Total to pay</span>
                    <span className="text-brand-green">{formatINR(bill.total)}</span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    Estimated delivery: {formatDateShort(bill.estimatedDate)} |{" "}
                    {bill.estimatedSlot}
                  </p>
                </div>

                {pendingSwapsCount > 0 && (
                  <p className="text-xs font-medium text-warning-ink">
                    Please tap Accept or Skip on {pendingSwapsCount} proposed swap
                    {pendingSwapsCount > 1 ? "s" : ""} above (pending swaps are currently included in total).
                  </p>
                )}

                <div className="sticky bottom-16 md:bottom-2 z-20 rounded-[10px] border-2 border-ink bg-surface-white p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-sm font-bold text-ink">
                    <span>{t(language, "totalToPay")}</span>
                    <span className="font-display text-xl text-primary tabular-nums">
                      {formatINR(bill.total, language)}
                    </span>
                  </div>
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => router.push(`/c/pay/${activeOrder.id}`)}
                  >
                    {t(language, "approveBillAndPay")} ({formatINR(bill.total, language)})
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Already paid */}
      {["paid", "packing", "out_for_delivery", "delivered"].includes(activeOrder.status) && (
        <Card className="parchi-card-shadow">
          <CardContent className="space-y-3 py-6 text-center">
            <p className="font-display text-xl font-bold text-brand-green">
              Bill approved & paid!
            </p>
            <Link
              href={`/c/orders/${activeOrder.id}`}
              className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-6 text-sm font-semibold text-white"
            >
              Track delivery
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
