"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileText, MapPin, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BRAND } from "@/lib/brand";
import { slotLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { DeliverySlot } from "@/lib/types";

const ALL_SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

const DOC_TYPES = [
  { key: "shop_licence" as const, labelKey: "docShopLicence" as const, defaultFile: "municipal_licence_2026.pdf", required: true },
  { key: "shop_act" as const, labelKey: "docShopAct" as const, defaultFile: "shop_act_reg.pdf", required: true },
  { key: "fssai" as const, labelKey: "docFssai" as const, defaultFile: "fssai_certificate.pdf", required: true },
  { key: "gst" as const, labelKey: "docGstOptional" as const, defaultFile: "gst_certificate.pdf", required: false },
  { key: "id_proof" as const, labelKey: "docIdProof" as const, defaultFile: "owner_id_front.jpg", required: true },
];

export default function AdminAddShopPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const adminCreateShop = useParchiStore((s) => s.adminCreateShop);

  const [name, setName] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [radiusKm, setRadiusKm] = useState("1.5");
  const [openingHours, setOpeningHours] = useState("7:00 AM - 9:30 PM");
  const [selectedSlots, setSelectedSlots] = useState<DeliverySlot[]>([
    "9:00 AM - 12:00 PM",
    "4:00 PM - 7:00 PM",
  ]);
  const [minOrder, setMinOrder] = useState("200");
  const [deliveryFee, setDeliveryFee] = useState("20");
  const [status, setStatus] = useState<"approved" | "suspended">("approved");

  const [uploadedFiles, setUploadedFiles] = useState<Record<string, string>>({
    shop_licence: "municipal_licence_2026.pdf",
    shop_act: "shop_act_reg.pdf",
    fssai: "fssai_certificate.pdf",
    id_proof: "owner_id_front.jpg",
  });
  const [verifiedDocs, setVerifiedDocs] = useState<Record<string, boolean>>({
    shop_licence: true,
    shop_act: true,
    fssai: true,
    gst: false,
    id_proof: true,
  });
  const [error, setError] = useState<string | null>(null);

  function toggleSlot(slot: DeliverySlot) {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  }

  function handleMockUpload(key: string, defaultFile: string) {
    setUploadedFiles((prev) => ({
      ...prev,
      [key]: prev[key] ? `${key}_v${Date.now().toString().slice(-3)}.pdf` : defaultFile,
    }));
    toast.success(t(language, "mockDocUploadedToast"));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError(t(language, "valShopNameMin"));
      return;
    }
    if (ownerName.trim().length < 2) {
      setError(t(language, "valOwnerNameMin"));
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError(t(language, "valPhoneMin"));
      return;
    }
    if (address.trim().length < 5) {
      setError(t(language, "valAddressMin"));
      return;
    }
    if (selectedSlots.length === 0) {
      setError(t(language, "valSlotRequired"));
      return;
    }
    setError(null);

    const created = adminCreateShop({
      name: name.trim(),
      nameHi: nameHi.trim() || undefined,
      ownerName: ownerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      area: BRAND.neighbourhood,
      distanceKm: Math.max(0.2, Number(radiusKm) || 1.5),
      openingHours: openingHours.trim() || "7:00 AM - 9:30 PM",
      deliverySlots: selectedSlots,
      minOrder: Math.max(0, Number(minOrder) || 200),
      deliveryFee: Math.max(0, Number(deliveryFee) || 20),
      status,
      docs: DOC_TYPES.filter((d) => uploadedFiles[d.key]).map((d) => ({
        type: d.key,
        label: t(language, d.labelKey),
        fileName: uploadedFiles[d.key],
        verified: Boolean(verifiedDocs[d.key]),
      })),
    });

    toast.success(`${created.name} — ${t(language, "shopAddedSuccessToast")}`);
    router.push("/a/shops");
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Link
            href="/a/shops"
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline mb-1"
          >
            <ArrowLeft className="size-3.5" /> {t(language, "backToDirectory")}
          </Link>
          <h1 className="font-display text-2xl font-bold text-brand-green">
            {t(language, "addShopPageTitle")}
          </h1>
          <p className="text-xs text-ink-muted">{t(language, "addShopPageSubtitle")}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-danger/30 bg-danger-wash px-4 py-3 text-sm font-medium text-danger"
          >
            {error}
          </div>
        )}

        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">{t(language, "storeDetailsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="adm-shop-en">{t(language, "shopNameEnLabel")}</Label>
              <Input
                id="adm-shop-en"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Verma Kirana Bhandar"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-shop-hi">{t(language, "shopNameHiLabel")}</Label>
              <Input
                id="adm-shop-hi"
                value={nameHi}
                onChange={(e) => setNameHi(e.target.value)}
                placeholder="जैसे वर्मा किराना भंडार"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-owner">{t(language, "ownerNameLabel")}</Label>
              <Input
                id="adm-owner"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Mahesh Verma"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-phone">{t(language, "ownerPhoneLabel")}</Label>
              <Input
                id="adm-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98101 99887"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="adm-addr">{t(language, "shopAddressLabel")}</Label>
              <Input
                id="adm-addr"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Shop 8, Main Road, Shastri Nagar"
              />
            </div>

            {/* Map placeholder */}
            <div className="sm:col-span-2 flex items-center gap-3 rounded-2xl border border-dashed border-[#C7B3A2] bg-canvas-cream p-3.5 text-xs text-ink-muted">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint-wash text-brand-green">
                <MapPin className="size-5" />
              </div>
              <div>
                <p className="font-semibold text-ink">{t(language, "mapPlaceholderTitle")}</p>
                <p>
                  {BRAND.neighbourhood} · {t(language, "deliveryRadiusLabel")}: {radiusKm || "1.5"} km
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adm-radius">{t(language, "deliveryRadiusKmLabel")}</Label>
              <Input
                id="adm-radius"
                type="number"
                step="0.5"
                value={radiusKm}
                onChange={(e) => setRadiusKm(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-hours">{t(language, "openingHoursLabel")}</Label>
              <Input
                id="adm-hours"
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-min">{t(language, "minOrderLabel")}</Label>
              <Input
                id="adm-min"
                type="number"
                inputMode="numeric"
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-fee">{t(language, "deliveryFeeLabel")}</Label>
              <Input
                id="adm-fee"
                type="number"
                inputMode="numeric"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(e.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label>{t(language, "deliverySlotsLabel")}</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {ALL_SLOTS.map((slot) => (
                  <label
                    key={slot}
                    className="flex min-h-11 items-center gap-2.5 rounded-xl border border-border bg-surface-white px-3 py-2 text-xs font-medium cursor-pointer"
                  >
                    <Checkbox
                      checked={selectedSlots.includes(slot)}
                      onCheckedChange={() => toggleSlot(slot)}
                    />
                    <span>{slotLabel(slot, language)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="adm-status">{t(language, "initialStatusLabel")}</Label>
              <select
                id="adm-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as "approved" | "suspended")}
                className="min-h-11 w-full rounded-xl border border-input bg-surface-white px-3 text-sm font-medium"
              >
                <option value="approved">{t(language, "statusActiveOpt")}</option>
                <option value="suspended">{t(language, "statusInactiveOpt")}</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* KYC Mock Uploads & Admin Checklist */}
        <Card className="parchi-card-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg">{t(language, "kycDocsChecklistTitle")}</CardTitle>
            <CardDescription>{t(language, "kycDocsChecklistDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {DOC_TYPES.map((doc) => {
              const fileName = uploadedFiles[doc.key];
              return (
                <div
                  key={doc.key}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-canvas-cream/50 p-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="size-4 text-brand-green shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink">{t(language, doc.labelKey)}</p>
                      <p className="text-[11px] text-ink-muted truncate">
                        {fileName ?? t(language, "notUploadedYet")}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex min-h-9 items-center gap-2 text-xs font-medium cursor-pointer">
                      <Checkbox
                        checked={Boolean(verifiedDocs[doc.key])}
                        onCheckedChange={(v) =>
                          setVerifiedDocs((prev) => ({ ...prev, [doc.key]: Boolean(v) }))
                        }
                      />
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="size-3.5 text-brand-green" />
                        {t(language, "verifiedLabel")}
                      </span>
                    </label>
                    <Button
                      type="button"
                      size="xs"
                      variant="outline"
                      onClick={() => handleMockUpload(doc.key, doc.defaultFile)}
                    >
                      <Upload className="size-3" /> {t(language, "uploadReplaceBtn")}
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg">
            {t(language, "createShopBtn")}
          </Button>
          <Link
            href="/a/shops"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface-white px-5 text-sm font-semibold hover:bg-muted"
          >
            {t(language, "cancel")}
          </Link>
        </div>
      </form>
    </div>
  );
}
