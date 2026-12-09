"use client";

import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BRAND } from "@/lib/brand";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export function AddressPicker() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const setDefaultAddress = useParchiStore((s) => s.setDefaultAddress);
  const addOrUpdateAddress = useParchiStore((s) => s.addOrUpdateAddress);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState("Home");
  const [recipientName, setRecipientName] = useState(customer?.name ?? "");
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [line1, setLine1] = useState("");
  const [society, setSociety] = useState("");
  const [pincode, setPincode] = useState("110052");
  const [error, setError] = useState<string | null>(null);

  if (!customer) return null;

  function handleSaveNew(e: React.FormEvent) {
    e.preventDefault();
    if (!recipientName.trim() || !line1.trim() || !society.trim()) {
      setError(t(language, "addrRequiredErr"));
      return;
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, "").slice(-10))) {
      setError(t(language, "addrPhoneErr"));
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setError(t(language, "addrPincodeErr"));
      return;
    }
    setError(null);
    const res = addOrUpdateAddress(customer.id, {
      label,
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      line1: line1.trim(),
      society: society.trim(),
      area: BRAND.neighbourhood,
      pincode: pincode.trim(),
      isDefault: true,
    });
    if (!res.ok) {
      toast.error(t(language, "maxAddressesErr"));
      return;
    }
    setAdding(false);
    setLine1("");
    setSociety("");
    toast.success(t(language, "addressSavedToast"));
  }

  return (
    <div className="rounded-[10px] border border-border bg-surface-white p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
          <MapPin className="size-4 text-primary" />
          {t(language, "deliveryAddressTitle")}
        </p>
        <Button
          type="button"
          size="xs"
          variant="outline"
          onClick={() => setAdding((v) => !v)}
        >
          <Plus className="size-3.5" /> {t(language, "addNewAddressBtn")}
        </Button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {customer.addresses.map((addr) => (
          <button
            key={addr.id}
            type="button"
            onClick={() => {
              setDefaultAddress(customer.id, addr.id);
              toast.success(`${t(language, "defaultAddressSetToast")} ${addr.label}`);
            }}
            className={`text-left rounded-[8px] border p-2.5 text-xs transition-colors ${
              addr.isDefault
                ? "border-2 border-primary bg-mint-wash/50"
                : "border-border bg-canvas-cream/40 hover:bg-mint-wash/30"
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="font-bold text-ink">{addr.label}</span>
              {addr.isDefault && <Badge variant="sticker">{t(language, "defaultBadge")}</Badge>}
            </div>
            <p className="text-ink truncate">{addr.line1}</p>
            <p className="text-ink-muted truncate">
              {addr.society}, {addr.area}
            </p>
          </button>
        ))}
      </div>

      {adding && (
        <form onSubmit={handleSaveNew} className="border-t border-border pt-3 grid gap-2.5 sm:grid-cols-2">
          {error && (
            <p role="alert" className="sm:col-span-2 text-xs font-semibold text-danger">
              {error}
            </p>
          )}
          <div className="space-y-1">
            <Label htmlFor="ap-label">{t(language, "addressLabelField")}</Label>
            <select
              id="ap-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-xs"
            >
              <option value="Home">{t(language, "addrTypeHome")}</option>
              <option value="Work">{t(language, "addrTypeWork")}</option>
              <option value="Other">{t(language, "addrTypeOther")}</option>
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="ap-phone">{t(language, "phoneLabel")}</Label>
            <Input
              id="ap-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="ap-name">{t(language, "recipientNameLabel")}</Label>
            <Input
              id="ap-name"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="ap-pin">{t(language, "pincodeLabel")}</Label>
            <Input
              id="ap-pin"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="ap-line">{t(language, "flatHouseLabel")}</Label>
            <Input
              id="ap-line"
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              placeholder="Flat 204, Tower B"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="ap-soc">{t(language, "societyBuildingLabel")}</Label>
            <Input
              id="ap-soc"
              value={society}
              onChange={(e) => setSociety(e.target.value)}
              placeholder="Gulmohar Heights"
            />
          </div>
          <div className="sm:col-span-2 flex gap-2">
            <Button type="submit" size="sm">
              {t(language, "save")}
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => setAdding(false)}>
              {t(language, "cancel")}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
