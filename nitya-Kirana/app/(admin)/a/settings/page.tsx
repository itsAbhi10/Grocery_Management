"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { LogoutButton } from "@/components/logout-button";
import { useParchiStore } from "@/lib/store";
import type { AdminSettings } from "@/lib/types";

export default function AdminSettingsPage() {
  const settings = useParchiStore((s) => s.settings);
  const orders = useParchiStore((s) => s.orders);
  const updateAdminSettings = useParchiStore((s) => s.updateAdminSettings);
  const language = useParchiStore((s) => s.language);

  const [commission, setCommission] = useState(String(settings.commissionRatePct));
  const [upiFee, setUpiFee] = useState(String(settings.upiFeePct));
  const [cardFee, setCardFee] = useState(String(settings.cardFeePct));
  const [deliveryModel, setDeliveryModel] = useState<AdminSettings["deliveryModel"]>(
    settings.deliveryModel
  );
  const [threshold, setThreshold] = useState(String(settings.prioritySlotThreshold));

  const paidOrders = useMemo(
    () => orders.filter((o) => o.paymentStatus === "paid" || o.status === "delivered"),
    [orders]
  );

  const totalGmv = useMemo(
    () => paidOrders.reduce((s, o) => s + o.totalAmount, 0),
    [paidOrders]
  );

  const paymentFeesTotal = useMemo(() => {
    const uPct = Number(upiFee) || 0;
    const cPct = Number(cardFee) || 0;
    return paidOrders.reduce((s, o) => {
      const pct = o.paymentMethod === "card" ? cPct : uPct;
      return s + (o.totalAmount * pct) / 100;
    }, 0);
  }, [paidOrders, upiFee, cardFee]);

  const whatIfRows = useMemo(() => {
    const rates = [2, 5, 8];
    const current = Number(commission) || 0;
    if (!rates.includes(current) && current > 0) {
      rates.push(current);
      rates.sort((a, b) => a - b);
    }
    return rates.map((rate) => {
      const grossComm = (totalGmv * rate) / 100;
      const net = grossComm - paymentFeesTotal;
      const perOrder = paidOrders.length > 0 ? net / paidOrders.length : 0;
      return {
        rate,
        grossComm,
        paymentFeesTotal,
        net,
        perOrder,
        isCurrent: rate === settings.commissionRatePct,
      };
    });
  }, [commission, totalGmv, paymentFeesTotal, paidOrders.length, settings.commissionRatePct]);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateAdminSettings({
      commissionRatePct: Math.max(0, Math.min(25, Number(commission) || 0)),
      upiFeePct: Math.max(0, Math.min(10, Number(upiFee) || 0)),
      cardFeePct: Math.max(0, Math.min(10, Number(cardFee) || 0)),
      deliveryModel,
      prioritySlotThreshold: Math.max(1, Math.min(12, Number(threshold) || 3)),
    });
    toast.success(t(language, "settingsSavedToast"));
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-green">
            {t(language, "revenueSettingsTitle")}
          </h1>
          <p className="text-xs text-ink-muted">{t(language, "revenueSettingsSubtitle")}</p>
        </div>
        <Link
          href="/a"
          className="inline-flex min-h-10 items-center rounded-[8px] border border-brand-green px-4 text-xs font-semibold text-brand-green hover:bg-mint-wash"
        >
          {t(language, "viewDashboardLink")}
        </Link>
      </div>

      <div className="grid gap-4 xl:grid-cols-12 items-start">
      <form onSubmit={handleSave} className="xl:col-span-5">
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">{t(language, "feePerkRulesTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3 xl:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="adm-comm">{t(language, "commissionRateLabel")}</Label>
              <Input
                id="adm-comm"
                type="number"
                step="0.5"
                value={commission}
                onChange={(e) => setCommission(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-upi">{t(language, "upiFeeLabel")}</Label>
              <Input
                id="adm-upi"
                type="number"
                step="0.5"
                value={upiFee}
                onChange={(e) => setUpiFee(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-card">{t(language, "cardFeeLabel")}</Label>
              <Input
                id="adm-card"
                type="number"
                step="0.5"
                value={cardFee}
                onChange={(e) => setCardFee(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2 xl:col-span-1 space-y-1.5">
              <Label htmlFor="adm-del">{t(language, "deliveryModelLabel")}</Label>
              <select
                id="adm-del"
                value={deliveryModel}
                onChange={(e) =>
                  setDeliveryModel(e.target.value as AdminSettings["deliveryModel"])
                }
                className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-sm"
              >
                <option value="shop_delivers">{t(language, "shopDeliversOpt")}</option>
                <option value="platform_assisted">{t(language, "platformAssistedOpt")}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adm-perk">{t(language, "priorityThresholdLabel")}</Label>
              <Input
                id="adm-perk"
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
              />
            </div>

            <div className="sm:col-span-3 xl:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button type="submit">{t(language, "saveApplyDashboard")}</Button>
              <LogoutButton role="admin" variant="outline" />
            </div>
          </CardContent>
        </Card>
      </form>

      {/* What-If Panel */}
      <Card className="parchi-card-shadow overflow-hidden xl:col-span-7">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-lg">
                {t(language, "whatIfTitle")}
              </CardTitle>
              <CardDescription>
                {paidOrders.length} {t(language, "ordersNav")} | {t(language, "gmvLabel")} {formatINR(totalGmv, language)}
              </CardDescription>
            </div>
            <Badge className="rounded-full bg-warning-wash text-warning-ink">
              {t(language, "projectionDemoData")}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "commissionRateLabel")}</TableHead>
                <TableHead>{t(language, "grossCommissionCol")}</TableHead>
                <TableHead>{t(language, "paymentFeeLabel")}</TableHead>
                <TableHead>{t(language, "netRevenueLabel")}</TableHead>
                <TableHead>{t(language, "contributionOrderCol")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {whatIfRows.map((row) => (
                <TableRow
                  key={row.rate}
                  className={`h-11 ${row.isCurrent ? "bg-mint-wash/60 font-semibold" : ""}`}
                >
                  <TableCell>
                    {row.rate}%
                    {row.isCurrent && (
                      <Badge className="ml-2 rounded-full bg-brand-green text-white text-[10px]">
                        {t(language, "activeBadge")}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{formatINR(row.grossComm, language)}</TableCell>
                  <TableCell className="text-danger">-{formatINR(row.paymentFeesTotal, language)}</TableCell>
                  <TableCell className="text-brand-green font-bold">
                    {formatINR(row.net, language)}
                  </TableCell>
                  <TableCell>{formatINR(row.perOrder, language)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
