"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatINR } from "@/lib/format";
import { slotLabel, statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";

export default function ShopOrdersBoardPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const orders = useParchiStore((s) => s.orders);
  const customers = useParchiStore((s) => s.customers);
  const advanceOrderStatus = useParchiStore((s) => s.advanceOrderStatus);

  const [mobileTab, setMobileTab] = useState<OrderStatus>("paid");

  const columns: {
    key: OrderStatus;
    title: string;
    nextStatus?: OrderStatus;
    nextLabel?: string;
    actionText?: string;
  }[] = [
    { key: "bill_ready", title: statusLabel("bill_ready", language) },
    {
      key: "paid",
      title: statusLabel("paid", language),
      nextStatus: "packing",
      nextLabel: "Shop started packing",
      actionText: t(language, "startPacking"),
    },
    {
      key: "packing",
      title: statusLabel("packing", language),
      nextStatus: "out_for_delivery",
      nextLabel: "Out for delivery",
      actionText: t(language, "markOutForDelivery"),
    },
    {
      key: "out_for_delivery",
      title: statusLabel("out_for_delivery", language),
      nextStatus: "delivered",
      nextLabel: "Delivered to customer",
      actionText: t(language, "markDelivered"),
    },
    { key: "delivered", title: statusLabel("delivered", language) },
  ];

  const shopOrders = useMemo(
    () =>
      orders
        .filter((o) => o.shopId === activeShopId)
        .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [orders, activeShopId]
  );

  function renderOrderCard(
    ord: (typeof shopOrders)[number],
    col: (typeof columns)[number]
  ) {
    const cust = customers.find((c) => c.id === ord.customerId);
    return (
      <div
        key={ord.id}
        className="rounded-xl border border-[#C7B3A2] bg-[#F1EEEA]/70 p-3 space-y-2"
      >
        <div className="flex items-center justify-between gap-1">
          <span className="text-xs font-bold text-[#609E31]">{ord.orderNumber}</span>
          {ord.isPrioritySlot && <Sparkles className="size-3.5 text-[#BFAE56]" />}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#31310F] truncate">
            {cust?.name ?? "Customer"}
          </p>
          <p className="text-xs text-[#5C5B44]">
            {slotLabel(ord.preferredSlot, language)} · {formatINR(ord.totalAmount, language)}
          </p>
        </div>
        {col.nextStatus && col.actionText && (
          <Button
            size="sm"
            className="w-full min-h-10"
            onClick={() => {
              advanceOrderStatus(ord.id, col.nextStatus!, col.nextLabel!);
              toast.success(`${ord.orderNumber}: ${col.nextLabel}`);
            }}
          >
            {col.actionText} <ArrowRight className="size-3.5" />
          </Button>
        )}
        {col.key === "delivered" && (
          <p className="inline-flex items-center gap-1 text-xs font-medium text-[#609E31]">
            <CheckCircle2 className="size-3.5" /> {t(language, "completedLabel")}
          </p>
        )}
      </div>
    );
  }

  const activeMobileCol = columns.find((c) => c.key === mobileTab) ?? columns[1];
  const mobileOrders = shopOrders
    .filter((o) => o.status === mobileTab)
    .slice(0, mobileTab === "delivered" ? 10 : 25);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "activeOrdersBoardTitle")}
        subtitle={t(language, "activeOrdersBoardSubtitle")}
      />

      <ShopApprovalGate>
        {/* Mobile: Status Tab Strip + Card List (< 768px) */}
        <div className="space-y-4 md:hidden">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {columns.map((col) => {
              const count = shopOrders.filter((o) => o.status === col.key).length;
              return (
                <button
                  key={col.key}
                  type="button"
                  onClick={() => setMobileTab(col.key)}
                  className={`min-h-10 shrink-0 rounded-full px-3.5 text-xs font-semibold border transition-colors ${
                    mobileTab === col.key
                      ? "border-[#609E31] bg-[#609E31] text-white"
                      : "border-[#C7B3A2] bg-[#FFFFFF] text-[#31310F]"
                  }`}
                >
                  {col.title} ({count})
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {mobileOrders.length === 0 ? (
              <Card className="border-[#C7B3A2] bg-[#FFFFFF]">
                <CardContent className="py-8 text-center text-xs text-[#5C5B44]">
                  {t(language, "noOrdersYet")}
                </CardContent>
              </Card>
            ) : (
              mobileOrders.map((ord) => renderOrderCard(ord, activeMobileCol))
            )}
          </div>
        </div>

        {/* Desktop/Tablet 5-Column Board (>= 768px) */}
        <div className="hidden md:grid gap-3 md:grid-cols-5">
          {columns.map((col) => {
            const colOrders = shopOrders
              .filter((o) => o.status === col.key)
              .slice(0, col.key === "delivered" ? 6 : 20);

            return (
              <Card key={col.key} className="parchi-card-shadow bg-[#FFFFFF]">
                <CardHeader className="pb-2 px-3 pt-3">
                  <div className="flex items-center justify-between gap-1">
                    <CardTitle className="font-display text-sm font-bold text-[#31310F]">
                      {col.title}
                    </CardTitle>
                    <Badge className="rounded-full bg-[#DFD3B1] text-[#31310F] text-[11px]">
                      {shopOrders.filter((o) => o.status === col.key).length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5 px-3 pb-3">
                  {colOrders.length === 0 ? (
                    <p className="text-xs text-[#5C5B44] py-4 text-center">
                      {t(language, "noOrdersYet")}
                    </p>
                  ) : (
                    colOrders.map((ord) => renderOrderCard(ord, col))
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ShopApprovalGate>
    </div>
  );
}
