"use client";

import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function PrivacyPolicyDraftPage() {
  const language = useParchiStore((s) => s.language);
  return (
    <AccountShell>
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="font-display text-2xl text-ink">
              {t(language, "privacyPolicyLink")}
            </CardTitle>
            <Badge variant="sticker">{t(language, "legalDraftBadge")}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-ink-muted">
          <p>{t(language, "privacyPlainSummary")}</p>
          <p>{t(language, "legalPlaceholderBody")}</p>
        </CardContent>
      </Card>
    </AccountShell>
  );
}
