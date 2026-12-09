"use client";

import Link from "next/link";
import { Calendar, ClipboardList, Minus, Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateShort } from "@/lib/format";
import { useParchiStore } from "@/lib/store";

export default function CustomerListsPage() {
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const lists = useParchiStore((s) => s.lists);
  const updateSavedList = useParchiStore((s) => s.updateSavedList);

  const myLists = lists.filter((l) => l.customerId === activeCustomerId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-brand-green">Saved monthly lists</h1>
        <Link
          href="/c/list/new"
          className="inline-flex min-h-10 items-center rounded-full bg-brand-green px-4 text-xs font-semibold text-white"
        >
          + Create list
        </Link>
      </div>

      {myLists.length === 0 ? (
        <Card className="parchi-card-shadow">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <ClipboardList className="size-8 text-ink-muted" />
            <p className="font-semibold text-ink">No saved lists yet</p>
            <Link
              href="/c/list/new"
              className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
            >
              Create your first list
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {myLists.map((list) => (
            <Card key={list.id} className="parchi-card-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="font-display text-lg text-ink">
                      {list.title}
                    </CardTitle>
                    <p className="text-xs text-ink-muted">
                      {list.lines.length} items
                      {list.lastOrderedAt
                        ? ` | Last ordered ${formatDateShort(list.lastOrderedAt)}`
                        : ""}
                    </p>
                  </div>
                  {list.isSavedMonthly && (
                    <Badge className="rounded-full bg-mint-wash text-brand-green-dark">
                      Monthly
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1.5">
                  {list.lines.slice(0, 4).map((line) => (
                    <div
                      key={line.id}
                      className="flex items-center justify-between rounded-lg bg-canvas-cream px-3 py-1.5 text-xs"
                    >
                      <span className="truncate font-medium text-ink">{line.rawText}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease ${line.rawText}`}
                          onClick={() => {
                            const nextLines = list.lines.map((l) =>
                              l.id === line.id
                                ? { ...l, quantity: Math.max(1, l.quantity - 1) }
                                : l
                            );
                            updateSavedList(list.id, { lines: nextLines });
                          }}
                          className="flex size-7 items-center justify-center rounded-full border border-border bg-white"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-5 text-center font-bold">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${line.rawText}`}
                          onClick={() => {
                            const nextLines = list.lines.map((l) =>
                              l.id === line.id ? { ...l, quantity: l.quantity + 1 } : l
                            );
                            updateSavedList(list.id, { lines: nextLines });
                          }}
                          className="flex size-7 items-center justify-center rounded-full border border-border bg-white"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {list.lines.length > 4 && (
                    <p className="text-xs text-ink-muted">
                      + {list.lines.length - 4} more items
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <Calendar className="size-3.5 text-brand-green" />
                    <span>Reminder day:</span>
                    <select
                      aria-label={`Reminder day for ${list.title}`}
                      value={list.reminderDayOfMonth ?? 5}
                      onChange={(e) => {
                        updateSavedList(list.id, {
                          reminderDayOfMonth: Number(e.target.value),
                        });
                        toast.success(`Monthly reminder set for day ${e.target.value}`);
                      }}
                      className="min-h-9 rounded-lg border border-input bg-surface-white px-2 text-xs text-ink"
                    >
                      {[1, 2, 5, 10, 15, 20, 25].map((d) => (
                        <option key={d} value={d}>
                          {d}th of month
                        </option>
                      ))}
                    </select>
                  </div>

                  <Link
                    href={`/c/list/new?listId=${list.id}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-green px-5 text-xs font-semibold text-white"
                  >
                    <Send className="size-3.5" /> Reorder in one tap
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
