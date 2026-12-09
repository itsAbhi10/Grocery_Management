"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function AdminAuditLogPage() {
  const auditLog = useParchiStore((s) => s.auditLog);
  const language = useParchiStore((s) => s.language);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-green">
          {t(language, "auditLogTitle")}
        </h1>
        <p className="text-xs text-ink-muted">{t(language, "auditLogSubtitle")}</p>
      </div>

      <Card className="parchi-card-shadow overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="h-10">
                <TableHead>{t(language, "whenCol")}</TableHead>
                <TableHead>{t(language, "actorCol")}</TableHead>
                <TableHead>{t(language, "actionLabel")}</TableHead>
                <TableHead>{t(language, "targetCol")}</TableHead>
                <TableHead>{t(language, "detailLabel")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLog.map((entry) => (
                <TableRow key={entry.id} className="h-10">
                  <TableCell className="text-xs text-ink-muted whitespace-nowrap">
                    {formatDateTime(entry.timestamp, language)}
                  </TableCell>
                  <TableCell className="text-xs font-medium">{entry.actor}</TableCell>
                  <TableCell className="tabular-nums text-xs text-brand-green">
                    {entry.action}
                  </TableCell>
                  <TableCell className="text-xs font-semibold">{entry.target}</TableCell>
                  <TableCell className="text-xs text-ink-muted">{entry.detail}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
