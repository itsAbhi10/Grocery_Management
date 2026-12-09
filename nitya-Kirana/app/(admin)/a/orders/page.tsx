"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateShort, formatDateTime, formatINR } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { Order } from "@/lib/types";

export default function AdminOrdersPage() {
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const customers = useParchiStore((s) => s.customers);
  const settings = useParchiStore((s) => s.settings);
  const language = useParchiStore((s) => s.language);

  const [statusFilter, setStatusFilter] = useState("all");
  const [shopFilter, setShopFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    return orders
      .filter((o) => (statusFilter === "all" ? true : o.status === statusFilter))
      .filter((o) => (shopFilter === "all" ? true : o.shopId === shopFilter))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
      .slice(0, 50);
  }, [orders, statusFilter, shopFilter]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-green">
          {t(language, "allOrdersTitle")}
        </h1>
        <p className="text-xs text-ink-muted">{t(language, "allOrdersSubtitle")}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          aria-label={t(language, "statusLabel")}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-10 rounded-xl border border-input bg-surface-white px-3 text-xs font-medium"
        >
          <option value="all">{t(language, "allStatuses")}</option>
          <option value="awaiting_shop">{statusLabel("awaiting_shop", language)}</option>
          <option value="bill_ready">{statusLabel("bill_ready", language)}</option>
          <option value="paid">{statusLabel("paid", language)}</option>
          <option value="packing">{statusLabel("packing", language)}</option>
          <option value="out_for_delivery">{statusLabel("out_for_delivery", language)}</option>
          <option value="delivered">{statusLabel("delivered", language)}</option>
        </select>

        <select
          aria-label={t(language, "shopLabel")}
          value={shopFilter}
          onChange={(e) => setShopFilter(e.target.value)}
          className="min-h-10 rounded-xl border border-input bg-surface-white px-3 text-xs font-medium"
        >
          <option value="all">{t(language, "allShops")}</option>
          {shops.map((s) => (
            <option key={s.id} value={s.id}>
              {language === "hi" && s.nameHi ? s.nameHi : s.name}
            </option>
          ))}
        </select>
      </div>

      <Card className="parchi-card-shadow overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "orderLabel")}</TableHead>
                <TableHead>{t(language, "dateLabel")}</TableHead>
                <TableHead>{t(language, "shopLabel")}</TableHead>
                <TableHead>{t(language, "customerLabel")}</TableHead>
                <TableHead>{t(language, "statusLabel")}</TableHead>
                <TableHead>{t(language, "totalLabel")}</TableHead>
                <TableHead className="text-right">{t(language, "detailLabel")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => {
                const shop = shops.find((s) => s.id === o.shopId);
                const cust = customers.find((c) => c.id === o.customerId);
                return (
                  <TableRow key={o.id} className="h-10">
                    <TableCell className="font-semibold">{o.orderNumber}</TableCell>
                    <TableCell className="text-xs text-ink-muted">
                      {formatDateShort(o.createdAt, language)}
                    </TableCell>
                    <TableCell className="text-xs">
                      {shop ? (language === "hi" && shop.nameHi ? shop.nameHi : shop.name) : ""}
                    </TableCell>
                    <TableCell className="text-xs">{cust?.name}</TableCell>
                    <TableCell>
                      <Badge className="rounded-full bg-mint-wash text-brand-green-dark text-[10px]">
                        {statusLabel(o.status, language)}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatINR(o.totalAmount, language)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="xs" variant="outline" onClick={() => setSelectedOrder(o)}>
                        {t(language, "inspectBtn")}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={Boolean(selectedOrder)} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t(language, "orderLabel")} {selectedOrder?.orderNumber} — {t(language, "timelineLabel")}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 text-xs">
              <div className="rounded-xl bg-canvas-cream p-3 space-y-1">
                <div className="flex justify-between">
                  <span>{t(language, "totalLabel")} ({t(language, "gmvLabel")})</span>
                  <span className="font-semibold">
                    {formatINR(selectedOrder.totalAmount, language)}
                  </span>
                </div>
                <div className="flex justify-between text-brand-green">
                  <span>
                    {t(language, "commissionLabel")} ({settings.commissionRatePct}%)
                  </span>
                  <span>
                    {formatINR((selectedOrder.totalAmount * settings.commissionRatePct) / 100, language)}
                  </span>
                </div>
                <div className="flex justify-between text-ink-muted">
                  <span>
                    {t(language, "paymentFeeLabel")} ({selectedOrder.paymentMethod ?? "upi"})
                  </span>
                  <span>
                    {formatINR(
                      (selectedOrder.totalAmount *
                        (selectedOrder.paymentMethod === "card"
                          ? settings.cardFeePct
                          : settings.upiFeePct)) /
                        100,
                      language
                    )}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-semibold text-ink">{t(language, "timelineLabel")}</p>
                {selectedOrder.timeline.map((ev, i) => (
                  <div key={i} className="flex justify-between text-ink-muted">
                    <span>{ev.label}</span>
                    <span>{formatDateTime(ev.timestamp, language)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
