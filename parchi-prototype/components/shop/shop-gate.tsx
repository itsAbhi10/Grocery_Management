"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock, Lock, Store, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { formatDateTime } from "@/lib/format";

export function ShopHeaderBar({ title, subtitle }: { title: string; subtitle?: string }) {
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const activeShop = shops.find((s) => s.id === activeShopId) ?? shops[0];

  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold text-[#31310F]">{title}</h1>
        {subtitle && <p className="text-xs text-[#5C5B44]">{subtitle}</p>}
      </div>
      {activeShop && (
        <div className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-[#C7B3A2] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#31310F]">
          <Store className="size-3.5 text-[#609E31] shrink-0" />
          <span className="truncate max-w-[14rem]">
            {language === "hi" ? (activeShop.nameHi ?? activeShop.name) : activeShop.name}
          </span>
          <Badge
            className={
              activeShop.status === "approved"
                ? "rounded-full bg-[#DFD3B1] text-[#31310F] text-[10px]"
                : activeShop.status === "suspended" || activeShop.status === "rejected"
                ? "rounded-full bg-danger-wash text-danger text-[10px]"
                : "rounded-full bg-warning-wash text-warning-ink text-[10px]"
            }
          >
            {statusLabel(activeShop.status, language)}
          </Badge>
        </div>
      )}
    </div>
  );
}

export function ShopApprovalGate({ children }: { children: React.ReactNode }) {
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const approvals = useParchiStore((s) => s.approvals);

  const shop = shops.find((s) => s.id === activeShopId) ?? shops[0];
  if (!shop) return null;

  // Approved and suspended (inactive) shops can access existing orders/dashboard;
  // ShopLayout displays the inactive banner when status === "suspended".
  if (shop.status === "approved" || shop.status === "suspended") {
    return <>{children}</>;
  }

  const approval = approvals.find((a) => a.shopId === shop.id);
  const shopDisplayName = language === "hi" ? (shop.nameHi ?? shop.name) : shop.name;

  return (
    <Card className="parchi-card-shadow max-w-2xl">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <Badge
            className={
              shop.status === "rejected"
                ? "rounded-full bg-danger-wash text-danger"
                : "rounded-full bg-warning-wash text-warning-ink"
            }
          >
            <Lock className="mr-1 size-3.5" />
            {shop.status.replaceAll("_", " ")}
          </Badge>
          {approval && (
            <span className="text-xs text-ink-muted">
              Submitted {formatDateTime(approval.submittedAt)}
            </span>
          )}
        </div>
        <CardTitle className="font-display text-2xl text-brand-green pt-1">
          {shopDisplayName} — {t(language, "shopLockedUntilApproved")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-ink-muted">
          {t(language, "shopVerificationPendingDesc")}
        </p>

        {/* Status Timeline */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-canvas-cream p-3.5 text-xs">
          <div className="flex items-center gap-2 font-semibold text-brand-green">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>1. Submitted</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-warning-ink">
            <Clock className="size-4 shrink-0" />
            <span>2. Under review</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-ink-muted">
            {shop.status === "rejected" ? (
              <>
                <XCircle className="size-4 text-danger shrink-0" />
                <span className="text-danger">3. Rejected</span>
              </>
            ) : shop.status === "needs_more_info" ? (
              <>
                <AlertTriangle className="size-4 text-warning-ink shrink-0" />
                <span className="text-warning-ink">3. More info needed</span>
              </>
            ) : (
              <span>3. Approval</span>
            )}
          </div>
        </div>

        {approval?.adminRemarks && (
          <div className="rounded-xl border border-warning-ink/30 bg-warning-wash p-3.5 text-xs text-warning-ink">
            <strong>Admin remarks:</strong> {approval.adminRemarks}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <Link
            href="/a/approvals"
            className="inline-flex min-h-11 items-center rounded-full border border-brand-green px-5 text-xs font-semibold text-brand-green hover:bg-mint-wash"
          >
            {t(language, "reviewAsAdminBtn")}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
