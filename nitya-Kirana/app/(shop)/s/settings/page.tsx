"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShopHeaderBar } from "@/components/shop/shop-gate";
import { LogoutButton } from "@/components/logout-button";
import { slotLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { DeliverySlot } from "@/lib/types";

const ALL_SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

export default function ShopSettingsPage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const shops = useParchiStore((s) => s.shops);
  const updateShopSettings = useParchiStore((s) => s.updateShopSettings);

  const shop = shops.find((s) => s.id === activeShopId) ?? shops[0];
  const [hours, setHours] = useState(shop?.openingHours ?? "7:00 AM - 10:00 PM");
  const [minOrder, setMinOrder] = useState(String(shop?.minOrder ?? 200));
  const [deliveryFee, setDeliveryFee] = useState(String(shop?.deliveryFee ?? 20));
  const [isOpen, setIsOpen] = useState(shop?.isOpen ?? true);
  const [slots, setSlots] = useState<DeliverySlot[]>(shop?.deliverySlots ?? ALL_SLOTS);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);

  if (!shop) return null;

  function toggleSlot(slot: DeliverySlot) {
    setSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateShopSettings(shop.id, {
      openingHours: hours,
      minOrder: Math.max(0, Number(minOrder) || 0),
      deliveryFee: Math.max(0, Number(deliveryFee) || 0),
      isOpen,
      deliverySlots: slots,
    });
    toast.success("Shop settings saved");
  }

  return (
    <div className="w-full">
      <ShopHeaderBar
        title={t(language, "shopSettingsTitle")}
        subtitle={t(language, "shopSettingsSubtitle")}
      />

      <form onSubmit={handleSave}>
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">
              {language === "hi" ? (shop.nameHi ?? shop.name) : shop.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between rounded-[8px] border border-border bg-canvas-cream/50 px-3.5 py-2.5">
              <div>
                <p className="text-sm font-semibold text-ink">{t(language, "acceptingNewLists")}</p>
                <p className="text-xs text-ink-muted">Toggle off if closed temporarily</p>
              </div>
              <Switch checked={isOpen} onCheckedChange={setIsOpen} aria-label="Accepting new lists" />
            </div>

            <div className="flex items-center justify-between rounded-[8px] border border-border bg-canvas-cream/50 px-3.5 py-2.5">
              <div>
                <p className="text-sm font-semibold text-ink">WhatsApp order alerts</p>
                <p className="text-xs text-ink-muted">Get pinged when a new list arrives</p>
              </div>
              <Switch
                checked={whatsappAlerts}
                onCheckedChange={setWhatsappAlerts}
                aria-label="WhatsApp order alerts"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="st-hours">Opening hours</Label>
              <Input id="st-hours" value={hours} onChange={(e) => setHours(e.target.value)} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="st-min">Minimum order (₹)</Label>
                <Input
                  id="st-min"
                  type="number"
                  value={minOrder}
                  onChange={(e) => setMinOrder(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-fee">Delivery fee (₹)</Label>
                <Input
                  id="st-fee"
                  type="number"
                  value={deliveryFee}
                  onChange={(e) => setDeliveryFee(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Delivery slots</Label>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {ALL_SLOTS.map((slot) => (
                  <label
                    key={slot}
                    className="flex min-h-11 items-center gap-2 rounded-[8px] border border-border bg-canvas-cream/50 px-3 text-xs cursor-pointer"
                  >
                    <Checkbox
                      checked={slots.includes(slot)}
                      onCheckedChange={() => toggleSlot(slot)}
                    />
                    <span>{slotLabel(slot, language)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
              <Button type="submit">{t(language, "saveSettingsBtn")}</Button>
              <LogoutButton role="shop" variant="outline" />
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
