"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  MessageCircle,
  Phone,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDateShort, formatDateTime, formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { Claim } from "@/lib/types";

const STEPS = [
  { key: "paid", label: "Confirmed" },
  { key: "packing", label: "Packed" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
] as const;

export function OrderTrackerClient({ orderId }: { orderId: string }) {
  const language = useParchiStore((s) => s.language);
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const bills = useParchiStore((s) => s.bills);
  const claims = useParchiStore((s) => s.claims);
  const rateOrder = useParchiStore((s) => s.rateOrder);
  const raiseClaim = useParchiStore((s) => s.raiseClaim);

  const order = orders.find((o) => o.id === orderId);
  const shop = shops.find((s) => s.id === order?.shopId);
  const bill = bills.find((b) => b.id === order?.billId);
  const orderClaims = claims.filter((c) => c.orderId === orderId);

  const [rating, setRating] = useState(order?.rating ?? 5);
  const [ratingNote, setRatingNote] = useState(order?.ratingNote ?? "");
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [affectedItem, setAffectedItem] = useState(
    bill?.lines[0]?.name ?? "Tata Salt Iodised (1 kg)"
  );
  const [claimReason, setClaimReason] = useState<Claim["reason"]>("missing");
  const [claimDesc, setClaimDesc] = useState("");
  const [hasPhotoMock, setHasPhotoMock] = useState(true);
  const [requestedAmt, setRequestedAmt] = useState("60");

  function handleDownloadInvoice() {
    if (!order) return;
    const shopName = shop?.name ?? "Kirana Store";
    const lines = bill?.lines ?? [];
    const textLines = [
      `NITYA ITEMISED INVOICE (MOCK)`,
      `Order: ${order.orderNumber}`,
      `Date: ${formatDateShort(order.createdAt, language)}`,
      `Shop: ${shopName} (${shop?.phone ?? ""})`,
      `Slot: ${order.preferredSlot}`,
      `Payment: ${(order.paymentMethod ?? "upi").toUpperCase()} (${order.paymentStatus})`,
      `----------------------------------------`,
      ...lines.map(
        (l) =>
          `${l.name} (${l.packSize}) x${l.quantity} - Rs ${l.unitPrice * l.quantity}`
      ),
      `----------------------------------------`,
      `Delivery Fee: Rs ${order.deliveryFee}`,
      `Total: Rs ${order.totalAmount}`,
    ].join("\n");
    const blob = new Blob([textLines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${order.orderNumber}-invoice.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t(language, "invoiceDownloadedToast"));
  }

  if (!order) {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="py-10 text-center space-y-3">
          <p className="font-display text-lg font-bold">Order not found</p>
          <Link
            href="/c/orders"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
          >
            Back to orders
          </Link>
        </CardContent>
      </Card>
    );
  }

  const currentStepIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.key === order.status)
  );

  function handleSubmitClaim(e: React.FormEvent) {
    e.preventDefault();
    if (!claimDesc.trim()) {
      toast.error("Please describe what was missing or wrong.");
      return;
    }
    raiseClaim({
      orderId: order!.id,
      customerId: order!.customerId,
      shopId: order!.shopId,
      affectedItemName: affectedItem,
      reason: claimReason,
      description: claimDesc.trim(),
      hasPhotoMock,
      requestedAmount: Math.max(10, Number(requestedAmt) || 50),
    });
    setShowClaimForm(false);
    setClaimDesc("");
    toast.success("Claim submitted to shopkeeper & admin.");
  }

  return (
    <div className="space-y-5 pb-10">
      <Link
        href="/c/orders"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> All orders
      </Link>

      {/* Delivery Slot & Step Tracker */}
      <Card className="parchi-card-shadow">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-ink-muted">
                {order.orderNumber} | {shop?.name}
              </p>
              <CardTitle className="font-display text-2xl text-brand-green">
                {order.status === "delivered"
                  ? "Delivered"
                  : `Slot: ${formatDateShort(order.preferredDate)} | ${order.preferredSlot}`}
              </CardTitle>
            </div>
            {order.isPrioritySlot && (
              <Badge className="rounded-full bg-accent-turmeric text-ink font-bold">
                <Sparkles className="mr-1 size-3.5" /> Priority slot
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* 4-step progress */}
          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((st, idx) => {
              const done = idx <= currentStepIdx && ["paid", "packing", "out_for_delivery", "delivered"].includes(order.status);
              return (
                <div key={st.key} className="space-y-1.5 text-center">
                  <div
                    className={`h-2 rounded-full ${
                      done ? "bg-brand-green" : "bg-muted"
                    }`}
                  />
                  <p
                    className={`text-[11px] font-semibold ${
                      done ? "text-brand-green" : "text-ink-muted"
                    }`}
                  >
                    {st.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => toast.info(`Calling ${shop?.name} (${shop?.phone}) — mock`)}
            >
              <Phone className="size-4" /> Call shop
            </Button>
            <Link
              href="/whatsapp-sim"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[8px] border-2 border-ink px-4 text-sm font-semibold text-ink hover:bg-mint-wash"
            >
              <MessageCircle className="size-4" /> WhatsApp shop
            </Link>
            <Link
              href={`/c/list/new?reorder=${order.id}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-secondary px-4 text-sm font-semibold text-ink hover:bg-border"
            >
              <RotateCcw className="size-4" /> {t(language, "orderAgainBtn")}
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownloadInvoice}
            >
              <Download className="size-4" /> {t(language, "downloadInvoiceBtn")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* C11: After Delivery — Rate & Claim */}
      {order.status === "delivered" && (
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">Rate your delivery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`Rate ${n} stars`}
                  onClick={() => setRating(n)}
                  className="flex size-11 items-center justify-center rounded-full hover:bg-muted"
                >
                  <Star
                    className={`size-6 ${
                      n <= rating
                        ? "fill-accent-turmeric text-accent-turmeric"
                        : "text-ink-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
            <Input
              value={ratingNote}
              onChange={(e) => setRatingNote(e.target.value)}
              placeholder="Optional feedback for the shopkeeper..."
            />
            <Button
              size="sm"
              onClick={() => {
                rateOrder(order.id, rating, ratingNote);
                toast.success("Thanks for rating!");
              }}
            >
              Save rating
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Claims Section */}
      {order.status === "delivered" && (
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="font-display text-lg">
                Something missing or wrong?
              </CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowClaimForm((v) => !v)}
              >
                <AlertCircle className="size-4" /> Report issue
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {showClaimForm && (
              <form
                onSubmit={handleSubmitClaim}
                className="rounded-xl border border-border bg-canvas-cream p-3.5 space-y-3"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="clm-item">Affected item</Label>
                  <Input
                    id="clm-item"
                    value={affectedItem}
                    onChange={(e) => setAffectedItem(e.target.value)}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="clm-reason">Reason</Label>
                    <select
                      id="clm-reason"
                      value={claimReason}
                      onChange={(e) => setClaimReason(e.target.value as Claim["reason"])}
                      className="min-h-11 w-full rounded-xl border border-input bg-surface-white px-3 text-sm"
                    >
                      <option value="missing">Missing item</option>
                      <option value="damaged">Damaged / torn pack</option>
                      <option value="wrong_item">Wrong item delivered</option>
                      <option value="expired">Past best-before date</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="clm-amt">Item value (₹)</Label>
                    <Input
                      id="clm-amt"
                      type="number"
                      inputMode="numeric"
                      value={requestedAmt}
                      onChange={(e) => setRequestedAmt(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="clm-desc">Details</Label>
                  <Textarea
                    id="clm-desc"
                    rows={2}
                    value={claimDesc}
                    onChange={(e) => setClaimDesc(e.target.value)}
                    placeholder="e.g. Ordered 2 packs, received 1."
                    className="bg-surface-white"
                  />
                </div>
                <label className="flex min-h-10 items-center gap-2 text-xs text-ink cursor-pointer">
                  <Checkbox
                    checked={hasPhotoMock}
                    onCheckedChange={(v) => setHasPhotoMock(Boolean(v))}
                  />
                  <span>Attach bag/item photo (mock)</span>
                </label>
                <Button type="submit" className="w-full">
                  Submit claim
                </Button>
              </form>
            )}

            {orderClaims.length === 0 ? (
              <p className="text-xs text-ink-muted">No claims raised on this order.</p>
            ) : (
              orderClaims.map((clm) => (
                <div
                  key={clm.id}
                  className="rounded-xl border border-border bg-surface-white p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {clm.affectedItemName} ({clm.reason.replaceAll("_", " ")})
                    </p>
                    <Badge
                      className={
                        clm.status === "credited" || clm.status === "partial_credit"
                          ? "rounded-full bg-mint-wash text-brand-green-dark"
                          : "rounded-full bg-warning-wash text-warning-ink"
                      }
                    >
                      {clm.status.replaceAll("_", " ")}
                    </Badge>
                  </div>
                  <p className="text-xs text-ink-muted">{clm.description}</p>
                  {clm.creditedAmount > 0 && (
                    <p className="text-xs font-semibold text-brand-green">
                      <CheckCircle2 className="inline size-3.5 mr-1" />
                      Credited {formatINR(clm.creditedAmount)}
                      {clm.resolutionNote ? ` — ${clm.resolutionNote}` : ""}
                    </p>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>
      )}

      {/* Timeline & Total */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">Order timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 text-xs">
          {order.timeline.map((ev, i) => (
            <div key={i} className="flex items-center justify-between gap-2">
              <span className="font-medium text-ink">{ev.label}</span>
              <span className="text-ink-muted">{formatDateTime(ev.timestamp)}</span>
            </div>
          ))}
          <div className="border-t border-border pt-2 flex justify-between text-sm font-bold text-ink">
            <span>Total</span>
            <span>{formatINR(order.totalAmount)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
