"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Package, RotateCcw, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDateShort, formatINR } from "@/lib/format";
import { slotLabel, statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const PAGE_SIZE = 8;

export default function CustomerOrdersPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const lists = useParchiStore((s) => s.lists);
  const bills = useParchiStore((s) => s.bills);
  const claims = useParchiStore((s) => s.claims);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "delivered" | "cancelled" | "with_claim"
  >("all");
  const [dateRange, setDateRange] = useState<"all" | "30d" | "3m" | "custom">("all");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [shopFilter, setShopFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.customerId === activeCustomerId)
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [orders, activeCustomerId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const refTime = new Date("2026-12-06T00:00:00.000Z").getTime();

    return myOrders.filter((o) => {
      const shop = shops.find((s) => s.id === o.shopId);
      const list = lists.find((l) => l.id === o.listId);
      const bill = bills.find((b) => b.id === o.billId || b.requestId === o.id);
      const hasClaim = claims.some((c) => c.orderId === o.id);

      if (statusFilter === "active") {
        if (["delivered", "cancelled", "declined"].includes(o.status)) return false;
      } else if (statusFilter === "delivered" && o.status !== "delivered") {
        return false;
      } else if (
        statusFilter === "cancelled" &&
        o.status !== "cancelled" &&
        o.status !== "declined"
      ) {
        return false;
      } else if (statusFilter === "with_claim" && !hasClaim) {
        return false;
      }

      if (shopFilter !== "all" && o.shopId !== shopFilter) return false;

      const createdMs = new Date(o.createdAt).getTime();
      if (dateRange === "30d" && refTime - createdMs > 30 * 86400000) return false;
      if (dateRange === "3m" && refTime - createdMs > 90 * 86400000) return false;
      if (dateRange === "custom") {
        if (customFrom && o.createdAt.slice(0, 10) < customFrom) return false;
        if (customTo && o.createdAt.slice(0, 10) > customTo) return false;
      }

      if (q) {
        const shopText = `${shop?.name ?? ""} ${shop?.nameHi ?? ""}`.toLowerCase();
        const itemText = [
          ...(list?.lines.map((l) => l.rawText) ?? []),
          ...(bill?.lines.map((l) => l.name) ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (
          !o.orderNumber.toLowerCase().includes(q) &&
          !shopText.includes(q) &&
          !itemText.includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [myOrders, shops, lists, bills, claims, query, statusFilter, shopFilter, dateRange, customFrom, customTo]);

  const paginated = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  // Group paginated orders by month
  const grouped = useMemo(() => {
    const map = new Map<string, typeof paginated>();
    const fmt = new Intl.DateTimeFormat(language === "hi" ? "hi-IN-u-nu-latn" : "en-IN", {
      month: "long",
      year: "numeric",
    });
    for (const o of paginated) {
      const label = fmt.format(new Date(o.createdAt));
      const arr = map.get(label) ?? [];
      arr.push(o);
      map.set(label, arr);
    }
    return Array.from(map.entries());
  }, [paginated, language]);

  function clearFilters() {
    setQuery("");
    setStatusFilter("all");
    setDateRange("all");
    setCustomFrom("");
    setCustomTo("");
    setShopFilter("all");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {t(language, "menuOrderHistory")}
          </h1>
          <p className="text-xs text-ink-muted">
            {filtered.length} {t(language, "ordersMatchingLabel")}
          </p>
        </div>
        <Link href="/c/list/new">
          <Button size="sm">{t(language, "newList")}</Button>
        </Link>
      </div>

      {/* Filters */}
      {myOrders.length > 0 && (
        <div className="rounded-[10px] border border-border bg-surface-white p-3.5 space-y-3">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 size-4 text-ink-muted" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(language, "searchOrdersPlaceholder")}
                aria-label={t(language, "searchOrdersPlaceholder")}
                className="pl-9"
              />
            </div>

            <select
              aria-label={t(language, "statusLabel")}
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as "all" | "active" | "delivered" | "cancelled" | "with_claim"
                )
              }
              className="min-h-11 rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-xs font-medium text-ink"
            >
              <option value="all">{t(language, "allStatuses")}</option>
              <option value="active">{t(language, "filterActiveOrders")}</option>
              <option value="delivered">{statusLabel("delivered", language)}</option>
              <option value="cancelled">{statusLabel("cancelled", language)}</option>
              <option value="with_claim">{t(language, "filterWithClaim")}</option>
            </select>

            <select
              aria-label={t(language, "dateRangeLabel")}
              value={dateRange}
              onChange={(e) =>
                setDateRange(e.target.value as "all" | "30d" | "3m" | "custom")
              }
              className="min-h-11 rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-xs font-medium text-ink"
            >
              <option value="all">{t(language, "allDatesOpt")}</option>
              <option value="30d">{t(language, "last30DaysOpt")}</option>
              <option value="3m">{t(language, "last3MonthsOpt")}</option>
              <option value="custom">{t(language, "customRangeOpt")}</option>
            </select>

            <select
              aria-label={t(language, "shopLabel")}
              value={shopFilter}
              onChange={(e) => setShopFilter(e.target.value)}
              className="min-h-11 rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-xs font-medium text-ink"
            >
              <option value="all">{t(language, "allShops")}</option>
              {shops
                .filter((s) => s.status === "approved")
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {language === "hi" && s.nameHi ? s.nameHi : s.name}
                  </option>
                ))}
            </select>
          </div>

          {dateRange === "custom" && (
            <div className="grid gap-2 sm:grid-cols-2">
              <Input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                aria-label={t(language, "fromDateLabel")}
              />
              <Input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                aria-label={t(language, "toDateLabel")}
              />
            </div>
          )}
        </div>
      )}

      {myOrders.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <Package className="size-8 text-ink-muted" />
            <p className="font-semibold text-ink">{t(language, "noOrdersYetTitle")}</p>
            <Link href="/c/list/new">
              <Button>{t(language, "sendFirstListBtn")}</Button>
            </Link>
          </CardContent>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <Package className="size-8 text-ink-muted" />
            <p className="font-semibold text-ink">{t(language, "noMatchingOrdersTitle")}</p>
            <Button variant="outline" onClick={clearFilters}>
              {t(language, "clearFiltersBtn")}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-5">
          {grouped.map(([monthLabel, monthOrders]) => (
            <section key={monthLabel} className="space-y-2.5">
              <h2 className="font-display text-sm font-bold text-ink-muted">
                {monthLabel}
              </h2>
              <div className="space-y-3">
                {monthOrders.map((order) => {
                  const shop = shops.find((s) => s.id === order.shopId);
                  const list = lists.find((l) => l.id === order.listId);
                  const bill = bills.find((b) => b.id === order.billId || b.requestId === order.id);
                  const itemCount = bill?.lines.length ?? list?.lines.length ?? 0;
                  const isBillStep =
                    order.status === "awaiting_shop" ||
                    order.status === "bill_ready" ||
                    order.status === "approved_unpaid";
                  const detailHref = isBillStep
                    ? `/c/requests/${order.id}`
                    : `/c/orders/${order.id}`;

                  return (
                    <Card key={order.id}>
                      <CardContent className="space-y-3 py-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-ink-muted">
                              {order.orderNumber} | {formatDateShort(order.createdAt, language)}
                              {itemCount > 0 ? ` | ${itemCount} ${t(language, "itemsLabel")}` : ""}
                            </p>
                            <p className="font-display text-lg font-bold text-ink">
                              {language === "hi"
                                ? shop?.nameHi ?? shop?.name
                                : shop?.name ?? "Kirana Store"}
                            </p>
                          </div>
                          <Badge
                            variant={
                              order.status === "delivered"
                                ? "secondary"
                                : order.status === "bill_ready"
                                ? "default"
                                : order.status === "cancelled" || order.status === "declined"
                                ? "destructive"
                                : "sticker"
                            }
                          >
                            {statusLabel(order.status, language)}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-ink-muted">
                            {slotLabel(order.preferredSlot, language)}
                          </span>
                          <span className="font-bold tabular-nums text-ink">
                            {order.totalAmount > 0
                              ? formatINR(order.totalAmount, language)
                              : statusLabel("awaiting_shop", language)}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={detailHref}
                            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-[8px] border-2 border-ink px-4 text-xs font-semibold text-ink hover:bg-mint-wash"
                          >
                            {isBillStep ? t(language, "reviewBillBtn") : t(language, "viewDetailsBtn")}
                          </Link>
                          <Link
                            href={`/c/list/new?reorder=${order.id}`}
                            className="inline-flex min-h-10 items-center justify-center gap-1 rounded-[8px] bg-secondary px-4 text-xs font-semibold text-ink hover:bg-border"
                          >
                            <RotateCcw className="size-3.5" /> {t(language, "orderAgainBtn")}
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}

          {filtered.length > visibleCount && (
            <div className="flex justify-center pt-2">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
              >
                {t(language, "loadMoreOrdersBtn")}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
