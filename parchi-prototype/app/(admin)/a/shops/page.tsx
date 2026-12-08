"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Star } from "lucide-react";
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
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { ShopStatus } from "@/lib/types";

export default function AdminShopsDirectoryPage() {
  const shops = useParchiStore((s) => s.shops);
  const orders = useParchiStore((s) => s.orders);
  const toggleShopSuspension = useParchiStore((s) => s.toggleShopSuspension);
  const language = useParchiStore((s) => s.language);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ShopStatus>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shops.filter((s) => {
      const stOk = statusFilter === "all" || s.status === statusFilter;
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.ownerName.toLowerCase().includes(q);
      return stOk && qOk;
    });
  }, [shops, query, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-green">
            {t(language, "shopsDirectoryTitle")}
          </h1>
          <p className="text-xs text-ink-muted">{t(language, "shopsDirectorySubtitle")}</p>
        </div>
        <Link
          href="/a/shops/new"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white hover:bg-brand-green-dark"
        >
          <Plus className="size-4" /> {t(language, "addShopBtn")}
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:flex-1 sm:min-w-60 max-w-sm">
          <Search className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(language, "searchShops")}
            className="pl-10"
          />
        </div>

        <select
          aria-label={t(language, "statusLabel")}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | ShopStatus)}
          className="min-h-11 rounded-xl border border-input bg-surface-white px-3 text-xs font-medium"
        >
          <option value="all">{t(language, "allStatuses")}</option>
          <option value="approved">{statusLabel("approved", language)}</option>
          <option value="pending">{statusLabel("pending", language)}</option>
          <option value="needs_more_info">{statusLabel("needs_more_info", language)}</option>
          <option value="rejected">{statusLabel("rejected", language)}</option>
          <option value="suspended">{statusLabel("suspended", language)}</option>
        </select>
      </div>

      <Card className="parchi-card-shadow overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "shopLabel")}</TableHead>
                <TableHead>{t(language, "ownerNameLabel")}</TableHead>
                <TableHead>{t(language, "ordersNav")}</TableHead>
                <TableHead>{t(language, "ratingLabel")}</TableHead>
                <TableHead>{t(language, "statusLabel")}</TableHead>
                <TableHead className="text-right">{t(language, "actionLabel")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => {
                const count = orders.filter((o) => o.shopId === s.id).length;
                return (
                  <TableRow key={s.id} className="h-11">
                    <TableCell className="font-semibold">
                      {language === "hi" && s.nameHi ? s.nameHi : s.name}
                    </TableCell>
                    <TableCell className="text-xs text-ink-muted">{s.ownerName}</TableCell>
                    <TableCell>{count}</TableCell>
                    <TableCell>
                      {s.rating > 0 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold">
                          <Star className="size-3.5 fill-accent-turmeric text-accent-turmeric" />
                          {s.rating.toFixed(1)}
                        </span>
                      ) : (
                        <span className="text-xs text-ink-muted">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          s.status === "approved"
                            ? "rounded-full bg-mint-wash text-brand-green-dark"
                            : s.status === "rejected" || s.status === "suspended"
                            ? "rounded-full bg-danger-wash text-danger"
                            : "rounded-full bg-warning-wash text-warning-ink"
                        }
                      >
                        {statusLabel(s.status, language)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {(s.status === "approved" || s.status === "suspended") && (
                          <Button
                            size="xs"
                            variant={s.status === "suspended" ? "default" : "outline"}
                            onClick={() => {
                              toggleShopSuspension(s.id);
                              toast.info(
                                `${language === "hi" && s.nameHi ? s.nameHi : s.name} — ${t(
                                  language,
                                  s.status === "suspended" ? "setActiveBtn" : "setInactiveBtn"
                                )}`
                              );
                            }}
                          >
                            {t(
                              language,
                              s.status === "suspended" ? "setActiveBtn" : "setInactiveBtn"
                            )}
                          </Button>
                        )}
                        <Link
                          href={`/a/shops/${s.id}`}
                          className="inline-flex min-h-9 items-center rounded-full border border-brand-green px-3.5 text-xs font-semibold text-brand-green hover:bg-mint-wash"
                        >
                          {t(language, "inspectBtn")}
                        </Link>
                      </div>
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
