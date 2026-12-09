"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  MessageCircle,
  Package,
  Search,
  ShieldAlert,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDateShort } from "@/lib/format";
import { t } from "@/lib/i18n";
import { MOCK_FAQS } from "@/lib/mock/faqs";
import { useParchiStore } from "@/lib/store";
import type { FaqTopic } from "@/lib/types";

const TOPICS: { key: "all" | FaqTopic; labelKey: "all" | "topicOrderStatus" | "topicMissingItem" | "topicPayment" | "topicDelivery" | "topicBillSwaps" | "topicMyShop" | "topicPrivacy" }[] = [
  { key: "all", labelKey: "all" },
  { key: "order_status", labelKey: "topicOrderStatus" },
  { key: "missing_item", labelKey: "topicMissingItem" },
  { key: "payment_problem", labelKey: "topicPayment" },
  { key: "delivery_slots", labelKey: "topicDelivery" },
  { key: "bill_swaps", labelKey: "topicBillSwaps" },
  { key: "my_shop", labelKey: "topicMyShop" },
  { key: "account_privacy", labelKey: "topicPrivacy" },
];

export default function CustomerAccountHelpPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const orders = useParchiStore((s) => s.orders);
  const shops = useParchiStore((s) => s.shops);
  const faqFeedback = useParchiStore((s) => s.faqFeedback);
  const recordFaqFeedback = useParchiStore((s) => s.recordFaqFeedback);

  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<"all" | FaqTopic>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-01");
  const [claimPickerOpen, setClaimPickerOpen] = useState(false);

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.customerId === activeCustomerId)
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [orders, activeCustomerId]
  );

  const latestActiveOrder = myOrders.find(
    (o) => !["delivered", "cancelled", "declined"].includes(o.status)
  );
  const deliveredOrders = myOrders.filter((o) => o.status === "delivered").slice(0, 5);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_FAQS.filter((f) => {
      if (topic !== "all" && f.topic !== topic) return false;
      if (!q) return true;
      return (
        f.questionEn.toLowerCase().includes(q) ||
        f.answerEn.toLowerCase().includes(q) ||
        f.questionHi.toLowerCase().includes(q) ||
        f.answerHi.toLowerCase().includes(q)
      );
    });
  }, [query, topic]);

  return (
    <AccountShell>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">
              {t(language, "menuNeedHelp")}
            </h1>
            <p className="text-xs text-ink-muted">{t(language, "menuNeedHelpDesc")}</p>
          </div>
          <Badge variant="secondary">{t(language, "demoBadge")}</Badge>
        </div>

        {/* Action Shortcuts */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          <Link
            href={latestActiveOrder ? `/c/orders/${latestActiveOrder.id}` : "/c/orders"}
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <Package className="size-4 text-primary shrink-0" />
            <span>{t(language, "topicOrderStatus")}</span>
          </Link>
          <button
            type="button"
            onClick={() => setClaimPickerOpen((v) => !v)}
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-left text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <ShieldAlert className="size-4 text-danger shrink-0" />
            <span>{t(language, "topicMissingItem")}</span>
          </button>
          <Link
            href="/whatsapp-sim"
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <MessageCircle className="size-4 text-primary shrink-0" />
            <span>{t(language, "chatOnWhatsApp")}</span>
          </Link>
        </div>

        {/* Delivered order picker for "Missing or wrong item" */}
        {claimPickerOpen && (
          <Card className="signboard-band">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{t(language, "pickDeliveredOrderClaim")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {deliveredOrders.length === 0 ? (
                <p className="text-xs text-ink-muted">{t(language, "noDeliveredOrdersClaim")}</p>
              ) : (
                deliveredOrders.map((ord) => {
                  const shop = shops.find((s) => s.id === ord.shopId);
                  return (
                    <Link
                      key={ord.id}
                      href={`/c/orders/${ord.id}`}
                      className="flex min-h-11 items-center justify-between rounded-[8px] border border-border bg-canvas-cream/50 px-3 py-2 text-xs hover:bg-mint-wash"
                    >
                      <span className="font-semibold text-ink">
                        {ord.orderNumber} |{" "}
                        {language === "hi" && shop?.nameHi ? shop.nameHi : shop?.name}
                      </span>
                      <span className="text-ink-muted">
                        {formatDateShort(ord.createdAt, language)}
                      </span>
                    </Link>
                  );
                })
              )}
            </CardContent>
          </Card>
        )}

        {/* Search & Topic Pills */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(language, "searchFaqPlaceholder")}
              aria-label={t(language, "searchFaqPlaceholder")}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((tp) => {
              const active = topic === tp.key;
              return (
                <button
                  key={tp.key}
                  type="button"
                  onClick={() => setTopic(tp.key)}
                  className={`min-h-10 rounded-[8px] px-3 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-white"
                      : "border border-border bg-surface-white text-ink hover:bg-mint-wash"
                  }`}
                >
                  {tp.labelKey === "all"
                    ? language === "hi"
                      ? "सभी"
                      : "All"
                    : t(language, tp.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="font-semibold text-ink">{t(language, "noAnswersFoundTitle")}</p>
              <Link href="/c/account/support">
                <Button>{t(language, "contactSupportBtn")}</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const feedback = faqFeedback[faq.id];
              return (
                <Card key={faq.id}>
                  <CardContent className="p-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-ink hover:bg-mint-wash/40"
                    >
                      <span>{language === "hi" ? faq.questionHi : faq.questionEn}</span>
                      <ChevronDown
                        className={`size-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-border px-4 py-3 space-y-3 text-sm text-ink-muted">
                        <p className="text-ink">
                          {language === "hi" ? faq.answerHi : faq.answerEn}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60 text-xs">
                          <span className="text-ink-muted">{t(language, "wasHelpfulQuestion")}</span>
                          <div className="flex items-center gap-2">
                            <Button
                              size="xs"
                              variant={feedback === "yes" ? "default" : "outline"}
                              onClick={() => recordFaqFeedback(faq.id, "yes")}
                            >
                              <ThumbsUp className="size-3" /> {t(language, "yesBtn")}
                            </Button>
                            <Button
                              size="xs"
                              variant={feedback === "no" ? "destructive" : "outline"}
                              onClick={() => recordFaqFeedback(faq.id, "no")}
                            >
                              <ThumbsDown className="size-3" /> {t(language, "noBtn")}
                            </Button>
                          </div>
                        </div>

                        {feedback === "no" && (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] bg-mint-wash/60 px-3 py-2 text-xs">
                            <span className="font-medium text-ink">
                              {t(language, "stillNeedHelpPrompt")}
                            </span>
                            <Link
                              href="/c/account/support"
                              className="font-semibold text-primary underline"
                            >
                              {t(language, "contactSupportBtn")}
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AccountShell>
  );
}
