"use client";

import Link from "next/link";
import { ArrowRight, Package, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateShort, formatINR } from "@/lib/format";
import { slotLabel, statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerOrdersPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);

  const myOrders = orders
    .filter((o) => o.customerId === activeCustomerId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-brand-green">{t(language, "yourOrders")}</h1>
        <Link
          href="/c/list/new"
          className="inline-flex min-h-10 items-center rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
        >
          {t(language, "newList")}
        </Link>
      </div>

      {myOrders.length === 0 ? (
        <Card className="parchi-card-shadow">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <Package className="size-8 text-ink-muted" />
            <p className="font-semibold text-ink">No orders yet</p>
            <Link
              href="/c/list/new"
              className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
            >
              Send your first list
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {myOrders.map((order) => {
            const shop = shops.find((s) => s.id === order.shopId);
            const isBillStep =
              order.status === "awaiting_shop" ||
              order.status === "bill_ready" ||
              order.status === "approved_unpaid";
            const detailHref = isBillStep
              ? `/c/requests/${order.id}`
              : `/c/orders/${order.id}`;

            return (
              <Card key={order.id} className="parchi-card-shadow">
                <CardContent className="space-y-3 py-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-ink-muted">
                        {order.orderNumber} · {formatDateShort(order.createdAt, language)}
                      </p>
                      <p className="font-display text-lg font-bold text-ink">
                        {language === "hi" ? (shop?.nameHi ?? shop?.name) : (shop?.name ?? "Kirana Store")}
                      </p>
                    </div>
                    <Badge
                      className={
                        order.status === "delivered"
                          ? "rounded-full bg-mint-wash text-brand-green-dark"
                          : order.status === "bill_ready"
                          ? "rounded-full bg-brand-green text-white"
                          : order.status === "cancelled" || order.status === "declined"
                          ? "rounded-full bg-danger-wash text-danger"
                          : "rounded-full bg-warning-wash text-warning-ink"
                      }
                    >
                      {statusLabel(order.status, language)}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-muted">
                      {slotLabel(order.preferredSlot, language)}
                    </span>
                    <span className="font-bold text-ink">
                      {order.totalAmount > 0 ? formatINR(order.totalAmount, language) : statusLabel("awaiting_shop", language)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={detailHref}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
                    >
                      {order.status === "bill_ready" ? t(language, "reviewBill") : t(language, "viewDetails")}
                      <ArrowRight className="size-3.5" />
                    </Link>
                    <Link
                      href={`/c/list/new?listId=${order.listId}&shopId=${order.shopId}`}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-brand-green px-4 text-xs font-semibold text-brand-green hover:bg-mint-wash"
                    >
                      <RotateCcw className="size-3.5" /> {t(language, "reorder")}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
