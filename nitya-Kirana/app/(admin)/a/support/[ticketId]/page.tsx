"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { TicketStatus } from "@/lib/types";

const QUICK_REPLIES = [
  "We have checked with your shopkeeper and updated your bill.",
  "Your credit has been approved and added to your order summary.",
  "Delivery slot has been confirmed with the store.",
];

export default function AdminSupportTicketDetailPage({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = use(params);
  const language = useParchiStore((s) => s.language);
  const supportTickets = useParchiStore((s) => s.supportTickets);
  const customers = useParchiStore((s) => s.customers);
  const replyToSupportTicket = useParchiStore((s) => s.replyToSupportTicket);
  const updateSupportTicketStatus = useParchiStore((s) => s.updateSupportTicketStatus);
  const markTicketRead = useParchiStore((s) => s.markTicketRead);

  const ticket = supportTickets.find((tk) => tk.id === ticketId);
  const customer = customers.find((c) => c.id === ticket?.customerId);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    if (ticket?.unreadByAdmin) {
      markTicketRead(ticket.id, "admin");
    }
  }, [ticket?.id, ticket?.unreadByAdmin, markTicketRead]);

  if (!ticket) {
    return (
      <Card>
        <CardContent className="py-10 text-center space-y-3">
          <p className="font-semibold text-ink">{t(language, "ticketNotFound")}</p>
          <Link href="/a/support">
            <Button variant="outline">{t(language, "back")}</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!ticket || !replyText.trim()) return;
    replyToSupportTicket(ticket.id, "admin", replyText);
    setReplyText("");
    toast.success(t(language, "replySentToast"));
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <Link
        href="/a/support"
        className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" /> {t(language, "backToSupportInbox")}
      </Link>

      <Card className="signboard-band">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-primary tabular-nums">
                {ticket.ticketNumber} | {customer?.name ?? ticket.customerId} ({customer?.phone})
              </p>
              <CardTitle className="font-display text-xl text-ink">{ticket.subject}</CardTitle>
            </div>
            <Badge variant={ticket.status === "resolved" ? "secondary" : "default"}>
              {statusLabel(ticket.status, language)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <label htmlFor="adm-tkt-status" className="font-semibold text-ink-muted">
              {t(language, "statusLabel")}:
            </label>
            <select
              id="adm-tkt-status"
              value={ticket.status}
              onChange={(e) => {
                updateSupportTicketStatus(
                  ticket.id,
                  e.target.value as TicketStatus,
                  "Super Admin"
                );
                toast.success(t(language, "ticketStatusUpdatedToast"));
              }}
              className="min-h-9 rounded-[8px] border border-input bg-surface-white px-2.5 text-xs font-medium"
            >
              <option value="open">{statusLabel("open", language)}</option>
              <option value="in_progress">{statusLabel("in_progress", language)}</option>
              <option value="resolved">{statusLabel("resolved", language)}</option>
            </select>
          </div>

          {ticket.orderId && (
            <Link
              href="/a/orders"
              className="font-semibold text-primary underline"
            >
              {t(language, "viewRelatedOrderLink")} ({ticket.orderId})
            </Link>
          )}
        </CardContent>
      </Card>

      {/* Conversation */}
      <div className="space-y-2.5">
        {ticket.messages.map((msg) => {
          const isAdmin = msg.sender === "admin";
          return (
            <div
              key={msg.id}
              className={`rounded-[10px] border p-3.5 text-sm ${
                isAdmin
                  ? "border-primary/40 bg-mint-wash/50 ml-4 sm:ml-10"
                  : "border-border bg-surface-white mr-4 sm:mr-10"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-1">
                <span className="font-bold text-ink">
                  {isAdmin ? t(language, "supportTeamLabel") : customer?.name ?? "Customer"}
                </span>
                <span>{formatDateTime(msg.timestamp, language)}</span>
              </div>
              <p className="text-ink whitespace-pre-line">{msg.text}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Replies + Reply Form */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => setReplyText(qr)}
              className="min-h-8 rounded-[6px] border border-border bg-surface-white px-2.5 py-1 text-xs text-ink hover:bg-mint-wash text-left"
            >
              {qr}
            </button>
          ))}
        </div>

        <form onSubmit={handleSendReply} className="space-y-2">
          <Textarea
            rows={2}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={t(language, "writeReplyPlaceholder")}
            className="text-base sm:text-sm"
          />
          <Button type="submit" disabled={!replyText.trim()}>
            <Send className="size-4" /> {t(language, "sendReplyBtn")}
          </Button>
        </form>
      </div>
    </div>
  );
}
