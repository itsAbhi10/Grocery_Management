"use client";

import { useState } from "react";
import { MapPin, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BRAND } from "@/lib/brand";
import { LogoutButton } from "@/components/logout-button";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerProfilePage() {
  const language = useParchiStore((s) => s.language);
  const setLanguage = useParchiStore((s) => s.setLanguage);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const updateCustomerProfile = useParchiStore((s) => s.updateCustomerProfile);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const [newLine, setNewLine] = useState("");
  const [newSociety, setNewSociety] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!customer) return null;

  function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    if (!newLine.trim() || !newSociety.trim()) {
      toast.error("Please enter both flat/house and society name.");
      return;
    }
    updateCustomerProfile(customer.id, {
      addresses: [
        ...customer.addresses,
        {
          id: `addr-${Date.now()}`,
          label: "Other",
          line1: newLine.trim(),
          society: newSociety.trim(),
          area: BRAND.neighbourhood,
          isDefault: false,
        },
      ],
    });
    setNewLine("");
    setNewSociety("");
    toast.success("Address added");
  }

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl font-bold text-brand-green">
        {t(language, "profileSettings")}
      </h1>

      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">{customer.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-ink-muted">
          <p>Mobile: {customer.phone}</p>
          <p>Consecutive monthly orders: {customer.consecutiveMonthlyOrders}</p>
        </CardContent>
      </Card>

      {/* Addresses */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">{t(language, "savedAddresses")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {customer.addresses.map((addr) => (
            <div
              key={addr.id}
              className="flex items-start gap-2.5 rounded-xl border border-border bg-canvas-cream p-3 text-sm"
            >
              <MapPin className="size-4 text-brand-green shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-ink">
                  {addr.label} {addr.isDefault ? "(Default)" : ""}
                </p>
                <p className="text-xs text-ink-muted">
                  {addr.line1}, {addr.society}, {addr.area}
                </p>
              </div>
            </div>
          ))}

          <form onSubmit={handleAddAddress} className="space-y-2.5 pt-2 border-t border-border">
            <Label>Add another address</Label>
            <Input
              value={newLine}
              onChange={(e) => setNewLine(e.target.value)}
              placeholder="Flat / House No."
            />
            <Input
              value={newSociety}
              onChange={(e) => setNewSociety(e.target.value)}
              placeholder="Society / Building"
            />
            <Button type="submit" variant="outline" size="sm">
              Save address
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Language & Notifications */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">{t(language, "preferences")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">{t(language, "languageLabel")}</p>
              <p className="text-xs text-ink-muted">English or Hindi labels</p>
            </div>
            <div className="flex gap-1.5">
              <Button
                size="sm"
                variant={language === "en" ? "default" : "outline"}
                onClick={() => setLanguage("en")}
              >
                English
              </Button>
              <Button
                size="sm"
                variant={language === "hi" ? "default" : "outline"}
                onClick={() => setLanguage("hi")}
              >
                हिन्दी
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">Monthly list reminders</p>
              <p className="text-xs text-ink-muted">WhatsApp & app alerts when bill is ready</p>
            </div>
            <Switch
              checked={customer.notificationsEnabled}
              onCheckedChange={(v) => {
                updateCustomerProfile(customer.id, { notificationsEnabled: v });
                toast.success(v ? "Notifications enabled" : "Notifications muted");
              }}
              aria-label="Monthly list reminders"
            />
          </div>
        </CardContent>
      </Card>

      {/* Session Logout */}
      <LogoutButton role="customer" variant="outline" className="w-full" />

      {/* Delete Account (Mock confirm) */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogTrigger
          render={
            <Button variant="destructive" className="w-full">
              <Trash2 className="size-4" /> Delete account (mock)
            </Button>
          }
        />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete your demo account?</DialogTitle>
            <DialogDescription>
              This is a mock confirmation. In the prototype, no real data is stored on a server.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setDeleteOpen(false);
                toast.info("Mock account deletion confirmed (demo data kept).");
              }}
            >
              Confirm delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
