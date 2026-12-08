"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function AdminCustomersPage() {
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);
  const claims = useParchiStore((s) => s.claims);
  const toggleCustomerBlock = useParchiStore((s) => s.toggleCustomerBlock);
  const language = useParchiStore((s) => s.language);

  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q)
    );
  }, [customers, query]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-green">
          {t(language, "customersDirectoryTitle")}
        </h1>
        <p className="text-xs text-ink-muted">{t(language, "customersDirectorySubtitle")}</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(language, "searchCustomersPlaceholder")}
          className="pl-10"
        />
      </div>

      <Card className="parchi-card-shadow overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "customerLabel")}</TableHead>
                <TableHead>{t(language, "phoneLabel")}</TableHead>
                <TableHead>{t(language, "ordersNav")}</TableHead>
                <TableHead>{t(language, "claimsLabel")}</TableHead>
                <TableHead>{t(language, "perkLabel")}</TableHead>
                <TableHead className="text-right">{t(language, "actionLabel")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => {
                const ordCount = orders.filter((o) => o.customerId === c.id).length;
                const clmCount = claims.filter((cl) => cl.customerId === c.id).length;
                return (
                  <TableRow key={c.id} className="h-11">
                    <TableCell className="font-semibold">
                      {c.name}
                      {c.isBlocked && (
                        <Badge className="ml-2 rounded-full bg-danger-wash text-danger text-[10px]">
                          {t(language, "blockedBadge")}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-ink-muted">{c.phone}</TableCell>
                    <TableCell>{ordCount}</TableCell>
                    <TableCell>{clmCount}</TableCell>
                    <TableCell>
                      {c.hasPrioritySlotPerk ? (
                        <Badge className="rounded-full bg-accent-turmeric text-ink font-bold text-[10px]">
                          <Sparkles className="mr-1 size-3" /> {t(language, "priorityBadge")}
                        </Badge>
                      ) : (
                        <span className="text-xs text-ink-muted">
                          {c.consecutiveMonthlyOrders}/3
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="xs"
                        variant={c.isBlocked ? "outline" : "destructive"}
                        onClick={() => {
                          toggleCustomerBlock(c.id);
                          toast.info(
                            `${c.name} — ${t(language, c.isBlocked ? "unblockBtn" : "blockBtn")}`
                          );
                        }}
                      >
                        {t(language, c.isBlocked ? "unblockBtn" : "blockBtn")}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
