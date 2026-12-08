"use client";

import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopCustomersPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);

  const rows = useMemo(() => {
    return customers
      .map((c) => {
        const custOrders = orders.filter(
          (o) => o.shopId === activeShopId && o.customerId === c.id
        );
        const spend = custOrders.reduce((s, o) => s + o.totalAmount, 0);
        return {
          customer: c,
          orderCount: custOrders.length,
          spend,
          isRegular: c.consecutiveMonthlyOrders >= 2,
        };
      })
      .filter((r) => r.orderCount > 0)
      .sort((a, b) => b.orderCount - a.orderCount);
  }, [customers, orders, activeShopId]);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "shopCustomersTitle")}
        subtitle={t(language, "shopCustomersSubtitle")}
      />
      <ShopApprovalGate>
        {/* Mobile Stacked Cards (< 768px) */}
        <div className="space-y-2.5 md:hidden">
          {rows.map((r) => (
            <Card key={r.customer.id} className="border-[#C7B3A2] bg-[#FFFFFF]">
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#31310F] truncate">
                    {r.customer.name}
                  </p>
                  <p className="text-xs text-[#5C5B44] truncate">
                    {r.customer.addresses[0]?.society ?? r.customer.addresses[0]?.area}
                  </p>
                  <p className="text-xs font-semibold text-[#31310F] mt-1">
                    {r.orderCount} {t(language, "kpiOrders")} · {formatINR(r.spend, language)}
                  </p>
                </div>
                <Badge
                  className={
                    r.isRegular
                      ? "rounded-full bg-[#BFAE56] text-[#31310F] font-bold text-[10px]"
                      : "rounded-full bg-[#DFD3B1] text-[#31310F] text-[10px]"
                  }
                >
                  {r.isRegular ? t(language, "regularBadge") : t(language, "occasionalBadge")}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop Table (>= 768px) */}
        <Card className="hidden md:block parchi-card-shadow overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow className="h-10">
                  <TableHead>{t(language, "navCustomers")}</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>{t(language, "kpiOrders")}</TableHead>
                  <TableHead>Total spend</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r) => (
                  <TableRow key={r.customer.id} className="h-11">
                    <TableCell className="font-semibold">{r.customer.name}</TableCell>
                    <TableCell className="text-xs text-ink-muted">
                      {r.customer.addresses[0]?.society ?? r.customer.addresses[0]?.area}
                    </TableCell>
                    <TableCell>{r.orderCount}</TableCell>
                    <TableCell>{formatINR(r.spend, language)}</TableCell>
                    <TableCell>
                      {r.isRegular ? (
                        <Badge className="rounded-full bg-[#BFAE56] text-[#31310F] font-bold text-[10px]">
                          <Sparkles className="mr-1 size-3" /> {t(language, "regularBadge")}
                        </Badge>
                      ) : (
                        <Badge className="rounded-full bg-[#DFD3B1] text-[#31310F] text-[10px]">
                          {t(language, "occasionalBadge")}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </ShopApprovalGate>
    </div>
  );
}
