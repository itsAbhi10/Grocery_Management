"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FloatingNavbar } from "@/components/landing/floating-navbar";
import { LogoIntroOverlay } from "@/components/landing/logo-intro-overlay";
import {
  FEATURED_PRODUCTS,
  LANDING_CATEGORIES,
} from "@/components/landing/landing-data";
import { NityaLogo } from "@/components/parchi-logo";
import { ProductImageTile } from "@/components/product-image-tile";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export function LandingExperience() {
  const language = useParchiStore((s) => s.language);
  const addToLandingCart = useParchiStore((s) => s.addToLandingCart);
  const customerSessionActive = useParchiStore((s) => s.customerSessionActive);
  const shopSessionActive = useParchiStore((s) => s.shopSessionActive);
  const adminSessionActive = useParchiStore((s) => s.adminSessionActive);

  const dashboardHref = customerSessionActive
    ? "/c"
    : shopSessionActive
    ? "/s"
    : adminSessionActive
    ? "/a"
    : null;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [sampleSwapAccepted, setSampleSwapAccepted] = useState(true);
  const [, setRevealed] = useState(false);

  const sampleBillTotal = sampleSwapAccepted ? 982 : 552;

  const filteredProducts = FEATURED_PRODUCTS.filter((p) => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const qMatch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.nameHi.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return catMatch && qMatch;
  });

  function handleAdd(productId: string, name: string) {
    addToLandingCart(productId);
    toast.success(`${name} — ${t(language, "addToCart")}`);
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      toast.error(t(language, "invalidEmailToast"));
      return;
    }
    toast.success(t(language, "subscribedToast"));
    setNewsletterEmail("");
  }

  const categoryTabs = [
    { key: "All", label: language === "hi" ? "सभी" : "All" },
    { key: "Fruits", label: language === "hi" ? "फल" : "Fruits" },
    { key: "Vegetables", label: language === "hi" ? "सब्ज़ियाँ" : "Vegetables" },
    { key: "Dairy", label: language === "hi" ? "डेयरी" : "Dairy" },
    { key: "Grains", label: language === "hi" ? "अनाज" : "Grains" },
    { key: "Snacks", label: language === "hi" ? "स्नैक्स" : "Snacks" },
  ];

  return (
    <div id="top" className="min-h-dvh w-full bg-canvas-cream text-ink overflow-x-hidden">
      <LogoIntroOverlay onRevealReady={() => setRevealed(true)} />
      <FloatingNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* 1. HERO SECTION — Dukaan Signboard & Interactive Bill Preview */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 pt-8 md:pb-20 md:pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Badge variant="sticker">
              {language === "hi" ? BRAND.neighbourhoodHi : BRAND.neighbourhood}
            </Badge>

            <h1 className="font-display text-3xl font-bold leading-[1.15] text-ink sm:text-5xl">
              {t(language, "heroTitlePrefix")} {t(language, "heroTitleHighlight")}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {t(language, "heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/c/list/new"
                className="inline-flex min-h-12 items-center justify-center rounded-[8px] bg-primary px-6 text-base font-semibold text-white hover:bg-ink transition-colors"
              >
                {t(language, "shopNow")}
              </Link>
              <a
                href="#featured"
                className="inline-flex min-h-12 items-center justify-center rounded-[8px] border-2 border-ink bg-surface-white px-6 text-base font-semibold text-ink hover:bg-mint-wash transition-colors"
              >
                {t(language, "exploreCategories")}
              </a>
              {dashboardHref && (
                <Link
                  href={dashboardHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-[8px] bg-ink px-6 text-base font-semibold text-canvas-cream hover:bg-primary transition-colors"
                >
                  {t(language, "continueDashboard")}
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="size-4 text-primary" /> {t(language, "verifiedLocalShopsCount")}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="size-4 text-primary" /> {t(language, "dailyStaplesCount")}
              </span>
              <Link
                href="/c"
                className="font-semibold text-primary underline underline-offset-4 hover:text-ink"
              >
                {t(language, "openDashboardLink")}
              </Link>
            </div>
          </div>

          {/* Right Column: Real Shop Photo + Interactive Sample Bill (Signature Element) */}
          <div className="space-y-4 lg:col-span-6">
            <div className="signboard-band overflow-hidden bg-surface-white">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-ink px-4 py-3 text-canvas-cream">
                <div>
                  <p className="font-display text-base font-bold">
                    {language === "hi" ? "शर्मा जनरल स्टोर" : "Sharma General Store"}
                  </p>
                  <p className="text-xs text-canvas-cream/80">
                    {language === "hi" ? "नमूना बिल #1042" : "Sample bill #1042"}
                  </p>
                </div>
                <Badge variant="sticker">
                  {language === "hi" ? `कुल ${formatINR(sampleBillTotal, "hi")}` : `Total ${formatINR(sampleBillTotal, "en")}`}
                </Badge>
              </div>

              <div className="divide-y divide-border px-4 text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="font-semibold text-ink">
                      {language === "hi" ? "टाटा संपन्न तूर दाल (1 kg)" : "Tata Sampann Toor Dal (1 kg)"}
                    </p>
                    <p className="text-xs text-ink-muted">{language === "hi" ? "मात्रा: 2" : "Qty: 2"}</p>
                  </div>
                  <span className="font-semibold tabular-nums text-ink">{formatINR(390, language)}</span>
                </div>

                <div className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="font-semibold text-ink">
                      {language === "hi" ? "फॉर्च्यून सनलाइट तेल (1 L)" : "Fortune Sunlite Oil (1 L)"}
                    </p>
                    <p className="text-xs text-ink-muted">{language === "hi" ? "मात्रा: 1" : "Qty: 1"}</p>
                  </div>
                  <span className="font-semibold tabular-nums text-ink">{formatINR(142, language)}</span>
                </div>

                <div className="py-3 bg-mint-wash/50 -mx-4 px-4 space-y-2 transition-colors motion-reduce:transition-none">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <Badge variant="sticker" className="mb-1">
                        {language === "hi" ? "बदलाव सुझाव" : "Swap proposed"}
                      </Badge>
                      <p className="font-semibold text-ink">
                        {language === "hi"
                          ? "आशीर्वाद आटा 10 kg के बदले फॉर्च्यून चक्की आटा 10 kg"
                          : "Aashirvaad 10 kg out of stock — Fortune Chakki Atta 10 kg"}
                      </p>
                    </div>
                    <span className="font-semibold tabular-nums text-ink">
                      {sampleSwapAccepted ? formatINR(430, language) : formatINR(0, language)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="xs"
                      variant={sampleSwapAccepted ? "default" : "outline"}
                      onClick={() => setSampleSwapAccepted(true)}
                    >
                      {t(language, "acceptSwap")}
                    </Button>
                    <Button
                      type="button"
                      size="xs"
                      variant={!sampleSwapAccepted ? "destructive" : "outline"}
                      onClick={() => setSampleSwapAccepted(false)}
                    >
                      {language === "hi" ? "छोड़ें" : "Skip"}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 text-xs text-ink-muted">
                  <span>{t(language, "deliveryFee")}</span>
                  <span className="tabular-nums">{formatINR(20, language)}</span>
                </div>
              </div>
            </div>

            <ProductImageTile
              slug="kirana-hero"
              fallbackLabel={language === "hi" ? BRAND.nameHi : BRAND.name}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-44 w-full rounded-[10px] border border-border"
            />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES SECTION */}
      <section id="categories" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-primary">{t(language, "aislesLabel")}</p>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {t(language, "shopByCategory")}
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">{t(language, "categorySubtitle")}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {LANDING_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="block rounded-[10px] border border-border bg-surface-white p-4 hover:border-ink transition-colors"
            >
              <ProductImageTile
                slug={cat.imageSlug}
                fallbackLabel={language === "hi" ? cat.titleHi : cat.title}
                sizes="(max-width: 768px) 50vw, 15vw"
                className="mb-3 h-24 w-full rounded-[8px]"
              />
              <h3 className="font-display text-sm font-bold text-ink">
                {language === "hi" ? cat.titleHi : cat.title}
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                {language === "hi" ? cat.descriptionHi : cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section id="featured" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-primary">{t(language, "handpickedStaples")}</p>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {t(language, "featuredProducts")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`min-h-10 rounded-[8px] px-4 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-white"
                      : "border border-border bg-surface-white text-ink hover:bg-mint-wash"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[10px] border border-dashed border-border bg-surface-white p-10 text-center space-y-2">
            <p className="font-display text-lg font-bold text-ink">
              {t(language, "noMatchingProducts")}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
            >
              {t(language, "resetFilters")}
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((p) => {
              const title = language === "hi" ? p.nameHi : p.name;
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-[10px] border border-border bg-surface-white p-4"
                >
                  <div>
                    <div className="relative mb-3 overflow-hidden rounded-[8px]">
                      <ProductImageTile
                        slug={p.imageSlug}
                        fallbackLabel={title}
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="h-40 w-full"
                      />
                      {p.discountLabel && (
                        <Badge variant="destructive" className="absolute left-2.5 top-2.5">
                          {p.discountLabel}
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-display text-base font-bold text-ink">{title}</h3>
                    <p className="text-xs text-ink-muted">{p.packSize}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-border">
                    <div>
                      <span className="font-display text-lg font-bold tabular-nums text-ink">
                        {formatINR(p.price, language)}
                      </span>
                      {p.originalPrice > p.price && (
                        <span className="ml-2 text-xs text-ink-muted line-through tabular-nums">
                          {formatINR(p.originalPrice, language)}
                        </span>
                      )}
                    </div>
                    <Button size="sm" onClick={() => handleAdd(p.itemId, title)}>
                      <Plus className="size-3.5" /> {t(language, "add")}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. MONTHLY REPEAT SIGNBOARD BAND */}
      <section id="deals" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8">
        <div className="signboard-band bg-mint-wash p-6 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <Badge variant="sticker">{t(language, "promoBadge")}</Badge>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
                {t(language, "promoTitle")}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-ink sm:text-base">
                {t(language, "promoDesc")}
              </p>
              <Link
                href="/c/list/new"
                className="inline-flex min-h-11 items-center rounded-[8px] bg-primary px-6 text-sm font-semibold text-white hover:bg-ink transition-colors"
              >
                {t(language, "exploreOffers")}
              </Link>
            </div>
            <div className="lg:col-span-4">
              <ProductImageTile
                slug="shop-sharma"
                fallbackLabel={language === "hi" ? "शर्मा जनरल स्टोर" : "Sharma General Store"}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="h-44 w-full rounded-[8px] border border-ink/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE NITYA */}
      <section id="why-us" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold text-primary">{t(language, "whyUsLabel")}</p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t(language, "whyUsTitle")}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: t(language, "why1Title"), desc: t(language, "why1Desc") },
            { icon: Clock, title: t(language, "why2Title"), desc: t(language, "why2Desc") },
            { icon: Star, title: t(language, "why3Title"), desc: t(language, "why3Desc") },
            { icon: MessageCircle, title: t(language, "why4Title"), desc: t(language, "why4Desc") },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[10px] border border-border bg-surface-white p-5 space-y-2.5"
              >
                <div className="flex size-10 items-center justify-center rounded-[8px] bg-mint-wash text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="w-full bg-ink px-4 sm:px-6 lg:px-10 xl:px-14 pt-12 pb-8 text-canvas-cream">
        <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-4">
            <NityaLogo href="/" variant="light" size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-canvas-cream/80">
              {language === "hi" ? BRAND.taglineHi : BRAND.tagline}
            </p>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-display text-sm font-bold text-accent-turmeric">
              {t(language, "quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-canvas-cream/85">
              <li><Link href="/c" className="hover:text-white">{t(language, "roleCustomer")}</Link></li>
              <li><Link href="/s" className="hover:text-white">{t(language, "roleShop")}</Link></li>
              <li><Link href="/a" className="hover:text-white">{t(language, "roleAdmin")}</Link></li>
              <li><Link href="/whatsapp-sim" className="hover:text-white">{t(language, "roleWhatsapp")}</Link></li>
              <li><Link href="/styleguide" className="hover:text-white">Styleguide</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-display text-sm font-bold text-accent-turmeric">
              {t(language, "categoriesHeading")}
            </h3>
            <ul className="space-y-2 text-sm text-canvas-cream/85">
              {LANDING_CATEGORIES.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={c.href} className="hover:text-white">
                    {language === "hi" ? c.titleHi : c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-4">
            <h3 className="font-display text-sm font-bold text-accent-turmeric">
              {t(language, "newsletterHeading")}
            </h3>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t(language, "enterEmail")}
                aria-label={t(language, "enterEmail")}
              />
              <Button type="submit" variant="turmeric">
                {t(language, "join")}
              </Button>
            </form>
            <div className="space-y-1.5 text-xs text-canvas-cream/80">
              <p className="inline-flex items-center gap-2">
                <MapPin className="size-3.5 text-accent-turmeric" />{" "}
                {language === "hi" ? BRAND.neighbourhoodHi : BRAND.neighbourhood}
              </p>
              <p className="inline-flex items-center gap-2 ml-4">
                <Phone className="size-3.5 text-accent-turmeric" /> +91 98101 00000
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-3.5 text-accent-turmeric" /> hello@nitya.demo
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-2 text-xs text-canvas-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {language === "hi" ? BRAND.nameHi : BRAND.name} {t(language, "footerRights")}</p>
          <p className="inline-flex items-center gap-1.5">
            <ShoppingBag className="size-3.5 text-accent-turmeric" />{" "}
            {language === "hi" ? BRAND.taglineHi : BRAND.tagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
