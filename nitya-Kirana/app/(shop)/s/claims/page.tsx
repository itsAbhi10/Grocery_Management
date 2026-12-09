"use client";

import { useState } from "react";
import { AlertCircle, Camera, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { formatDateShort, formatINR } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopClaimsPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const claims = useParchiStore((s) => s.claims);
  const customers = useParchiStore((s) => s.customers);
  const resolveClaimByShop = useParchiStore((s) => s.resolveClaimByShop);

  const [notes, setNotes] = useState<Record<string, string>>({});
  const shopClaims = claims.filter((c) => c.shopId === activeShopId);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "claimsInboxTitle")}
        subtitle={t(language, "claimsInboxSubtitle")}
      />
      <ShopApprovalGate>
        {shopClaims.length === 0 ? (
          <Card className="parchi-card-shadow">
            <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
              <AlertCircle className="size-8 text-ink-muted" />
              <p className="font-semibold text-ink">No claims for this shop</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {shopClaims.map((clm) => {
              const cust = customers.find((c) => c.id === clm.customerId);
              return (
                <Card key={clm.id} className="parchi-card-shadow">
                  <CardContent className="space-y-3 py-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-ink-muted">
                          {cust?.name ?? "Customer"} | {formatDateShort(clm.createdAt)}
                        </p>
                        <p className="font-display text-lg font-bold text-ink">
                          {clm.affectedItemName} — {formatINR(clm.requestedAmount)}
                        </p>
                      </div>
                      <Badge
                        className={
                          clm.status === "credited"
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
                    {clm.hasPhotoMock && (
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-green">
                        <Camera className="size-3.5" /> Customer attached item photo (mock)
                      </p>
                    )}

                    {clm.status === "open" ? (
                      <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                        <Input
                          value={notes[clm.id] ?? ""}
                          onChange={(e) =>
                            setNotes((p) => ({ ...p, [clm.id]: e.target.value }))
                          }
                          placeholder="Add resolution note..."
                          className="flex-1"
                        />
                        <Button
                          onClick={() => {
                            resolveClaimByShop(
                              clm.id,
                              "credit",
                              notes[clm.id] || "Credited by shopkeeper"
                            );
                            toast.success(`Credited ${formatINR(clm.requestedAmount, language)}`);
                          }}
                        >
                          {t(language, "approveCredit")} ({formatINR(clm.requestedAmount, language)})
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            resolveClaimByShop(
                              clm.id,
                              "dispute",
                              notes[clm.id] || "Escalated to Super Admin for review"
                            );
                            toast.info("Disputed — escalated to Super Admin");
                          }}
                        >
                          {t(language, "disputeBtn")}
                        </Button>
                      </div>
                    ) : (
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-green">
                        <CheckCircle2 className="size-3.5" />
                        {clm.resolutionNote ?? "Resolved"}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </ShopApprovalGate>
    </div>
  );
}
