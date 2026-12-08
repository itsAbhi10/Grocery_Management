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
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const BASE_REF = new Date("2026-12-05T23:59:59.000Z").getTime();

export default function AdminDashboardPage() {
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);
  const claims = useParchiStore((s) => s.claims);
  const settings = useParchiStore((s) => s.settings);

  const [daysRange, setDaysRange] = useState<7 | 30 | 90>(90);
  const [areaFilter, setAreaFilter] = useState<string>("all");

  const filteredShopIds = useMemo(() => {
    if (areaFilter === "all") return new Set(shops.map((s) => s.id));
    return new Set(shops.filter((s) => s.area === areaFilter).map((s) => s.id));
  }, [shops, areaFilter]);

  const rangedOrders = useMemo(() => {
    const cutoff = BASE_REF - daysRange * 86400000;
    return orders.filter(
      (o) =>
        filteredShopIds.has(o.shopId) &&
        new Date(o.createdAt).getTime() >= cutoff
    );
  }, [orders, filteredShopIds, daysRange]);

  const paidOrders = useMemo(
    () =>
      rangedOrders.filter(
        (o) => o.paymentStatus === "paid" || o.status === "delivered"
      ),
    [rangedOrders]
  );

  // Computed directly from AdminSettings (A7)
  const metrics = useMemo(() => {
    const gmv = paidOrders.reduce((s, o) => s + o.totalAmount, 0);
    const commissionRev = (gmv * settings.commissionRatePct) / 100;
    const paymentFees = paidOrders.reduce((s, o) => {
      const pct = o.paymentMethod === "card" ? settings.cardFeePct : settings.upiFeePct;
      return s + (o.totalAmount * pct) / 100;
    }, 0);
    const netRevenue = commissionRev - paymentFees;

    const activeShopCount = shops.filter((s) => s.status === "approved").length;
    const activeCustSet = new Set(rangedOrders.map((o) => o.customerId));
    const custOrderCounts: Record<string, number> = {};
    rangedOrders.forEach((o) => {
      custOrderCounts[o.customerId] = (custOrderCounts[o.customerId] ?? 0) + 1;
    });
    const repeatCusts = Object.values(custOrderCounts).filter((c) => c >= 2).length;
    const repeatRate =
      activeCustSet.size > 0 ? Math.round((repeatCusts / activeCustSet.size) * 100) : 0;
    const claimsRate =
      rangedOrders.length > 0
        ? ((claims.length / rangedOrders.length) * 100).toFixed(1)
        : "0.0";

    return {
      gmv,
      commissionRev,
      paymentFees,
      netRevenue,
      activeShopCount,
      activeCustomers: activeCustSet.size,
      repeatRate,
      claimsRate,
    };
  }, [paidOrders, settings, shops, rangedOrders, claims]);

  // Orders over time series
  const ordersOverTime = useMemo(() => {
    const buckets: { label: string; orders: number; gmv: number }[] = [];
    const step = daysRange === 7 ? 1 : daysRange === 30 ? 3 : 7;
    for (let i = daysRange - 1; i >= 0; i -= step) {
      const end = BASE_REF - i * 86400000;
      const start = end - step * 86400000;
      const slice = rangedOrders.filter((o) => {
        const ts = new Date(o.createdAt).getTime();
        return ts > start && ts <= end;
      });
      buckets.push({
        label: new Date(end).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        }),
        orders: slice.length,
        gmv: slice.reduce((s, o) => s + o.totalAmount, 0),
      });
    }
    return buckets;
  }, [rangedOrders, daysRange]);

  const shopsByStatus = useMemo(() => {
    const counts = {
      approved: shops.filter((s) => s.status === "approved").length,
      pending: shops.filter((s) => s.status === "pending").length,
      needs_info: shops.filter((s) => s.status === "needs_more_info").length,
      rejected: shops.filter((s) => s.status === "rejected" || s.status === "suspended").length,
    };
    return [
      { status: "Approved", count: counts.approved, color: "#1B5E3F" },
      { status: "Pending", count: counts.pending, color: "#F2A900" },
      { status: "More info", count: counts.needs_info, color: "#5B6770" },
      { status: "Rejected/Susp", count: counts.rejected, color: "#B42318" },
    ];
  }, [shops]);

  const topShops = useMemo(() => {
    return shops
      .filter((s) => s.status === "approved")
      .map((s) => {
        const sOrders = paidOrders.filter((o) => o.shopId === s.id);
        const gmv = sOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        return {
          shop: s,
          orderCount: sOrders.length,
          gmv,
          commission: (gmv * settings.commissionRatePct) / 100,
        };
      })
      .sort((a, b) => b.gmv - a.gmv);
  }, [shops, paidOrders, settings.commissionRatePct]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-green">
            {t(language, "adminDashboardTitle")}
          </h1>
          <p className="text-xs text-ink-muted">
            {t(language, "commissionLabel")}: {settings.commissionRatePct}% · UPI {settings.upiFeePct}% · Card {settings.cardFeePct}%
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by area"
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="min-h-10 rounded-xl border border-input bg-surface-white px-3 text-xs font-medium"
          >
            <option value="all">All areas</option>
            <option value={BRAND.neighbourhood}>{BRAND.neighbourhood}</option>
          </select>

          <div className="inline-flex rounded-full border border-border bg-surface-white p-1">
            {([7, 30, 90] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDaysRange(d)}
                className={`min-h-8 rounded-full px-3 text-xs font-semibold ${
                  daysRange === d ? "bg-brand-green text-white" : "text-ink-muted"
                }`}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "kpiOrders")}</p>
            <p className="font-display text-2xl font-bold text-ink">{rangedOrders.length}</p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "gmvLabel")}</p>
            <p className="font-display text-2xl font-bold text-ink">{formatINR(metrics.gmv, language)}</p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">
              {t(language, "commissionLabel")} ({settings.commissionRatePct}%)
            </p>
            <p className="font-display text-2xl font-bold text-brand-green">
              {formatINR(metrics.commissionRev, language)}
            </p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "paymentFeesLabel")}</p>
            <p className="font-display text-2xl font-bold text-danger">
              -{formatINR(metrics.paymentFees, language)}
            </p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow bg-mint-wash col-span-2 lg:col-span-1">
          <CardContent className="py-3.5">
            <p className="text-xs text-brand-green-dark">{t(language, "netRevenueLabel")}</p>
            <p className="font-display text-2xl font-bold text-brand-green">
              {formatINR(metrics.netRevenue, language)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Card className="parchi-card-shadow">
          <CardContent className="py-3">
            <p className="text-xs text-ink-muted">{t(language, "activeShopsLabel")}</p>
            <p className="font-display text-xl font-bold text-ink">{metrics.activeShopCount}</p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3">
            <p className="text-xs text-ink-muted">{t(language, "activeCustomersLabel")}</p>
            <p className="font-display text-xl font-bold text-ink">
              {metrics.activeCustomers} / {customers.length}
            </p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3">
            <p className="text-xs text-ink-muted">{t(language, "repeatRateLabel")}</p>
            <p className="font-display text-xl font-bold text-brand-green">{metrics.repeatRate}%</p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3">
            <p className="text-xs text-ink-muted">{t(language, "claimsRateLabel")}</p>
            <p className="font-display text-xl font-bold text-ink">{metrics.claimsRate}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="parchi-card-shadow lg:col-span-8">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base">{t(language, "ordersOverTime")}</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ordersOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DACB" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#1B5E3F"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="parchi-card-shadow lg:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base">Shops by status</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shopsByStatus}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DACB" />
                <XAxis dataKey="status" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {shopsByStatus.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Shops Table */}
      <Card className="parchi-card-shadow overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="font-display text-lg">Top shops ({daysRange}d)</CardTitle>
          <Link href="/a/settings" className="text-xs font-semibold text-brand-green hover:underline">
            Adjust commission & what-if
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>Shop</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>GMV</TableHead>
                <TableHead>Commission</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topShops.map((row) => (
                <TableRow key={row.shop.id} className="h-10">
                  <TableCell className="font-semibold">
                    <Link href={`/a/shops/${row.shop.id}`} className="hover:underline text-brand-green">
                      {row.shop.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-xs text-ink-muted">{row.shop.area}</TableCell>
                  <TableCell>{row.orderCount}</TableCell>
                  <TableCell>{formatINR(row.gmv)}</TableCell>
                  <TableCell className="font-semibold text-brand-green">
                    {formatINR(row.commission)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
