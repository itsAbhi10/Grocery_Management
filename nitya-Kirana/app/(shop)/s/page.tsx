"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  LineChart,
  Line,
  PieChart,
  Pie,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertCircle, ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatINR, timeAgo } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const BASE_REF = new Date("2026-12-05T23:59:59.000Z").getTime();

export default function ShopDashboardPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const shops = useParchiStore((s) => s.shops);
  const orders = useParchiStore((s) => s.orders);
  const claims = useParchiStore((s) => s.claims);
  const items = useParchiStore((s) => s.items);

  const [range, setRange] = useState<"today" | "week" | "month">("month");
  const shop = shops.find((s) => s.id === activeShopId) ?? shops[0];

  const shopOrders = useMemo(
    () => orders.filter((o) => o.shopId === shop?.id),
    [orders, shop]
  );

  const rangedOrders = useMemo(() => {
    const days = range === "today" ? 1 : range === "week" ? 7 : 30;
    const cutoff = BASE_REF - days * 86400000;
    return shopOrders.filter((o) => new Date(o.createdAt).getTime() >= cutoff);
  }, [shopOrders, range]);

  const paidOrders = rangedOrders.filter(
    (o) => o.paymentStatus === "paid" || o.status === "delivered"
  );
  const sales = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrder = paidOrders.length > 0 ? sales / paidOrders.length : 0;
  const pendingRequests = shopOrders.filter((o) => o.status === "awaiting_shop");
  const openClaims = claims.filter(
    (c) => c.shopId === shop?.id && c.status === "open"
  );

  const repeatCustomers = useMemo(() => {
    const counts: Record<string, number> = {};
    shopOrders.forEach((o) => {
      counts[o.customerId] = (counts[o.customerId] ?? 0) + 1;
    });
    return Object.values(counts).filter((c) => c >= 2).length;
  }, [shopOrders]);

  // Daily sales chart data (last 7 or 14 days)
  const salesSeries = useMemo(() => {
    const days = range === "today" ? 7 : range === "week" ? 7 : 14;
    const buckets: { day: string; sales: number }[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(BASE_REF - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      const daySales = shopOrders
        .filter((o) => o.createdAt.slice(0, 10) === key && o.paymentStatus === "paid")
        .reduce((s, o) => s + o.totalAmount, 0);
      buckets.push({
        day: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        sales: daySales,
      });
    }
    return buckets;
  }, [shopOrders, range]);

  const topItemsData = useMemo(
    () =>
      items.slice(0, 5).map((it, idx) => ({
        name: it.name.split(" ").slice(0, 2).join(" "),
        units: Math.max(8, 34 - idx * 5 + (shopOrders.length % 7)),
      })),
    [items, shopOrders.length]
  );

  const statusDonut = useMemo(() => {
    const delivered = rangedOrders.filter((o) => o.status === "delivered").length;
    const active = rangedOrders.filter((o) =>
      ["paid", "packing", "out_for_delivery", "bill_ready"].includes(o.status)
    ).length;
    const waiting = rangedOrders.filter((o) => o.status === "awaiting_shop").length;
    return [
      { name: "Delivered", value: Math.max(1, delivered), color: "#0F766E" },
      { name: "In progress", value: active, color: "#F59E0B" },
      { name: "Waiting", value: waiting, color: "#4A6163" },
    ];
  }, [rangedOrders]);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "shopDashboardTitle")}
        subtitle={t(language, "shopDashboardSubtitle")}
      />

      <ShopApprovalGate>
        <div className="space-y-5">
          {/* Range Toggle */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="inline-flex rounded-full border border-border bg-surface-white p-1">
              {(
                [
                  { key: "today", label: t(language, "rangeToday") },
                  { key: "week", label: t(language, "rangeWeek") },
                  { key: "month", label: t(language, "rangeMonth") },
                ] as const
              ).map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRange(r.key)}
                  className={`min-h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                    range === r.key
                      ? "bg-brand-green text-white"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <Link
              href="/s/requests"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
            >
              {t(language, "viewIncomingRequests")} ({pendingRequests.length})
            </Link>
          </div>

          {/* KPI Cards */}
          <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "kpiOrders")}</p>
                <p className="font-display text-2xl font-bold text-ink">{rangedOrders.length}</p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "kpiSales")}</p>
                <p className="font-display text-2xl font-bold text-brand-green">{formatINR(sales, language)}</p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "kpiAvgOrder")}</p>
                <p className="font-display text-2xl font-bold text-ink">{formatINR(avgOrder, language)}</p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "kpiRepeatCustomers")}</p>
                <p className="font-display text-2xl font-bold text-ink">{repeatCustomers}</p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow col-span-2 lg:col-span-1">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "kpiPendingRequests")}</p>
                <p className="font-display text-2xl font-bold text-warning-ink">
                  {pendingRequests.length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts (min-w-0 prevents 360px overflow) */}
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="parchi-card-shadow lg:col-span-5 min-w-0">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-base">{t(language, "salesTrend")}</CardTitle>
              </CardHeader>
              <CardContent className="h-56 min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#C5D4D2" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v) => formatINR(Number(v ?? 0))} />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#0F766E"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="parchi-card-shadow lg:col-span-4">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-base">Top items</CardTitle>
              </CardHeader>
              <CardContent className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topItemsData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#C5D4D2" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="units" fill="#0F766E" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="parchi-card-shadow lg:col-span-3">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-base">Order status</CardTitle>
              </CardHeader>
              <CardContent className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDonut}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={42}
                      outerRadius={70}
                      paddingAngle={3}
                    >
                      {statusDonut.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Needs your attention */}
          <Card className="parchi-card-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-lg">Needs your attention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {pendingRequests.length === 0 && openClaims.length === 0 ? (
                <p className="text-sm text-ink-muted py-2">
                  All caught up! No pending requests or open claims right now.
                </p>
              ) : (
                <>
                  {pendingRequests.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-warning-wash/40 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 text-sm">
                        <Clock className="size-4 text-warning-ink shrink-0" />
                        <span className="font-semibold text-ink">{req.orderNumber}</span>
                        <span className="text-xs text-ink-muted">
                          Received {timeAgo(req.createdAt)} | Slot {req.preferredSlot}
                        </span>
                        {req.isQuoteRequest && (
                          <Badge className="rounded-full bg-accent-turmeric text-ink text-[10px]">
                            Quote request
                          </Badge>
                        )}
                      </div>
                      <Link
                        href={`/s/requests/${req.id}`}
                        className="inline-flex min-h-9 items-center gap-1 rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
                      >
                        Prepare bill <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  ))}
                  {openClaims.map((clm) => (
                    <div
                      key={clm.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-danger/30 bg-danger-wash/50 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 text-sm">
                        <AlertCircle className="size-4 text-danger shrink-0" />
                        <span className="font-semibold text-ink">{clm.affectedItemName}</span>
                        <span className="text-xs text-ink-muted">{clm.reason}</span>
                      </div>
                      <Link
                        href="/s/claims"
                        className="inline-flex min-h-9 items-center rounded-full border border-danger px-4 text-xs font-semibold text-danger hover:bg-danger-wash"
                      >
                        Review claim
                      </Link>
                    </div>
                  ))}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </ShopApprovalGate>
    </div>
  );
}
