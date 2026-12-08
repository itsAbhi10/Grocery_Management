"use client";

import { useState } from "react";
import { CheckCircle2, Scale } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDateShort, formatINR } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function AdminClaimsPage() {
  const claims = useParchiStore((s) => s.claims);
  const shops = useParchiStore((s) => s.shops);
  const customers = useParchiStore((s) => s.customers);
  const resolveClaimByAdmin = useParchiStore((s) => s.resolveClaimByAdmin);
  const language = useParchiStore((s) => s.language);

  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-green">
          {t(language, "claimsDisputesTitle")}
        </h1>
        <p className="text-xs text-ink-muted">{t(language, "claimsDisputesSubtitle")}</p>
      </div>

      <div className="space-y-3">
        {claims.map((clm) => {
          const shop = shops.find((s) => s.id === clm.shopId);
          const cust = customers.find((c) => c.id === clm.customerId);
          const isOpen = clm.status === "open" || clm.status === "disputed";
          const shopName = shop ? (language === "hi" && shop.nameHi ? shop.nameHi : shop.name) : "";

          return (
            <Card key={clm.id} className="parchi-card-shadow">
              <CardContent className="space-y-3 py-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-ink-muted">
                      {cust?.name} / {shopName} · {formatDateShort(clm.createdAt, language)}
                    </p>
                    <p className="font-display text-lg font-bold text-ink">
                      {clm.affectedItemName} ({formatINR(clm.requestedAmount, language)})
                    </p>
                  </div>
                  <Badge
                    className={
                      clm.status === "credited" || clm.status === "partial_credit"
                        ? "rounded-full bg-mint-wash text-brand-green-dark"
                        : clm.status === "disputed"
                        ? "rounded-full bg-danger-wash text-danger"
                        : "rounded-full bg-warning-wash text-warning-ink"
                    }
                  >
                    {statusLabel(clm.status, language)}
                  </Badge>
                </div>

                <p className="text-sm text-ink-muted">{clm.description}</p>

                {isOpen ? (
                  <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                    <Input
                      value={notes[clm.id] ?? ""}
                      onChange={(e) =>
                        setNotes((p) => ({ ...p, [clm.id]: e.target.value }))
                      }
                      placeholder={t(language, "adminRulingNotePlaceholder")}
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      onClick={() => {
                        resolveClaimByAdmin(
                          clm.id,
                          "credited",
                          clm.requestedAmount,
                          notes[clm.id] || t(language, "creditFullBtn")
                        );
                        toast.success(
                          `${t(language, "creditFullBtn")}: ${formatINR(clm.requestedAmount, language)}`
                        );
                      }}
                    >
                      {t(language, "creditFullBtn")} ({formatINR(clm.requestedAmount, language)})
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const half = Math.round(clm.requestedAmount / 2);
                        resolveClaimByAdmin(
                          clm.id,
                          "partial_credit",
                          half,
                          notes[clm.id] || t(language, "partial50Btn")
                        );
                        toast.info(`${t(language, "partial50Btn")}: ${formatINR(half, language)}`);
                      }}
                    >
                      {t(language, "partial50Btn")}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        resolveClaimByAdmin(
                          clm.id,
                          "resolved_shop",
                          0,
                          notes[clm.id] || t(language, "sideWithShopBtn")
                        );
                        toast.info(t(language, "sideWithShopBtn"));
                      }}
                    >
                      <Scale className="size-3.5" /> {t(language, "sideWithShopBtn")}
                    </Button>
                  </div>
                ) : (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-green">
                    <CheckCircle2 className="size-3.5" />
                    {clm.resolutionNote ?? t(language, "resolvedLabel")} ({formatINR(clm.creditedAmount, language)})
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
