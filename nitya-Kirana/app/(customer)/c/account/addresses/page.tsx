"use client";

import { useState } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AccountShell } from "@/components/customer/account-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { BRAND } from "@/lib/brand";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { CustomerAddress } from "@/lib/types";

export default function CustomerAccountAddressesPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const addOrUpdateAddress = useParchiStore((s) => s.addOrUpdateAddress);
  const deleteAddress = useParchiStore((s) => s.deleteAddress);
  const setDefaultAddress = useParchiStore((s) => s.setDefaultAddress);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [label, setLabel] = useState("Home");
  const [recipientName, setRecipientName] = useState(customer?.name ?? "");
  const [phone, setPhone] = useState(customer?.phone ?? "");
  const [flat, setFlat] = useState("");
  const [society, setSociety] = useState("");
  const [street, setStreet] = useState("");
  const [landmark, setLandmark] = useState("");
  const [area, setArea] = useState<string>(BRAND.neighbourhood);
  const [pincode, setPincode] = useState("110052");
  const [isDefault, setIsDefault] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CustomerAddress | null>(null);

  if (!customer) return null;

  function openNewForm() {
    if (customer.addresses.length >= 10) {
      toast.error(t(language, "maxAddressesErr"));
      return;
    }
    setEditingId(undefined);
    setLabel("Home");
    setRecipientName(customer.name);
    setPhone(customer.phone);
    setFlat("");
    setSociety("");
    setStreet("");
    setLandmark("");
    setArea(BRAND.neighbourhood);
    setPincode("110052");
    setIsDefault(customer.addresses.length === 0);
    setFormError(null);
    setFormOpen(true);
  }

  function openEditForm(addr: CustomerAddress) {
    setEditingId(addr.id);
    setLabel(addr.label);
    setRecipientName(addr.recipientName ?? customer.name);
    setPhone(addr.phone ?? customer.phone);
    setFlat(addr.flat ?? addr.line1);
    setSociety(addr.society);
    setStreet(addr.street ?? "");
    setLandmark(addr.landmark ?? "");
    setArea(addr.area);
    setPincode(addr.pincode ?? "110052");
    setIsDefault(addr.isDefault);
    setFormError(null);
    setFormOpen(true);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!recipientName.trim() || !flat.trim() || !society.trim() || !area.trim()) {
      setFormError(t(language, "addrRequiredErr"));
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setFormError(t(language, "addrPhoneErr"));
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setFormError(t(language, "addrPincodeErr"));
      return;
    }
    setFormError(null);
    const res = addOrUpdateAddress(customer.id, {
      id: editingId,
      label,
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      line1: flat.trim(),
      flat: flat.trim(),
      street: street.trim() || undefined,
      landmark: landmark.trim() || undefined,
      society: society.trim(),
      area: area.trim(),
      pincode: pincode.trim(),
      distanceShiftKm: label === "Work" ? 0.6 : 0.4,
      isDefault,
    });
    if (!res.ok) {
      setFormError(t(language, "maxAddressesErr"));
      return;
    }
    if (res.address?.isDefault) {
      setDefaultAddress(customer.id, res.address.id);
    }
    setFormOpen(false);
    toast.success(t(language, "addressSavedToast"));
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const res = deleteAddress(customer.id, deleteTarget.id);
    if (!res.ok) {
      toast.error(t(language, "addrDeleteBlockedActive"));
      setDeleteTarget(null);
      return;
    }
    toast.info(t(language, "addressDeletedToast"));
    setDeleteTarget(null);
  }

  return (
    <AccountShell>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">
              {t(language, "menuAddressBook")}
            </h1>
            <p className="text-xs text-ink-muted">
              {customer.addresses.length} / 10 {t(language, "savedAddressesCount")}
            </p>
          </div>
          <Button onClick={openNewForm}>
            <Plus className="size-4" /> {t(language, "addNewAddressBtn")}
          </Button>
        </div>

        {/* Add / Edit Form */}
        {formOpen && (
          <Card className="signboard-band">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">
                {editingId ? t(language, "editAddressTitle") : t(language, "addNewAddressBtn")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="grid gap-3 sm:grid-cols-2">
                {formError && (
                  <div
                    role="alert"
                    className="sm:col-span-2 rounded-[8px] border border-danger/30 bg-danger-wash px-3 py-2 text-xs font-semibold text-danger"
                  >
                    {formError}
                  </div>
                )}

                <div className="space-y-1">
                  <Label htmlFor="ab-label">{t(language, "addressLabelField")}</Label>
                  <select
                    id="ab-label"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    className="min-h-11 w-full rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-sm"
                  >
                    <option value="Home">{t(language, "addrTypeHome")}</option>
                    <option value="Work">{t(language, "addrTypeWork")}</option>
                    <option value="Other">{t(language, "addrTypeOther")}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-name">{t(language, "recipientNameLabel")}</Label>
                  <Input
                    id="ab-name"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-phone">{t(language, "phoneLabel")}</Label>
                  <Input
                    id="ab-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-pin">{t(language, "pincodeLabel")}</Label>
                  <Input
                    id="ab-pin"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-flat">{t(language, "flatHouseLabel")}</Label>
                  <Input
                    id="ab-flat"
                    value={flat}
                    onChange={(e) => setFlat(e.target.value)}
                    placeholder="Flat 302"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-soc">{t(language, "societyBuildingLabel")}</Label>
                  <Input
                    id="ab-soc"
                    value={society}
                    onChange={(e) => setSociety(e.target.value)}
                    placeholder="Gulmohar Heights"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-street">{t(language, "streetLabel")}</Label>
                  <Input
                    id="ab-street"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="ab-landmark">{t(language, "landmarkLabel")}</Label>
                  <Input
                    id="ab-landmark"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <Label htmlFor="ab-area">{t(language, "areaLabel")}</Label>
                  <Input
                    id="ab-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 rounded-[8px] border border-dashed border-border bg-canvas-cream p-3 text-xs text-ink-muted">
                  <MapPin className="size-4 text-primary shrink-0" />
                  <span>{t(language, "mapPlaceholderTitle")}: {area || BRAND.neighbourhood}</span>
                </div>

                <label className="sm:col-span-2 flex min-h-10 items-center gap-2 text-xs font-medium cursor-pointer">
                  <Checkbox
                    checked={isDefault}
                    onCheckedChange={(v) => setIsDefault(Boolean(v))}
                  />
                  <span>{t(language, "setAsDefaultBtn")}</span>
                </label>

                <div className="sm:col-span-2 flex gap-2">
                  <Button type="submit">{t(language, "save")}</Button>
                  <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
                    {t(language, "cancel")}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Saved Address Cards */}
        {customer.addresses.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center space-y-3">
              <MapPin className="mx-auto size-8 text-ink-muted" />
              <p className="font-semibold text-ink">{t(language, "noDefaultAddress")}</p>
              <Button onClick={openNewForm}>{t(language, "addNewAddressBtn")}</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {customer.addresses.map((addr) => (
              <Card key={addr.id} className={addr.isDefault ? "border-2 border-primary" : ""}>
                <CardContent className="space-y-3 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-display text-base font-bold text-ink">{addr.label}</p>
                        {addr.isDefault && (
                          <Badge variant="sticker">{t(language, "defaultBadge")}</Badge>
                        )}
                      </div>
                      <p className="text-xs text-ink-muted">
                        {addr.recipientName ?? customer.name} | {addr.phone ?? customer.phone}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-ink">
                    {addr.line1}
                    {addr.street ? `, ${addr.street}` : ""}, {addr.society}
                    {addr.landmark ? ` (${addr.landmark})` : ""}, {addr.area}
                    {addr.pincode ? ` - ${addr.pincode}` : ""}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    {!addr.isDefault && (
                      <Button
                        size="xs"
                        onClick={() => {
                          setDefaultAddress(customer.id, addr.id);
                          toast.success(`${t(language, "defaultAddressSetToast")} ${addr.label}`);
                        }}
                      >
                        {t(language, "setAsDefaultBtn")}
                      </Button>
                    )}
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => openEditForm(addr)}
                    >
                      <Pencil className="size-3" /> {t(language, "editBtn")}
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      className="text-danger"
                      onClick={() => setDeleteTarget(addr)}
                    >
                      <Trash2 className="size-3" /> {t(language, "deleteBtn")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Dialog open={Boolean(deleteTarget)} onOpenChange={() => setDeleteTarget(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t(language, "deleteAddressConfirmTitle")}</DialogTitle>
              <DialogDescription>
                {deleteTarget?.line1}, {deleteTarget?.society}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteTarget(null)}>
                {t(language, "cancel")}
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                {t(language, "deleteBtn")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AccountShell>
  );
}
