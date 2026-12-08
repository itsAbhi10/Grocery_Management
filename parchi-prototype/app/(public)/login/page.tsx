"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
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

type LoginRole = "customer" | "seller" | "admin";

const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(4, "Please enter your registered mobile number or email."),
  password: z
    .string()
    .trim()
    .min(4, "Please enter your password or 4-digit PIN."),
});

export default function FormalLoginPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const loginRole = useParchiStore((s) => s.loginRole);
  const loginShopByPhone = useParchiStore((s) => s.loginShopByPhone);

  const [role, setRole] = useState<LoginRole>("customer");
  const [identifier, setIdentifier] = useState("98200 11001");
  const [password, setPassword] = useState("nitya2026");
  const [sellerPhone, setSellerPhone] = useState("98101 23401");
  const [sellerOtp, setSellerOtp] = useState("1234");
  const [shopNotFound, setShopNotFound] = useState(false);
  const [showAdminContact, setShowAdminContact] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function handleRoleSwitch(nextRole: LoginRole) {
    setRole(nextRole);
    setError(null);
    setShopNotFound(false);
    setShowAdminContact(false);
    if (nextRole === "customer") {
      setIdentifier("98200 11001");
    } else if (nextRole === "seller") {
      setSellerPhone("98101 23401");
    } else {
      setIdentifier("admin@nitya.demo");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShopNotFound(false);
    setShowAdminContact(false);

    if (role === "seller") {
      if (sellerPhone.replace(/\D/g, "").length < 10) {
        setError(t(language, "enterValidPhoneErr"));
        return;
      }
      if (!/^\d{4}$/.test(sellerOtp.trim())) {
        setError(t(language, "enterFourDigitOtpErr"));
        return;
      }
      setError(null);
      const res = loginShopByPhone(sellerPhone);
      if (!res.ok) {
        setShopNotFound(true);
        return;
      }
      const shopName = language === "hi" && res.shop.nameHi ? res.shop.nameHi : res.shop.name;
      toast.success(`${t(language, "signedInAsToast")} ${shopName}`);
      router.replace("/s");
      return;
    }

    const res = loginSchema.safeParse({ identifier, password });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Please check your credentials.");
      return;
    }
    setError(null);

    if (role === "customer") {
      loginRole("customer");
      toast.success(`Signed in to ${BRAND.name} Customer Portal`);
      router.replace("/c");
      return;
    }

    loginRole("admin");
    toast.success(`Signed in to ${BRAND.name} Administration`);
    router.replace("/a");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EEEA] text-[#31310F]">
      {/* Top Bar */}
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
              href="/register"
              className="inline-flex min-h-10 items-center rounded-full bg-[#609E31] px-4 sm:px-5 text-xs font-semibold text-white hover:bg-[#BFAE56] hover:text-[#31310F]"
            >
              {t(language, "createAccount")}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Split Card */}
      <main className="flex w-full flex-1 items-center px-4 sm:px-6 lg:px-10 xl:px-14 py-10">
        <Card className="w-full overflow-hidden rounded-3xl border-[#C7B3A2] bg-[#FFFFFF] shadow-xl">
          <div className="grid lg:grid-cols-12">
            {/* Left Formal Brand Panel */}
            <div className="flex flex-col justify-between bg-[#31310F] p-8 text-[#F1EEEA] lg:col-span-5">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#BFAE56]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#BFAE56]">
                  {t(language, "welcomeBack")}
                </span>
                <h1 className="font-display text-3xl font-bold leading-tight">
                  {t(language, "signInTitle")}
                </h1>
                <p className="text-sm leading-relaxed text-[#F1EEEA]/80">
                  {t(language, "signInSubtitle")}
                </p>
              </div>

              <ul className="mt-8 space-y-3 text-xs text-[#F1EEEA]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Transparent itemised billing before payment</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Dedicated portals for Customers, Sellers & Admin</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-[#609E31] shrink-0" />
                  <span>Secure local delivery across {BRAND.neighbourhood}</span>
                </li>
              </ul>
            </div>

            {/* Right Login Form */}
            <CardContent className="p-6 sm:p-10 lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-bold text-[#31310F]">
                  {t(language, "selectPortal")}
                </h2>
                <p className="text-xs text-[#5C5B44]">
                  {t(language, "selectPortalDesc")}
                </p>
              </div>

              {/* Role Selector */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#C7B3A2] bg-[#DFD3B1]/50 p-1.5">
                {(
                  [
                    { key: "customer", label: t(language, "roleCustomer"), icon: User },
                    { key: "seller", label: t(language, "seller"), icon: Store },
                    { key: "admin", label: t(language, "roleAdmin"), icon: ShieldCheck },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = role === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleRoleSwitch(item.key)}
                      className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#609E31] text-white shadow-sm"
                          : "text-[#31310F] hover:bg-[#DFD3B1]"
                      }`}
                    >
                      <Icon className="size-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-danger/30 bg-danger-wash px-3.5 py-2.5 text-xs font-medium text-danger"
                >
                  {error}
                </div>
              )}

              {shopNotFound && (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-danger/30 bg-danger-wash p-4 text-xs text-danger"
                >
                  <p className="font-semibold">{t(language, "noShopFoundPhone")}</p>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/register?role=seller"
                      className="inline-flex min-h-10 items-center rounded-full bg-[#609E31] px-4 font-semibold text-white hover:bg-[#31310F]"
                    >
                      {t(language, "registerYourShopBtn")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setShowAdminContact((v) => !v)}
                      className="inline-flex min-h-10 items-center rounded-full border border-danger/40 bg-white px-4 font-semibold text-danger hover:bg-white/80"
                    >
                      {t(language, "contactAdminBtn")}
                    </button>
                  </div>
                  {showAdminContact && (
                    <div className="rounded-xl bg-white/90 p-3 text-[#31310F]">
                      <p className="font-semibold">{t(language, "mockAdminContactTitle")}</p>
                      <p className="text-[#5C5B44]">support@nitya.demo · +91 98100 00001</p>
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {role === "seller" ? (
                  <>
                    <div className="space-y-1.5">
                      <Label htmlFor="seller-phone">{t(language, "registeredPhoneLabel")}</Label>
                      <Input
                        id="seller-phone"
                        type="tel"
                        inputMode="numeric"
                        value={sellerPhone}
                        onChange={(e) => {
                          setSellerPhone(e.target.value);
                          setShopNotFound(false);
                        }}
                        placeholder="98101 23401"
                        className="border-[#E5DCCB] bg-[#FFFCF6] text-base sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="seller-otp">{t(language, "mockOtpLabel")}</Label>
                      <Input
                        id="seller-otp"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={sellerOtp}
                        onChange={(e) => setSellerOtp(e.target.value)}
                        placeholder="1234"
                        className="border-[#E5DCCB] bg-[#FFFCF6] text-base sm:text-sm tracking-widest"
                      />
                    </div>

                    <div className="rounded-xl border border-[#C7B3A2] bg-[#DFD3B1]/40 p-3 text-xs text-[#31310F]">
                      <p className="font-semibold mb-1.5">{t(language, "demoShopPhonesHint")}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {shops.slice(0, 3).map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSellerPhone(s.phone);
                              setShopNotFound(false);
                            }}
                            className="rounded-full border border-[#C7B3A2] bg-white px-2.5 py-1 text-[11px] font-medium hover:bg-[#DFD3B1]"
                          >
                            {(language === "hi" && s.nameHi ? s.nameHi : s.name)} ({s.phone})
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <Label htmlFor="login-id">
                        {role === "customer" ? "Mobile number or email" : "Business email"}
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 size-4 text-[#81786C]" />
                        <Input
                          id="login-id"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          className="pl-10 border-[#E5DCCB] bg-[#FFFCF6] text-base sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="login-pw">Password</Label>
                        <button
                          type="button"
                          onClick={() =>
                            toast.info("Password reset link sent to your registered contact (demo).")
                          }
                          className="text-xs font-medium text-[#A77C4B] hover:underline"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-3.5 size-4 text-[#81786C]" />
                        <Input
                          id="login-pw"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 pr-10 border-[#E5DCCB] bg-[#FFFCF6] text-base sm:text-sm"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-3 text-[#81786C] hover:text-[#302B25]"
                        >
                          {showPassword ? (
                            <EyeOff className="size-4" />
                          ) : (
                            <Eye className="size-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                <label className="flex min-h-10 items-center gap-2 text-xs text-[#81786C] cursor-pointer">
                  <Checkbox
                    checked={rememberMe}
                    onCheckedChange={(v) => setRememberMe(Boolean(v))}
                  />
                  <span>Keep me signed in on this device</span>
                </label>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#609E31] text-white hover:bg-[#31310F]"
                >
                  {role === "customer"
                    ? t(language, "signInAsCustomer")
                    : role === "seller"
                    ? t(language, "signInAsSeller")
                    : t(language, "signInAsAdmin")}{" "}
                  <ArrowRight className="size-4" />
                </Button>
              </form>

              <p className="text-center text-xs text-[#5C5B44] pt-2 border-t border-[#C7B3A2]/50">
                {role === "seller" ? (
                  <>
                    {t(language, "newShopkeeperPrompt")}{" "}
                    <Link
                      href="/register?role=seller"
                      className="font-semibold text-[#609E31] hover:underline"
                    >
                      {t(language, "registerYourShopBtn")}
                    </Link>
                  </>
                ) : (
                  <>
                    {t(language, "newToNitya")}{" "}
                    <Link
                      href="/register"
                      className="font-semibold text-[#609E31] hover:underline"
                    >
                      {t(language, "registerCta")}
                    </Link>
                  </>
                )}
              </p>
            </CardContent>
          </div>
        </Card>
      </main>
    </div>
  );
}
