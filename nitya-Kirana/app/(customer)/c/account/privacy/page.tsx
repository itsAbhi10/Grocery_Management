"use client";

// NOTE: Consent wording and account-deletion retention rules below are placeholders
// for prototype demonstration and must be reviewed by a lawyer before production launch.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Lock, Shield, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerAccountPrivacyPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);
  const wishlistIds = useParchiStore((s) => s.wishlistIds);
  const wishlistShopIds = useParchiStore((s) => s.wishlistShopIds);
  const supportTickets = useParchiStore((s) => s.supportTickets);
  const updateCustomerPrivacy = useParchiStore((s) => s.updateCustomerPrivacy);
  const deleteCustomerAccount = useParchiStore((s) => s.deleteCustomerAccount);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (!customer) return null;

  const privacy = customer.privacy ?? {
    orderUpdates: true,
    whatsappOffers: false,
    personalisedSuggestions: true,
    shareContactOnlyOnOrder: true,
  };

  function handleDownloadData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: {
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        language,
        privacy,
      },
      addresses: customer.addresses,
      wishlist: {
        productIds: wishlistIds,
        shopIds: wishlistShopIds,
      },
      orders: orders.filter((o) => o.customerId === customer.id),
      supportTickets: supportTickets.filter((tk) => tk.customerId === customer.id),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nitya-data-${customer.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t(language, "dataExportedToast"));
  }

  function handleConfirmDelete() {
    const cleaned = confirmText.trim();
    const expectedWord = language === "hi" ? "हटाएं" : "DELETE";
    const phoneDigits = customer.phone.replace(/\D/g, "");
    const inputDigits = cleaned.replace(/\D/g, "");
    const matchesKeyword = cleaned.toUpperCase() === "DELETE" || cleaned === expectedWord;
    const matchesPhone = phoneDigits.length >= 10 && inputDigits === phoneDigits;

    if (!matchesKeyword && !matchesPhone) {
      setDeleteError(t(language, "deleteTypeConfirmErr"));
      return;
    }

    const res = deleteCustomerAccount(customer.id);
    if (!res.ok) {
      setDeleteError(t(language, "deleteBlockedActiveOrderErr"));
      return;
    }

    setDeleteError(null);
    setDeleteDialogOpen(false);
    toast.info(t(language, "accountDeletedToast"));
    router.replace("/");
  }

  return (
    <AccountShell>
      <div className="space-y-4">
        <div className="signboard-band bg-surface-white p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-display text-2xl font-bold text-ink flex items-center gap-2">
              <Shield className="size-5 text-primary" />
              {t(language, "menuAccountPrivacy")}
            </h1>
            <Badge variant="sticker">{t(language, "legalDraftBadge")}</Badge>
          </div>
          <p className="text-sm text-ink">{t(language, "privacyPlainSummary")}</p>
        </div>

        {/* Privacy Choices */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{t(language, "privacyChoicesTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            <div className="flex items-center justify-between gap-3 py-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <Lock className="size-3.5 text-ink-muted" />
                  {t(language, "privOrderUpdatesTitle")}
                </p>
                <p className="text-xs text-ink-muted">{t(language, "privOrderUpdatesDesc")}</p>
              </div>
              <Switch checked={true} disabled aria-label={t(language, "privOrderUpdatesTitle")} />
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink">
                  {t(language, "privWhatsappOffersTitle")}
                </p>
                <p className="text-xs text-ink-muted">{t(language, "privWhatsappOffersDesc")}</p>
              </div>
              <Switch
                checked={privacy.whatsappOffers}
                onCheckedChange={(val) => {
                  updateCustomerPrivacy(customer.id, { whatsappOffers: val });
                  toast.success(t(language, "privacySavedToast"));
                }}
                aria-label={t(language, "privWhatsappOffersTitle")}
              />
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink">
                  {t(language, "privPersonalisedTitle")}
                </p>
                <p className="text-xs text-ink-muted">{t(language, "privPersonalisedDesc")}</p>
              </div>
              <Switch
                checked={privacy.personalisedSuggestions}
                onCheckedChange={(val) => {
                  updateCustomerPrivacy(customer.id, { personalisedSuggestions: val });
                  toast.success(t(language, "privacySavedToast"));
                }}
                aria-label={t(language, "privPersonalisedTitle")}
              />
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <Lock className="size-3.5 text-ink-muted" />
                  {t(language, "privShareContactTitle")}
                </p>
                <p className="text-xs text-ink-muted">{t(language, "privShareContactDesc")}</p>
              </div>
              <Switch checked={true} disabled aria-label={t(language, "privShareContactTitle")} />
            </div>
          </CardContent>
        </Card>

        {/* Download My Data & Legal Links */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{t(language, "yourDataTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" onClick={handleDownloadData}>
              <Download className="size-4" /> {t(language, "downloadMyDataBtn")}
            </Button>
            <div className="flex flex-wrap gap-4 pt-2 border-t border-border text-xs">
              <Link
                href="/c/account/privacy/policy"
                className="font-semibold text-primary underline"
              >
                {t(language, "privacyPolicyLink")}
              </Link>
              <Link
                href="/c/account/privacy/terms"
                className="font-semibold text-primary underline"
              >
                {t(language, "termsLink")}
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Delete My Account */}
        <Card className="border-danger/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-danger">
              {t(language, "deleteAccountTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-ink-muted">{t(language, "deleteAccountExplain")}</p>
            <Button
              variant="destructive"
              onClick={() => {
                setConfirmText("");
                setDeleteError(null);
                setDeleteDialogOpen(true);
              }}
            >
              <Trash2 className="size-4" /> {t(language, "deleteAccountTitle")}
            </Button>
          </CardContent>
        </Card>

        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-danger">{t(language, "deleteAccountTitle")}</DialogTitle>
              <DialogDescription>{t(language, "deleteAccountExplain")}</DialogDescription>
            </DialogHeader>

            <div className="space-y-2 py-2">
              {deleteError && (
                <p role="alert" className="text-xs font-semibold text-danger">
                  {deleteError}
                </p>
              )}
              <Label htmlFor="del-confirm">{t(language, "deleteTypePrompt")}</Label>
              <Input
                id="del-confirm"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={language === "hi" ? "हटाएं या 9820011001" : "DELETE or 9820011001"}
              />
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                {t(language, "cancel")}
              </Button>
              <Button variant="destructive" onClick={handleConfirmDelete}>
                {t(language, "deleteAccountTitle")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AccountShell>
  );
}
