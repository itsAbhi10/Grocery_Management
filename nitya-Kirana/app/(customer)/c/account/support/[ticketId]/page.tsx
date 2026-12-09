"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw, Send } from "lucide-react";
import { toast } from "sonner";
import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerSupportTicketDetailPage({
  params,
}: {
  params: Promise<{ ticketId: string }>;
}) {
  const { ticketId } = use(params);
  const language = useParchiStore((s) => s.language);
  const supportTickets = useParchiStore((s) => s.supportTickets);
  const replyToSupportTicket = useParchiStore((s) => s.replyToSupportTicket);
  const updateSupportTicketStatus = useParchiStore((s) => s.updateSupportTicketStatus);
  const markTicketRead = useParchiStore((s) => s.markTicketRead);

  const ticket = supportTickets.find((tk) => tk.id === ticketId);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    if (ticket?.unreadByCustomer) {
      markTicketRead(ticket.id, "customer");
    }
  }, [ticket?.id, ticket?.unreadByCustomer, markTicketRead]);

  if (!ticket) {
    return (
      <AccountShell>
        <Card>
          <CardContent className="py-10 text-center space-y-3">
            <p className="font-semibold text-ink">{t(language, "ticketNotFound")}</p>
            <Link href="/c/account/support">
              <Button variant="outline">{t(language, "back")}</Button>
            </Link>
          </CardContent>
        </Card>
      </AccountShell>
    );
  }

  const canReopen =
    ticket.status === "resolved" &&
    (!ticket.resolvedAt ||
      new Date("2026-12-08T00:00:00Z").getTime() - new Date(ticket.resolvedAt).getTime() <=
        7 * 86400000);

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!ticket || !replyText.trim()) return;
    replyToSupportTicket(ticket.id, "customer", replyText);
    setReplyText("");
    toast.success(t(language, "replySentToast"));
  }

  return (
    <AccountShell>
      <div className="space-y-4">
        <Card className="signboard-band">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-primary tabular-nums">
                  {ticket.ticketNumber}
                </p>
                <CardTitle className="font-display text-xl text-ink">{ticket.subject}</CardTitle>
              </div>
              <Badge variant={ticket.status === "resolved" ? "secondary" : "default"}>
                {statusLabel(ticket.status, language)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>{formatDateTime(ticket.createdAt, language)}</span>
            {ticket.status !== "resolved" ? (
              <Button
                size="xs"
                variant="outline"
                onClick={() => {
                  updateSupportTicketStatus(ticket.id, "resolved");
                  toast.success(t(language, "ticketMarkedResolvedToast"));
                }}
              >
                <CheckCircle2 className="size-3.5" /> {t(language, "markResolvedBtn")}
              </Button>
            ) : (
              canReopen && (
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => {
                    updateSupportTicketStatus(ticket.id, "open");
                    toast.info(t(language, "ticketReopenedToast"));
                  }}
                >
                  <RotateCcw className="size-3.5" /> {t(language, "reopenTicketBtn")}
                </Button>
              )
            )}
          </CardContent>
        </Card>

        {/* Messages Thread */}
        <div className="space-y-2.5">
          {ticket.messages.map((msg) => {
            const isCust = msg.sender === "customer";
            return (
              <div
                key={msg.id}
                className={`rounded-[10px] border p-3.5 text-sm ${
                  isCust
                    ? "border-primary/40 bg-mint-wash/50 ml-4 sm:ml-10"
                    : "border-border bg-surface-white mr-4 sm:mr-10"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-1">
                  <span className="font-bold text-ink">
                    {isCust ? t(language, "youLabel") : t(language, "supportTeamLabel")}
                  </span>
                  <span>{formatDateTime(msg.timestamp, language)}</span>
                </div>
                <p className="text-ink whitespace-pre-line">{msg.text}</p>
              </div>
            );
          })}
        </div>

        {/* Reply Form */}
        {ticket.status !== "resolved" && (
          <form onSubmit={handleSendReply} className="space-y-2">
            <Textarea
              rows={2}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={t(language, "writeReplyPlaceholder")}
              aria-label={t(language, "writeReplyPlaceholder")}
              className="text-base sm:text-sm"
            />
            <Button type="submit" disabled={!replyText.trim()}>
              <Send className="size-4" /> {t(language, "sendReplyBtn")}
            </Button>
          </form>
        )}
      </div>
    </AccountShell>
  );
}
