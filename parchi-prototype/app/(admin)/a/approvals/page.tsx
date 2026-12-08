"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck, FileText, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { formatDateShort } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function AdminApprovalsPage() {
  const language = useParchiStore((s) => s.language);
  const approvals = useParchiStore((s) => s.approvals);
  const shops = useParchiStore((s) => s.shops);
  const decideShopApproval = useParchiStore((s) => s.decideShopApproval);

  const [remarks, setRemarks] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, Record<string, boolean>>>({});

  const queue = approvals.slice().sort((a, b) => {
    const rank = { pending: 0, needs_more_info: 1, rejected: 2, approved: 3 };
    return rank[a.decision] - rank[b.decision];
  });

  function isChecked(apprId: string, key: string, defaultVal: boolean) {
    return checks[apprId]?.[key] ?? defaultVal;
  }

  function toggleCheck(apprId: string, key: string, currentVal: boolean) {
    setChecks((prev) => ({
      ...prev,
      [apprId]: { ...(prev[apprId] ?? {}), [key]: !currentVal },
    }));
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-green">
          {t(language, "approvalsQueueTitle")}
        </h1>
        <p className="text-xs text-ink-muted">
          {t(language, "approvalsQueueSubtitle")}
        </p>
      </div>

      <div className="space-y-4">
        {queue.map((appr) => {
          const shop = shops.find((s) => s.id === appr.shopId);
          if (!shop) return null;

          const cLic = isChecked(appr.id, "licence", appr.checklist.licenceValid);
          const cAct = isChecked(appr.id, "shopAct", appr.checklist.shopActValid);
          const cFssai = isChecked(appr.id, "fssai", appr.checklist.fssaiValid);
          const cId = isChecked(appr.id, "idProof", appr.checklist.idProofValid);

          return (
            <Card key={appr.id} className="parchi-card-shadow">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="font-display text-xl text-ink">
                      {shop.name}
                    </CardTitle>
                    <p className="text-xs text-ink-muted">
                      Owner: {shop.ownerName} · {shop.phone} · Submitted{" "}
                      {formatDateShort(appr.submittedAt)}
                    </p>
                  </div>
                  <Badge
                    className={
                      appr.decision === "approved"
                        ? "rounded-full bg-mint-wash text-brand-green-dark"
                        : appr.decision === "rejected"
                        ? "rounded-full bg-danger-wash text-danger"
                        : "rounded-full bg-warning-wash text-warning-ink"
                    }
                  >
                    {appr.decision.replaceAll("_", " ")}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Side-by-side: Details + Documents */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-border bg-canvas-cream/50 p-3.5 text-xs space-y-1.5">
                    <p className="font-semibold text-ink">Store details</p>
                    <p>Address: {shop.address}, {shop.area}</p>
                    <p>Hours: {shop.openingHours}</p>
                    <p>Min order: ₹{shop.minOrder} · Delivery fee: ₹{shop.deliveryFee}</p>
                  </div>

                  <div className="rounded-xl border border-border bg-surface-white p-3.5 text-xs space-y-2">
                    <p className="font-semibold text-ink">Submitted documents (mock)</p>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {appr.docs.map((doc) => (
                        <div
                          key={doc.type}
                          className="flex items-center gap-1.5 rounded-lg bg-canvas-cream px-2.5 py-1.5"
                        >
                          <FileText className="size-3.5 text-brand-green shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium truncate">{doc.label}</p>
                            <p className="text-[10px] text-ink-muted truncate">{doc.fileName}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verification Checklist */}
                <div className="flex flex-wrap gap-4 rounded-xl bg-mint-wash/50 px-3.5 py-2.5 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={cLic} onCheckedChange={() => toggleCheck(appr.id, "licence", cLic)} />
                    <span>Licence valid</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={cAct} onCheckedChange={() => toggleCheck(appr.id, "shopAct", cAct)} />
                    <span>Shop Act valid</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={cFssai} onCheckedChange={() => toggleCheck(appr.id, "fssai", cFssai)} />
                    <span>FSSAI valid</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={cId} onCheckedChange={() => toggleCheck(appr.id, "idProof", cId)} />
                    <span>ID proof valid</span>
                  </label>
                </div>

                {appr.adminRemarks && (
                  <p className="rounded-xl bg-warning-wash px-3 py-2 text-xs text-warning-ink">
                    <strong>Current remarks:</strong> {appr.adminRemarks}
                  </p>
                )}

                {appr.decision !== "approved" && (
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Input
                      value={remarks[appr.id] ?? ""}
                      onChange={(e) =>
                        setRemarks((p) => ({ ...p, [appr.id]: e.target.value }))
                      }
                      placeholder="Remarks / reason (for More Info or Reject)..."
                      className="flex-1"
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          decideShopApproval(
                            appr.id,
                            "approved",
                            remarks[appr.id] || "All documents verified."
                          );
                          toast.success(`${shop.name} — ${statusLabel("approved", language)}`);
                        }}
                      >
                        <CheckCircle2 className="size-4" /> {t(language, "approveBtn")}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          decideShopApproval(
                            appr.id,
                            "needs_more_info",
                            remarks[appr.id] || "Please re-upload clearer Shop Act copy."
                          );
                          toast.info(`${shop.name} — ${statusLabel("needs_more_info", language)}`);
                        }}
                      >
                        <ClipboardCheck className="size-4" /> {t(language, "moreInfoBtn")}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          decideShopApproval(
                            appr.id,
                            "rejected",
                            remarks[appr.id] || "Documents did not pass verification."
                          );
                          toast.error(`${shop.name} — ${statusLabel("rejected", language)}`);
                        }}
                      >
                        <XCircle className="size-4" /> {t(language, "rejectBtn")}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
