"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatDateShort, formatINR } from "@/lib/format";
import { AddressPicker } from "@/components/customer/address-picker";
import { useParchiStore } from "@/lib/store";
import type { PaymentMethod } from "@/lib/types";

const UPI_APPS = ["Google Pay", "PhonePe", "Paytm", "BHIM UPI"];

export function PayClient({ orderId }: { orderId: string }) {
  const router = useRouter();
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const approveBillAndPay = useParchiStore((s) => s.approveBillAndPay);

  const order = orders.find((o) => o.id === orderId);
  const shop = shops.find((s) => s.id === order?.shopId);

  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [upiApp, setUpiApp] = useState(UPI_APPS[0]);
  const [payState, setPayState] = useState<"ready" | "failed" | "success">("ready");

  if (!order) {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="py-10 text-center space-y-3">
          <p className="font-display text-lg font-bold">Order not found</p>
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

  function handlePay(simulateFailure = false) {
    const ok = approveBillAndPay(order!.id, method, simulateFailure);
    if (!ok) {
      setPayState("failed");
      toast.error("Payment could not complete. You have not been charged twice.");
      return;
    }
    setPayState("success");
    toast.success("Payment successful! Your delivery slot is confirmed.");
  }

  if (payState === "success" || order.paymentStatus === "paid") {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-mint-wash text-brand-green">
            <CheckCircle2 className="size-8" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold text-brand-green">
              Paid {formatINR(order.totalAmount)}!
            </h1>
            <p className="text-sm text-ink-muted">
              Slot confirmed with {shop?.name}: {formatDateShort(order.preferredDate)} |{" "}
              {order.preferredSlot}
            </p>
          </div>
          <Button onClick={() => router.replace(`/c/orders/${order.id}`)} className="w-full max-w-xs">
            View live order tracker
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Link
        href={`/c/requests/${order.id}`}
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to bill review
      </Link>

      {payState === "failed" && (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger-wash p-4 space-y-2"
        >
          <div className="flex items-start gap-2.5 text-danger">
            <AlertTriangle className="size-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-sm">
                Payment pending — you will not be charged twice
              </p>
              <p className="text-xs">
                Your UPI request timed out before confirmation. If money was debited, it auto-reverses within 24 hours. You can safely retry below.
              </p>
            </div>
          </div>
          <Button size="sm" onClick={() => handlePay(false)}>
            <RefreshCw className="size-3.5" /> Retry payment ({formatINR(order.totalAmount)})
          </Button>
        </div>
      )}

      <Card className="parchi-card-shadow">
        <CardHeader>
          <CardTitle className="font-display text-2xl text-brand-green">
            Pay {formatINR(order.totalAmount)}
          </CardTitle>
          <CardDescription>
            {order.orderNumber} | {shop?.name} | Mock UPI checkout
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMethod("upi")}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${
                method === "upi"
                  ? "border-brand-green bg-mint-wash text-brand-green-dark"
                  : "border-border bg-surface-white text-ink"
              }`}
            >
              <Smartphone className="size-4" /> UPI (0% fee)
            </button>
            <button
              type="button"
              onClick={() => setMethod("card")}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${
                method === "card"
                  ? "border-brand-green bg-mint-wash text-brand-green-dark"
                  : "border-border bg-surface-white text-ink"
              }`}
            >
              <CreditCard className="size-4" /> Card (mock)
            </button>
          </div>

          {method === "upi" && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-ink-muted">
                Choose UPI app
              </p>
              <div className="grid grid-cols-2 gap-2">
                {UPI_APPS.map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setUpiApp(app)}
                    className={`min-h-11 rounded-xl border px-3 text-sm font-medium ${
                      upiApp === app
                        ? "border-brand-green bg-mint-wash text-brand-green-dark font-semibold"
                        : "border-border bg-surface-white text-ink"
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
            </div>
          )}

          <AddressPicker />

          <div className="flex items-center gap-2 rounded-xl bg-canvas-cream px-3.5 py-2.5 text-xs text-ink-muted">
            <ShieldCheck className="size-4 text-brand-green shrink-0" />
            <span>Mock payment only. No real money is charged.</span>
          </div>

          <Button size="lg" className="w-full" onClick={() => handlePay(false)}>
            Pay {formatINR(order.totalAmount)} via {method === "upi" ? upiApp : "Card"}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => handlePay(true)}
          >
            Simulate payment failure & retry state
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
