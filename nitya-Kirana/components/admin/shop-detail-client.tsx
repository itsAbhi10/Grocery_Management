"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Pencil, ShieldAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatINR } from "@/lib/format";
import { slotLabel, statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { DeliverySlot } from "@/lib/types";

const ALL_SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

export function AdminShopDetailClient({ shopId }: { shopId: string }) {
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const orders = useParchiStore((s) => s.orders);
  const claims = useParchiStore((s) => s.claims);
  const toggleShopSuspension = useParchiStore((s) => s.toggleShopSuspension);
  const adminUpdateShop = useParchiStore((s) => s.adminUpdateShop);

  const shop = shops.find((s) => s.id === shopId);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(shop?.name ?? "");
  const [nameHi, setNameHi] = useState(shop?.nameHi ?? "");
  const [ownerName, setOwnerName] = useState(shop?.ownerName ?? "");
  const [phone, setPhone] = useState(shop?.phone ?? "");
  const [address, setAddress] = useState(shop?.address ?? "");
  const [distanceKm, setDistanceKm] = useState(String(shop?.distanceKm ?? 1.0));
  const [openingHours, setOpeningHours] = useState(shop?.openingHours ?? "7:00 AM - 9:30 PM");
  const [minOrder, setMinOrder] = useState(String(shop?.minOrder ?? 200));
  const [deliveryFee, setDeliveryFee] = useState(String(shop?.deliveryFee ?? 20));
  const [deliverySlots, setDeliverySlots] = useState<DeliverySlot[]>(
    shop?.deliverySlots ?? ["9:00 AM - 12:00 PM", "4:00 PM - 7:00 PM"]
  );
  const [editError, setEditError] = useState<string | null>(null);

  if (!shop) {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="py-10 text-center space-y-3">
          <p className="font-display text-lg font-bold">{t(language, "shopNotFound")}</p>
          <Link href="/a/shops" className="text-sm font-semibold text-brand-green hover:underline">
            {t(language, "backToDirectory")}
          </Link>
        </CardContent>
      </Card>
    );
  }

  const shopOrders = orders.filter((o) => o.shopId === shop.id);
  const shopClaims = claims.filter((c) => c.shopId === shop.id);
  const gmv = shopOrders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((s, o) => s + o.totalAmount, 0);

  function toggleSlot(slot: DeliverySlot) {
    setDeliverySlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  }

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!shop) return;
    if (name.trim().length < 3) {
      setEditError(t(language, "valShopNameMin"));
      return;
    }
    if (ownerName.trim().length < 2) {
      setEditError(t(language, "valOwnerNameMin"));
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setEditError(t(language, "valPhoneMin"));
      return;
    }
    if (address.trim().length < 5) {
      setEditError(t(language, "valAddressMin"));
      return;
    }
    setEditError(null);
    adminUpdateShop(shop.id, {
      name: name.trim(),
      nameHi: nameHi.trim() || undefined,
      ownerName: ownerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      distanceKm: Math.max(0.2, Number(distanceKm) || 1.0),
      openingHours: openingHours.trim() || "7:00 AM - 9:30 PM",
      minOrder: Math.max(0, Number(minOrder) || 200),
      deliveryFee: Math.max(0, Number(deliveryFee) || 20),
      deliverySlots: deliverySlots.length > 0 ? deliverySlots : shop.deliverySlots,
    });
    setEditing(false);
    toast.success(t(language, "shopUpdatedToast"));
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <Link
        href="/a/shops"
        className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> {t(language, "backToDirectory")}
      </Link>

      <Card className="parchi-card-shadow">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-display text-2xl text-brand-green">
                {language === "hi" && shop.nameHi ? shop.nameHi : shop.name}
              </CardTitle>
              <p className="text-xs text-ink-muted">
                {shop.ownerName} | {shop.phone} | {shop.address}, {shop.area}
              </p>
            </div>
            <Badge
              className={
                shop.status === "approved"
                  ? "rounded-full bg-mint-wash text-brand-green-dark"
                  : "rounded-full bg-danger-wash text-danger"
              }
            >
              {statusLabel(shop.status, language)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-canvas-cream p-3">
              <p className="text-xs text-ink-muted">{t(language, "ordersNav")}</p>
              <p className="font-display text-xl font-bold">{shopOrders.length}</p>
            </div>
            <div className="rounded-xl bg-canvas-cream p-3">
              <p className="text-xs text-ink-muted">{t(language, "gmvLabel")}</p>
              <p className="font-display text-xl font-bold">{formatINR(gmv, language)}</p>
            </div>
            <div className="rounded-xl bg-canvas-cream p-3">
              <p className="text-xs text-ink-muted">{t(language, "claimsLabel")}</p>
              <p className="font-display text-xl font-bold">{shopClaims.length}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(shop.status === "approved" || shop.status === "suspended") && (
              <Button
                variant={shop.status === "suspended" ? "default" : "destructive"}
                onClick={() => {
                  toggleShopSuspension(shop.id);
                  toast.info(
                    `${language === "hi" && shop.nameHi ? shop.nameHi : shop.name} — ${t(
                      language,
                      shop.status === "suspended" ? "setActiveBtn" : "setInactiveBtn"
                    )}`
                  );
                }}
              >
                {shop.status === "suspended" ? (
                  <>
                    <ShieldCheck className="size-4" /> {t(language, "setActiveBtn")}
                  </>
                ) : (
                  <>
                    <ShieldAlert className="size-4" /> {t(language, "setInactiveBtn")}
                  </>
                )}
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => setEditing((v) => !v)}
            >
              <Pencil className="size-4" /> {t(language, "editShopBtn")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {editing && (
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">{t(language, "editShopBtn")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveEdit} className="grid gap-4 sm:grid-cols-2">
              {editError && (
                <div
                  role="alert"
                  className="sm:col-span-2 rounded-xl border border-danger/30 bg-danger-wash px-3.5 py-2.5 text-xs font-medium text-danger"
                >
                  {editError}
                </div>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="edit-name-en">{t(language, "shopNameEnLabel")}</Label>
                <Input id="edit-name-en" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-name-hi">{t(language, "shopNameHiLabel")}</Label>
                <Input id="edit-name-hi" value={nameHi} onChange={(e) => setNameHi(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-owner">{t(language, "ownerNameLabel")}</Label>
                <Input id="edit-owner" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-phone">{t(language, "ownerPhoneLabel")}</Label>
                <Input id="edit-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="edit-addr">{t(language, "shopAddressLabel")}</Label>
                <Input id="edit-addr" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-radius">{t(language, "deliveryRadiusKmLabel")}</Label>
                <Input id="edit-radius" type="number" step="0.5" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-hours">{t(language, "openingHoursLabel")}</Label>
                <Input id="edit-hours" value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-min">{t(language, "minOrderLabel")}</Label>
                <Input id="edit-min" type="number" value={minOrder} onChange={(e) => setMinOrder(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-fee">{t(language, "deliveryFeeLabel")}</Label>
                <Input id="edit-fee" type="number" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>{t(language, "deliverySlotsLabel")}</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {ALL_SLOTS.map((slot) => (
                    <label
                      key={slot}
                      className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface-white px-3 text-xs cursor-pointer"
                    >
                      <Checkbox
                        checked={deliverySlots.includes(slot)}
                        onCheckedChange={() => toggleSlot(slot)}
                      />
                      <span>{slotLabel(slot, language)}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2 flex gap-2">
                <Button type="submit">{t(language, "saveChangesBtn")}</Button>
                <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                  {t(language, "cancel")}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
