"use client";

import { useMemo } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatDateShort, formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopPayoutsPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const orders = useParchiStore((s) => s.orders);
  const settings = useParchiStore((s) => s.settings);

  const paidOrders = useMemo(
    () =>
      orders
        .filter((o) => o.shopId === activeShopId && o.paymentStatus === "paid")
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [orders, activeShopId]
  );

  const summary = useMemo(() => {
    let gross = 0;
    let commission = 0;
    let paymentFees = 0;
    for (const o of paidOrders) {
      gross += o.totalAmount;
      commission += (o.totalAmount * settings.commissionRatePct) / 100;
      const feePct = o.paymentMethod === "card" ? settings.cardFeePct : settings.upiFeePct;
      paymentFees += (o.totalAmount * feePct) / 100;
    }
    return {
      gross,
      commission,
      paymentFees,
      net: gross - commission - paymentFees,
    };
  }, [paidOrders, settings]);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "payoutsTitle")}
        subtitle={`${t(language, "commissionLabel")} ${settings.commissionRatePct}% · UPI ${settings.upiFeePct}% · Card ${settings.cardFeePct}%`}
      />

      <ShopApprovalGate>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "grossSales")}</p>
                <p className="font-display text-2xl font-bold text-ink">
                  {formatINR(summary.gross, language)}
                </p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">
                  {t(language, "commissionLabel")} ({settings.commissionRatePct}%)
                </p>
                <p className="font-display text-2xl font-bold text-danger">
                  -{formatINR(summary.commission, language)}
                </p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow">
              <CardContent className="py-3.5">
                <p className="text-xs text-ink-muted">{t(language, "paymentFeesLabel")}</p>
                <p className="font-display text-2xl font-bold text-ink">
                  -{formatINR(summary.paymentFees, language)}
                </p>
              </CardContent>
            </Card>
            <Card className="parchi-card-shadow bg-mint-wash">
              <CardContent className="py-3.5">
                <p className="text-xs text-brand-green-dark">{t(language, "netSettled")}</p>
                <p className="font-display text-2xl font-bold text-brand-green">
                  {formatINR(summary.net, language)}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#31310F]">
              {t(language, "kpiOrders")} ({paidOrders.length})
            </h2>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.success("Monthly statement PDF downloaded (mock)")}
            >
              <Download className="size-4" /> {t(language, "downloadStatement")}
            </Button>
          </div>

          {/* Mobile Stacked Cards (< 768px) */}
          <div className="space-y-2.5 md:hidden">
            {paidOrders.slice(0, 15).map((o) => {
              const comm = (o.totalAmount * settings.commissionRatePct) / 100;
              const feePct = o.paymentMethod === "card" ? settings.cardFeePct : settings.upiFeePct;
              const fee = (o.totalAmount * feePct) / 100;
              return (
                <Card key={o.id} className="border-[#C7B3A2] bg-[#FFFFFF]">
                  <CardContent className="flex items-center justify-between gap-2 p-3.5">
                    <div>
                      <p className="text-xs font-bold text-[#31310F]">{o.orderNumber}</p>
                      <p className="text-[11px] text-[#5C5B44]">
                        {formatDateShort(o.createdAt, language)} · {(o.paymentMethod ?? "upi").toUpperCase()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-base font-bold text-[#609E31]">
                        {formatINR(o.totalAmount - comm - fee, language)}
                      </p>
                      <p className="text-[11px] text-[#5C5B44]">
                        Gross {formatINR(o.totalAmount, language)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Desktop Table (>= 768px) */}
          <Card className="hidden md:block parchi-card-shadow overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base">
                {t(language, "payoutsTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/60">
                  <TableRow className="h-10">
                    <TableHead>{t(language, "kpiOrders")}</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>{t(language, "grossSales")}</TableHead>
                    <TableHead>{t(language, "commissionLabel")}</TableHead>
                    <TableHead>{t(language, "paymentFeesLabel")}</TableHead>
                    <TableHead>{t(language, "netSettled")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paidOrders.slice(0, 15).map((o) => {
                    const comm = (o.totalAmount * settings.commissionRatePct) / 100;
                    const feePct =
                      o.paymentMethod === "card" ? settings.cardFeePct : settings.upiFeePct;
                    const fee = (o.totalAmount * feePct) / 100;
                    return (
                      <TableRow key={o.id} className="h-10">
                        <TableCell className="font-semibold">{o.orderNumber}</TableCell>
                        <TableCell className="text-xs text-ink-muted">
                          {formatDateShort(o.createdAt, language)}
                        </TableCell>
                        <TableCell className="uppercase text-xs">
                          {o.paymentMethod ?? "upi"}
                        </TableCell>
                        <TableCell>{formatINR(o.totalAmount, language)}</TableCell>
                        <TableCell className="text-danger">-{formatINR(comm, language)}</TableCell>
                        <TableCell>{formatINR(fee, language)}</TableCell>
                        <TableCell className="font-semibold text-brand-green">
                          {formatINR(o.totalAmount - comm - fee, language)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </ShopApprovalGate>
    </div>
  );
}
