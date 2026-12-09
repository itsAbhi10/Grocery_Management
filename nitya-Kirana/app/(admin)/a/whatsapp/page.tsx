"use client";

import Link from "next/link";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const TEMPLATES = [
  { name: "monthly_reminder_v1", text: "Namaste {{name}}, ready to repeat your monthly kirana list with {{shop}}?" },
  { name: "bill_ready_alert", text: "{{shop}} has sent your itemised bill of ₹{{total}}. Tap to review swaps & pay." },
  { name: "slot_confirmed", text: "Your order {{order}} is confirmed for {{slot}}." },
];

export default function AdminWhatsAppConsolePage() {
  const handoffs = useParchiStore((s) => s.whatsappHandoffs);
  const whatsappMessages = useParchiStore((s) => s.whatsappMessages);
  const resolveWhatsAppHandoff = useParchiStore((s) => s.resolveWhatsAppHandoff);
  const language = useParchiStore((s) => s.language);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-green">
            {t(language, "whatsappConsoleTitle")}
          </h1>
          <p className="text-xs text-ink-muted">{t(language, "whatsappConsoleSubtitle")}</p>
        </div>
        <Link
          href="/whatsapp-sim"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
        >
          <MessageSquare className="size-4" /> {t(language, "openWhatsappSim")}
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "activeConversationsLabel")}</p>
            <p className="font-display text-2xl font-bold text-ink">
              {42 + Math.floor(whatsappMessages.length / 2)}
            </p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "topIntentLabel")}</p>
            <p className="font-display text-2xl font-bold text-brand-green">
              {t(language, "waSendMyList")}
            </p>
          </CardContent>
        </Card>
        <Card className="parchi-card-shadow">
          <CardContent className="py-3.5">
            <p className="text-xs text-ink-muted">{t(language, "openHandoffsLabel")}</p>
            <p className="font-display text-2xl font-bold text-warning-ink">
              {handoffs.filter((h) => h.status === "open").length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Human Handoff Queue */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">{t(language, "handoffQueueTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {handoffs.map((h) => (
            <div
              key={h.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-canvas-cream/50 p-3"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink">
                  {h.customerName} ({h.phone})
                </p>
                <p className="text-xs text-ink-muted">
                  {h.topic} | {formatDateTime(h.createdAt, language)}
                </p>
              </div>
              {h.status === "open" ? (
                <Button
                  size="sm"
                  onClick={() => {
                    resolveWhatsAppHandoff(h.id);
                    toast.success(`${t(language, "resolvedLabel")}: ${h.customerName}`);
                  }}
                >
                  {t(language, "markResolvedBtn")}
                </Button>
              ) : (
                <Badge className="rounded-full bg-mint-wash text-brand-green-dark">
                  <CheckCircle2 className="mr-1 size-3" /> {t(language, "resolvedLabel")}
                </Badge>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Templates */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">{t(language, "approvedTemplatesTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {TEMPLATES.map((tpl) => (
            <div key={tpl.name} className="rounded-xl border border-border bg-surface-white p-3 text-xs">
              <p className="tabular-nums font-semibold text-brand-green">{tpl.name}</p>
              <p className="mt-1 text-ink-muted">{tpl.text}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
