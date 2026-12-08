"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Store,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NityaLogo } from "@/components/parchi-logo";
import { BRAND } from "@/lib/brand";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

type RegisterRole = "customer" | "seller";

const customerRegSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z.string().trim().min(10, "Please enter a valid 10-digit mobile number."),
  addressLine: z.string().trim().min(4, "Please enter your flat / house number."),
  society: z.string().trim().min(2, "Please enter your society or street name."),
  password: z.string().trim().min(6, "Password must be at least 6 characters."),
});

const sellerRegSchema = z.object({
  shopName: z.string().trim().min(3, "Please enter your store name."),
  ownerName: z.string().trim().min(2, "Please enter the owner's full name."),
  phone: z.string().trim().min(10, "Please enter a valid 10-digit business mobile."),
  address: z.string().trim().min(5, "Please enter the full shop address."),
  password: z.string().trim().min(6, "Password must be at least 6 characters."),
});

export default function FormalRegisterPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const updateCustomerProfile = useParchiStore((s) => s.updateCustomerProfile);
  const loginRole = useParchiStore((s) => s.loginRole);
  const registerShop = useParchiStore((s) => s.registerShop);
  const shopSessionActive = useParchiStore((s) => s.shopSessionActive);

  const currentCust =
    customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  const [role, setRole] = useState<RegisterRole>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("role") === "seller") return "seller";
    }
    return "customer";
  });
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Customer fields
  const [fullName, setFullName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [society, setSociety] = useState("");
  const [custPassword, setCustPassword] = useState("");

  // Seller fields
  const [shopName, setShopName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [openingHours, setOpeningHours] = useState("7:00 AM - 9:30 PM");
  const [minOrder, setMinOrder] = useState("200");
  const [deliveryFee, setDeliveryFee] = useState("20");
  const [licenceNo, setLicenceNo] = useState("");
  const [sellerPassword, setSellerPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!acceptedTerms) {
      setError("Please accept the Terms of Service & Privacy Policy to continue.");
      return;
    }

    if (role === "customer") {
      const res = customerRegSchema.safeParse({
        fullName,
        phone: custPhone,
        addressLine,
        society,
        password: custPassword,
      });
      if (!res.success) {
        setError(res.error.issues[0]?.message ?? "Please check your registration details.");
        return;
      }
      setError(null);
      if (currentCust) {
        updateCustomerProfile(currentCust.id, {
          name: fullName.trim(),
          phone: custPhone.trim(),
          addresses: [
            {
              id: `addr-${Date.now()}`,
              label: "Home",
              line1: addressLine.trim(),
              society: society.trim(),
              area: BRAND.neighbourhood,
              isDefault: true,
            },
            ...currentCust.addresses.slice(1),
          ],
        });
      }
      loginRole("customer");
      toast.success(`Welcome to ${BRAND.name}, ${fullName.trim()}!`);
      router.replace("/c");
      return;
    }

    const res = sellerRegSchema.safeParse({
      shopName,
      ownerName,
      phone: sellerPhone,
      address: shopAddress,
      password: sellerPassword,
    });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Please check your store registration details.");
      return;
    }
    setError(null);
    if (shopSessionActive) {
      toast.info(t(language, "alreadyHaveShopMsg"));
      router.replace("/s");
      return;
    }

    const created = registerShop({
      name: shopName.trim(),
      ownerName: ownerName.trim(),
      phone: sellerPhone.trim(),
      address: shopAddress.trim(),
      area: BRAND.neighbourhood,
      openingHours,
      minOrder: Number(minOrder) || 200,
      deliveryFee: Number(deliveryFee) || 20,
    });
    if (!created) {
      toast.info(t(language, "alreadyHaveShopMsg"));
      router.replace("/s");
      return;
    }
    loginRole("shop");
    toast.success(`${created.name} registered! Submitted for Super Admin verification.`);
    router.replace("/s");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EEEA] text-[#31310F]">
      <header className="border-b border-[#C7B3A2]/30 bg-[#31310F] text-[#F1EEEA]">
        <div className="flex w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14 py-3">
          <NityaLogo href="/" variant="light" size="md" />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#F1EEEA]/80 hover:text-white"
            >
              <ArrowLeft className="size-3.5" /> {t(language, "back")}
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-10 items-center rounded-full border border-[#C7B3A2]/50 bg-transparent px-4 sm:px-5 text-xs font-semibold text-[#F1EEEA] hover:bg-white/10"
            >
              {t(language, "signIn")}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex w-full flex-1 items-center px-4 sm:px-6 lg:px-10 xl:px-14 py-10">
        <Card className="w-full overflow-hidden rounded-3xl border-[#C7B3A2] bg-[#FFFFFF] shadow-xl">
          <div className="grid lg:grid-cols-12">
            {/* Left Brand Panel */}
            <div className="flex flex-col justify-between bg-[#31310F] p-8 text-[#F1EEEA] lg:col-span-5">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#BFAE56]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#BFAE56]">
                  Join {BRAND.name}
                </span>
                <h1 className="font-display text-3xl font-bold leading-tight">
                  {role === "customer"
                    ? "Create your household grocery account"
                    : "Partner your kirana store with Nitya"}
                </h1>
                <p className="text-sm leading-relaxed text-[#F1EEEA]/80">
                  {role === "customer"
                    ? "Save monthly ration lists, compare local shops, and approve itemised bills before paying."
                    : "Receive digital grocery lists from nearby households, propose stock swaps, and settle payouts cleanly."}
                </p>
              </div>

              <ul className="mt-8 space-y-3 text-xs text-[#F1EEEA]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Zero hidden fees for households</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Fast KYC onboarding for local sellers</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Priority delivery slots for regular monthly orders</span>
                </li>
              </ul>
            </div>

            {/* Right Registration Form */}
            <CardContent className="p-6 sm:p-10 lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-[#31310F]">
                  {t(language, "registerTitle")}
                </h2>
                <p className="text-xs text-[#5C5B44]">
                  {t(language, "registerSubtitle")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#C7B3A2] bg-[#DFD3B1]/50 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setRole("customer");
                    setError(null);
                  }}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all ${
                    role === "customer"
                      ? "bg-[#609E31] text-white shadow-sm"
                      : "text-[#31310F] hover:bg-[#DFD3B1]"
                  }`}
                >
                  <User className="size-4" /> {t(language, "customerAccount")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole("seller");
                    setError(null);
                  }}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all ${
                    role === "seller"
                      ? "bg-[#609E31] text-white shadow-sm"
                      : "text-[#31310F] hover:bg-[#DFD3B1]"
                  }`}
                >
                  <Store className="size-4" /> {t(language, "sellerAccount")}
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-danger/30 bg-danger-wash px-3.5 py-2.5 text-xs font-medium text-danger"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {role === "customer" ? (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-name">Full name</Label>
                      <Input
                        id="reg-name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Mehta"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-phone">Mobile number</Label>
                      <Input
                        id="reg-phone"
                        type="tel"
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value)}
                        placeholder="98200 11001"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="reg-email">Email address (optional)</Label>
                      <Input
                        id="reg-email"
                        type="email"
                        value={custEmail}
                        onChange={(e) => setCustEmail(e.target.value)}
                        placeholder="aarav@example.com"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-addr">Flat / House No.</Label>
                      <Input
                        id="reg-addr"
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        placeholder="Flat 302, Block B"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-soc">Society / Building</Label>
                      <Input
                        id="reg-soc"
                        value={society}
                        onChange={(e) => setSociety(e.target.value)}
                        placeholder="Gulmohar Heights"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="reg-cpw">Create password</Label>
                      <Input
                        id="reg-cpw"
                        type="password"
                        value={custPassword}
                        onChange={(e) => setCustPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-sname">Shop / Store name</Label>
                      <Input
                        id="reg-sname"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        placeholder="Mehta Kirana Bhandar"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-oname">Owner full name</Label>
                      <Input
                        id="reg-oname"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Rakesh Mehta"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-sphone">Business mobile</Label>
                      <Input
                        id="reg-sphone"
                        type="tel"
                        value={sellerPhone}
                        onChange={(e) => setSellerPhone(e.target.value)}
                        placeholder="98101 55667"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-hours">Opening hours</Label>
                      <Input
                        id="reg-hours"
                        value={openingHours}
                        onChange={(e) => setOpeningHours(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="reg-saddr">Store address</Label>
                      <Input
                        id="reg-saddr"
                        value={shopAddress}
                        onChange={(e) => setShopAddress(e.target.value)}
                        placeholder="Shop 4, Market Square, Shastri Nagar"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-min">Minimum order (₹)</Label>
                      <Input
                        id="reg-min"
                        type="number"
                        value={minOrder}
                        onChange={(e) => setMinOrder(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-fee">Delivery fee (₹)</Label>
                      <Input
                        id="reg-fee"
                        type="number"
                        value={deliveryFee}
                        onChange={(e) => setDeliveryFee(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-lic">FSSAI / Shop Licence No.</Label>
                      <Input
                        id="reg-lic"
                        value={licenceNo}
                        onChange={(e) => setLicenceNo(e.target.value)}
                        placeholder="Optional for demo"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-spw">Create password</Label>
                      <Input
                        id="reg-spw"
                        type="password"
                        value={sellerPassword}
                        onChange={(e) => setSellerPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                      />
                    </div>
                  </div>
                )}

                <label className="flex min-h-10 items-center gap-2 text-xs text-[#81786C] cursor-pointer">
                  <Checkbox
                    checked={acceptedTerms}
                    onCheckedChange={(v) => setAcceptedTerms(Boolean(v))}
                  />
                  <span>
                    I agree to {BRAND.name}&apos;s Terms of Service and Privacy Policy.
                  </span>
                </label>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#609E31] text-white hover:bg-[#31310F]"
                >
                  {role === "customer"
                    ? "Create Customer Account"
                    : "Register Seller Store"}{" "}
                  <ArrowRight className="size-4" />
                </Button>
              </form>

              <p className="text-center text-xs text-[#5C5B44] pt-2 border-t border-[#C7B3A2]/50">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#609E31] hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </CardContent>
          </div>
        </Card>
      </main>
    </div>
  );
}
