"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, Phone, Upload } from "lucide-react";
import { toast } from "sonner";
import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { TicketCategory } from "@/lib/types";

export default function CustomerAccountSupportPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const orders = useParchiStore((s) => s.orders);
  const supportTickets = useParchiStore((s) => s.supportTickets);
  const createSupportTicket = useParchiStore((s) => s.createSupportTicket);

  const [category, setCategory] = useState<TicketCategory>("order_issue");
  const [orderId, setOrderId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [hasPhotoMock, setHasPhotoMock] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdTicketNo, setCreatedTicketNo] = useState<string | null>(null);

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.customerId === activeCustomerId)
        .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
        .slice(0, 15),
    [orders, activeCustomerId]
  );

  const myTickets = useMemo(
    () =>
      supportTickets
        .filter((tk) => tk.customerId === activeCustomerId)
        .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [supportTickets, activeCustomerId]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (subject.trim().length < 4) {
      setError(t(language, "ticketSubjectErr"));
      return;
    }
    if (message.trim().length < 10) {
      setError(t(language, "ticketMessageErr"));
      return;
    }
    setError(null);
    const created = createSupportTicket({
      customerId: activeCustomerId,
      orderId: orderId || undefined,
      category,
      subject,
      message,
      hasPhotoMock,
    });
    setCreatedTicketNo(created.ticketNumber);
    setSubject("");
    setMessage("");
    setOrderId("");
    setHasPhotoMock(false);
    toast.success(`${t(language, "ticketSubmittedToast")} ${created.ticketNumber}`);
  }

  return (
    <AccountShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            {t(language, "menuCustomerSupport")}
          </h1>
          <p className="text-xs text-ink-muted">{t(language, "supportHoursNote")}</p>
        </div>

        {/* Contact Options (Demo) */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          <Link
            href="/whatsapp-sim"
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <MessageCircle className="size-4 text-primary shrink-0" />
            <div>
              <p>{t(language, "chatOnWhatsApp")}</p>
              <p className="text-[11px] text-ink-muted font-normal">{t(language, "demoBadge")}</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => toast.info("+91 98100 00001 (Demo)")}
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-left text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <Phone className="size-4 text-primary shrink-0" />
            <div>
              <p>{t(language, "callSupportLabel")}</p>
              <p className="text-[11px] text-ink-muted font-normal">+91 98100 00001 ({t(language, "demoBadge")})</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => toast.info("support@nitya.demo (Demo)")}
            className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-border bg-surface-white px-3.5 py-2.5 text-left text-xs font-semibold text-ink hover:bg-mint-wash"
          >
            <Mail className="size-4 text-primary shrink-0" />
            <div>
              <p>{t(language, "emailSupportLabel")}</p>
              <p className="text-[11px] text-ink-muted font-normal">support@nitya.demo ({t(language, "demoBadge")})</p>
            </div>
          </button>
        </div>

        {createdTicketNo && (
          <div
            role="status"
            className="rounded-[10px] border-2 border-primary bg-mint-wash p-4 text-xs text-ink space-y-1"
          >
            <p className="inline-flex items-center gap-1.5 font-bold text-sm">
              <CheckCircle2 className="size-4 text-primary" />
              {t(language, "ticketSubmittedToast")} {createdTicketNo}
            </p>
            <p>{t(language, "ticketExpectedReplyNote")}</p>
          </div>
        )}

        {/* Raise a Request Form */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{t(language, "raiseRequestTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              {error && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-danger/30 bg-danger-wash px-3 py-2 text-xs font-semibold text-danger"
                >
                  {error}
                </p>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="tkt-cat">{t(language, "categoryFieldLabel")}</Label>
                  <select
                    id="tkt-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TicketCategory)}
                    className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-sm"
                  >
                    <option value="order_issue">{t(language, "catOrderIssue")}</option>
                    <option value="payment">{t(language, "catPayment")}</option>
                    <option value="delivery">{t(language, "catDelivery")}</option>
                    <option value="shop">{t(language, "catShop")}</option>
                    <option value="account">{t(language, "catAccount")}</option>
                    <option value="other">{t(language, "catOther")}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="tkt-ord">{t(language, "relatedOrderOptional")}</Label>
                  <select
                    id="tkt-ord"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-sm"
                  >
                    <option value="">{t(language, "noneOpt")}</option>
                    {myOrders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.orderNumber} ({statusLabel(o.status, language)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="tkt-subj">{t(language, "subjectFieldLabel")}</Label>
                <Input
                  id="tkt-subj"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  maxLength={100}
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <Label htmlFor="tkt-msg">{t(language, "messageFieldLabel")}</Label>
                  <span className="text-[11px] text-ink-muted tabular-nums">
                    {message.length} / 500
                  </span>
                </div>
                <Textarea
                  id="tkt-msg"
                  rows={3}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="text-base sm:text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={hasPhotoMock ? "secondary" : "outline"}
                  onClick={() => setHasPhotoMock((v) => !v)}
                >
                  <Upload className="size-3.5" />{" "}
                  {hasPhotoMock ? t(language, "photoAttachedMock") : t(language, "attachPhotoOptional")}
                </Button>

                <Button type="submit">{t(language, "submitRequestBtn")}</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Your Requests */}
        <section className="space-y-2.5">
          <h2 className="font-display text-lg font-bold text-ink">
            {t(language, "yourRequestsTitle")} ({myTickets.length})
          </h2>

          {myTickets.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-sm text-ink-muted">
                {t(language, "emptyRequestsState")}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2.5">
              {myTickets.map((tk) => (
                <Link
                  key={tk.id}
                  href={`/c/account/support/${tk.id}`}
                  className="block rounded-[10px] border border-border bg-surface-white p-4 hover:border-ink transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-primary tabular-nums">
                          {tk.ticketNumber}
                        </span>
                        {tk.unreadByCustomer && (
                          <Badge variant="sticker">{t(language, "unreadReplyBadge")}</Badge>
                        )}
                      </div>
                      <p className="font-display text-base font-bold text-ink">{tk.subject}</p>
                      <p className="text-xs text-ink-muted">
                        {formatDateTime(tk.updatedAt, language)}
                      </p>
                    </div>
                    <Badge
                      variant={
                        tk.status === "resolved"
                          ? "secondary"
                          : tk.status === "in_progress"
                          ? "sticker"
                          : "default"
                      }
                    >
                      {statusLabel(tk.status, language)}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </AccountShell>
  );
}
