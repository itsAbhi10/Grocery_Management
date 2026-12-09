"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import { formatDateShort } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { TicketCategory, TicketStatus } from "@/lib/types";

export default function AdminSupportInboxPage() {
  const language = useParchiStore((s) => s.language);
  const supportTickets = useParchiStore((s) => s.supportTickets);
  const customers = useParchiStore((s) => s.customers);

  const [statusFilter, setStatusFilter] = useState<"all" | TicketStatus>("all");
  const [catFilter, setCatFilter] = useState<"all" | TicketCategory>("all");

  const filtered = useMemo(
    () =>
      supportTickets
        .filter((tk) => (statusFilter === "all" ? true : tk.status === statusFilter))
        .filter((tk) => (catFilter === "all" ? true : tk.category === catFilter))
        .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [supportTickets, statusFilter, catFilter]
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {t(language, "adminSupportInboxTitle")}
        </h1>
        <p className="text-xs text-ink-muted">{t(language, "adminSupportInboxSubtitle")}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          aria-label={t(language, "statusLabel")}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | TicketStatus)}
          className="min-h-10 rounded-[8px] border border-input bg-surface-white px-3 text-xs font-medium"
        >
          <option value="all">{t(language, "allStatuses")}</option>
          <option value="open">{statusLabel("open", language)}</option>
          <option value="in_progress">{statusLabel("in_progress", language)}</option>
          <option value="resolved">{statusLabel("resolved", language)}</option>
        </select>

        <select
          aria-label={t(language, "categoryFieldLabel")}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as "all" | TicketCategory)}
          className="min-h-10 rounded-[8px] border border-input bg-surface-white px-3 text-xs font-medium"
        >
          <option value="all">{language === "hi" ? "सभी श्रेणियाँ" : "All categories"}</option>
          <option value="order_issue">{t(language, "catOrderIssue")}</option>
          <option value="payment">{t(language, "catPayment")}</option>
          <option value="delivery">{t(language, "catDelivery")}</option>
          <option value="shop">{t(language, "catShop")}</option>
          <option value="account">{t(language, "catAccount")}</option>
          <option value="other">{t(language, "catOther")}</option>
        </select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "ticketCol")}</TableHead>
                <TableHead>{t(language, "customerLabel")}</TableHead>
                <TableHead>{t(language, "subjectFieldLabel")}</TableHead>
                <TableHead>{t(language, "categoryFieldLabel")}</TableHead>
                <TableHead>{t(language, "statusLabel")}</TableHead>
                <TableHead>{t(language, "dateLabel")}</TableHead>
                <TableHead className="text-right">{t(language, "actionLabel")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tk) => {
                const cust = customers.find((c) => c.id === tk.customerId);
                return (
                  <TableRow key={tk.id} className="h-11">
                    <TableCell className="font-semibold tabular-nums">
                      {tk.ticketNumber}
                      {tk.unreadByAdmin && (
                        <Badge variant="sticker" className="ml-2">
                          {t(language, "unreadBadge")}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs">{cust?.name ?? tk.customerId}</TableCell>
                    <TableCell className="text-xs font-medium max-w-xs truncate">
                      {tk.subject}
                    </TableCell>
                    <TableCell className="text-xs text-ink-muted">
                      {tk.category.replaceAll("_", " ")}
                    </TableCell>
                    <TableCell>
                      <Badge variant={tk.status === "resolved" ? "secondary" : "default"}>
                        {statusLabel(tk.status, language)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-ink-muted">
                      {formatDateShort(tk.updatedAt, language)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link
                        href={`/a/support/${tk.id}`}
                        className="inline-flex min-h-9 items-center rounded-[8px] border border-primary px-3 text-xs font-semibold text-primary hover:bg-mint-wash"
                      >
                        {t(language, "inspectBtn")}
                      </Link>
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
