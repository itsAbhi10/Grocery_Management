"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { MapPin, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useParchiStore } from "@/lib/store";
import { BRAND } from "@/lib/brand";

const phoneSchema = z.object({
  phone: z.string().trim().min(10, "Please enter a 10-digit mobile number"),
});

const profileSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  line1: z.string().trim().min(4, "Please enter your flat / house number"),
  society: z.string().trim().min(2, "Please enter your society or building name"),
});

export default function CustomerLoginPage() {
  const router = useRouter();
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const updateCustomerProfile = useParchiStore((s) => s.updateCustomerProfile);
  const setCustomerLoggedIn = useParchiStore((s) => s.setCustomerLoggedIn);

  const current = customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  const [step, setStep] = useState<"phone" | "otp" | "address">("phone");
  const [phone, setPhone] = useState(current?.phone ?? "98200 11001");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState(current?.name ?? "Aarav Mehta");
  const [line1, setLine1] = useState(current?.addresses[0]?.line1 ?? "Flat 302, Gulmohar Heights");
  const [society, setSociety] = useState(current?.addresses[0]?.society ?? "Gulmohar Heights");
  const [locationAllowed, setLocationAllowed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    const res = phoneSchema.safeParse({ phone });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Invalid phone number");
      return;
    }
    setError(null);
    toast.success("Mock OTP sent! Enter any 4 digits (e.g. 1234).");
    setStep("otp");
  }

  function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{4}$/.test(otp.trim())) {
      setError("Please enter any 4-digit OTP (for demo, try 1234).");
      return;
    }
    setError(null);
    setStep("address");
  }

  function handleComplete(e: React.FormEvent) {
    e.preventDefault();
    const res = profileSchema.safeParse({ name, line1, society });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Please check your details");
      return;
    }
    setError(null);
    if (current) {
      updateCustomerProfile(current.id, {
        name: name.trim(),
        phone: phone.trim(),
        addresses: [
          {
            id: current.addresses[0]?.id ?? "addr-new",
            label: "Home",
            line1: line1.trim(),
            society: society.trim(),
            area: BRAND.neighbourhood,
            isDefault: true,
          },
          ...current.addresses.slice(1),
        ],
      });
    }
    setCustomerLoggedIn(true);
    toast.success(`Welcome to ${BRAND.name}, ${name.trim()}!`);
    router.push("/c");
  }

  function handleSkip() {
    setCustomerLoggedIn(true);
    toast.info("Continuing with demo customer profile");
    router.push("/c");
  }

  return (
    <div className="space-y-4">
      <Card className="parchi-card-shadow">
        <CardHeader>
          <CardTitle className="font-display text-2xl text-brand-green">
            {step === "phone" && "Sign in with mobile"}
            {step === "otp" && "Enter 4-digit OTP"}
            {step === "address" && "Your delivery address"}
          </CardTitle>
          <CardDescription>
            {step === "phone" && `Find verified kirana stores near ${BRAND.neighbourhood}.`}
            {step === "otp" && `Sent to ${phone}. Demo mode accepts any 4 digits.`}
            {step === "address" && "So your local shopkeeper knows where to deliver."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-danger-wash px-3.5 py-2.5 text-sm font-medium text-danger"
            >
              {error}
            </div>
          )}

          {step === "phone" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cust-phone">Mobile number</Label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
                  <Input
                    id="cust-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98200 11001"
                    className="pl-10"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full">
                Send OTP <ArrowRight className="size-4" />
              </Button>
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cust-otp">4-digit OTP (any 4 digits)</Label>
                <Input
                  id="cust-otp"
                  inputMode="numeric"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("phone")}
                  className="flex-1"
                >
                  Change number
                </Button>
                <Button type="submit" className="flex-1">
                  Verify OTP
                </Button>
              </div>
            </form>
          )}

          {step === "address" && (
            <form onSubmit={handleComplete} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cust-name">Your name</Label>
                <Input
                  id="cust-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cust-line1">Flat / House No.</Label>
                <Input
                  id="cust-line1"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cust-society">Society / Building</Label>
                <Input
                  id="cust-society"
                  value={society}
                  onChange={(e) => setSociety(e.target.value)}
                />
              </div>

              <div className="rounded-xl bg-mint-wash p-3.5 space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-brand-green-dark">
                  <MapPin className="size-4 shrink-0 mt-0.5 text-brand-green" />
                  <div>
                    <p className="font-semibold">Why we ask for your neighbourhood</p>
                    <p className="text-ink-muted mt-0.5">
                      We only use your area ({BRAND.neighbourhood}) to show verified kirana stores within walking or delivery distance. We never share your location with third parties.
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant={locationAllowed ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => {
                    setLocationAllowed(true);
                    toast.success(`Location set to ${BRAND.neighbourhood}`);
                  }}
                >
                  <ShieldCheck className="size-4" />
                  {locationAllowed ? `Using ${BRAND.neighbourhood}` : "Allow neighbourhood lookup"}
                </Button>
              </div>

              <Button type="submit" className="w-full">
                Save & continue
              </Button>
            </form>
          )}

          <div className="border-t border-border pt-3 text-center">
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-11 px-4 text-sm font-medium text-ink-muted underline-offset-4 hover:text-brand-green hover:underline"
            >
              Skip login for demo
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
