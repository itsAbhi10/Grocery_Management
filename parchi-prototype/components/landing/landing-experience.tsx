"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  Globe,
  Leaf,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FloatingNavbar } from "@/components/landing/floating-navbar";
import { LogoIntroOverlay } from "@/components/landing/logo-intro-overlay";
import { ProductImageTile } from "@/components/product-image-tile";
import {
  FEATURED_PRODUCTS,
  LANDING_CATEGORIES,
} from "@/components/landing/landing-data";
import { NityaLogo } from "@/components/parchi-logo";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const Hero3DScene = dynamic(
  () =>
    import("@/components/landing/hero-3d-scene").then((m) => m.Hero3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[440px] w-full items-center justify-center rounded-3xl bg-[#DFD3B1]/50">
        <div className="size-10 animate-spin rounded-full border-4 border-[#609E31] border-t-transparent" />
      </div>
    ),
  }
);

const Promo3DBag = dynamic(
  () => import("@/components/landing/promo-3d-bag").then((m) => m.Promo3DBag),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] w-full items-center justify-center rounded-3xl bg-[#31310F]/10">
        <div className="size-8 animate-spin rounded-full border-4 border-[#31310F] border-t-transparent" />
      </div>
    ),
  }
);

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
  const [revealed, setRevealed] = useState(false);

  const handleRevealReady = useCallback(() => {
    setRevealed(true);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const card1X = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const card1Y = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const card2X = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const card2Y = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  function handleHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  const filteredProducts = FEATURED_PRODUCTS.filter((p) => {
    const catOk = activeCategory === "All" || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const qOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.nameHi.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) {
      toast.error(t(language, "invalidEmailToast"));
      return;
    }
    toast.success(t(language, "subscribedToast"));
    setNewsletterEmail("");
  }

  const whyUs = [
    { title: t(language, "why1Title"), desc: t(language, "why1Desc"), icon: Leaf },
    { title: t(language, "why2Title"), desc: t(language, "why2Desc"), icon: Truck },
    { title: t(language, "why3Title"), desc: t(language, "why3Desc"), icon: BadgePercent },
    { title: t(language, "why4Title"), desc: t(language, "why4Desc"), icon: Lock },
  ];

  const steps = [
    { num: "01", title: t(language, "step1Title"), desc: t(language, "step1Desc"), slug: "cat-vegetables" },
    { num: "02", title: t(language, "step2Title"), desc: t(language, "step2Desc"), slug: "cat-rice-grains" },
    { num: "03", title: t(language, "step3Title"), desc: t(language, "step3Desc"), slug: "kirana-hero" },
  ];

  const catFilters = [
    { key: "All", label: language === "hi" ? "सभी" : "All" },
    { key: "Dairy Products", label: language === "hi" ? "डेयरी" : "Dairy Products" },
    { key: "Bakery", label: language === "hi" ? "बेकरी" : "Bakery" },
    { key: "Beverages", label: language === "hi" ? "पेय पदार्थ" : "Beverages" },
    { key: "Snacks", label: language === "hi" ? "स्नैक्स" : "Snacks" },
  ];

  return (
    <div id="top" className="min-h-screen w-full bg-[#F1EEEA] text-[#31310F] overflow-x-hidden">
      <LogoIntroOverlay onRevealReady={handleRevealReady} />
      <FloatingNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* 1. HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-16 pt-8 md:pb-24 md:pt-12"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 right-0 size-96 rounded-full bg-[#DFD3B1]/60 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-20 size-80 rounded-full bg-[#BFAE56]/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C7B3A2] bg-[#DFD3B1] px-4 py-1.5 text-xs font-semibold text-[#31310F]">
              <Sparkles className="size-3.5 text-[#C74B13]" />
              <span>
                {language === "hi"
                  ? `${BRAND.taglineHi} · ${BRAND.neighbourhoodHi}`
                  : `${BRAND.tagline} · ${BRAND.neighbourhood}`}
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#31310F] sm:text-5xl lg:text-6xl xl:text-7xl">
              {t(language, "heroTitlePrefix")}{" "}
              <span className="text-[#609E31]">{t(language, "heroTitleHighlight")}</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5C5B44] sm:text-lg">
              {t(language, "heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#featured"
                className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#609E31] px-8 text-base font-semibold text-white shadow-lg shadow-[#609E31]/20 hover:bg-[#31310F] active:scale-95 transition-all"
              >
                {t(language, "shopNow")} <ArrowRight className="size-4" />
              </a>
              <a
                href="#categories"
                className="inline-flex min-h-13 items-center gap-2 rounded-full border border-[#C7B3A2] bg-[#FFFFFF] px-8 text-base font-semibold text-[#31310F] hover:bg-[#DFD3B1] active:scale-95 transition-all"
              >
                {t(language, "exploreCategories")}
              </a>
              {dashboardHref && (
                <Link
                  href={dashboardHref}
                  className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#31310F] px-7 text-base font-semibold text-[#F1EEEA] hover:bg-[#609E31] active:scale-95 transition-all"
                >
                  {t(language, "continueDashboard")} <ArrowRight className="size-4" />
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-[#5C5B44]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="size-4 text-[#609E31]" /> {t(language, "verifiedLocalShopsCount")}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="size-4 text-[#609E31]" /> {t(language, "dailyStaplesCount")}
              </span>
              <Link
                href="/c"
                className="font-semibold text-[#609E31] underline underline-offset-4 hover:text-[#31310F]"
              >
                {t(language, "openDashboardLink")}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="hidden md:block">
              <Hero3DScene />
            </div>

            <ProductImageTile
              slug="kirana-hero"
              fallbackLabel={language === "hi" ? BRAND.nameHi : BRAND.name}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="md:hidden h-56 w-full rounded-3xl"
            />

            <motion.div
              style={{ x: card1X, y: card1Y }}
              className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#C7B3A2] bg-[#FFFFFF]/95 p-3 shadow-lg backdrop-blur-md absolute left-2 top-8 z-10"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#DFD3B1] text-2xl">
                🍎
              </div>
              <div>
                <p className="text-xs font-bold text-[#31310F]">
                  {language === "hi" ? "शिमला लाल सेब" : "Shimla Red Apples"}
                </p>
                <p className="text-xs font-semibold text-[#609E31]">
                  {formatINR(180, language)}{" "}
                  <span className="text-[#5C5B44] font-normal">/ kg</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: card2X, y: card2Y }}
              className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#C7B3A2] bg-[#FFFFFF]/95 p-3 shadow-lg backdrop-blur-md absolute right-2 bottom-10 z-10"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#DFD3B1] text-2xl">
                🥛
              </div>
              <div>
                <p className="text-xs font-bold text-[#31310F]">
                  {language === "hi" ? "अमूल ताज़ा दूध" : "Amul Taaza Milk"}
                </p>
                <p className="text-xs font-semibold text-[#609E31]">
                  {formatINR(56, language)}{" "}
                  <span className="text-[#5C5B44] font-normal">/ 1 L</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES SECTION */}
      <section id="categories" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#609E31]">
              {t(language, "aislesLabel")}
            </span>
            <h2 className="font-display text-3xl font-bold text-[#31310F] sm:text-4xl">
              {t(language, "shopByCategory")}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C5B44]">{t(language, "categorySubtitle")}</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {LANDING_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group"
            >
              <Link
                href={cat.href}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#C7B3A2] bg-[#FFFFFF] p-5 shadow-sm transition-shadow group-hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-2">
                  <ProductImageTile
                    slug={cat.imageSlug}
                    fallbackLabel={language === "hi" ? cat.titleHi : cat.title}
                    className="size-16 rounded-2xl shrink-0"
                  />
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#DFD3B1] text-[#31310F] opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowRight className="size-4" />
                  </span>
                </div>

                <div className="mt-5 space-y-1">
                  <h3 className="font-display text-base font-bold text-[#31310F]">
                    {language === "hi" ? cat.titleHi : cat.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5C5B44]">
                    {language === "hi" ? cat.descriptionHi : cat.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section id="featured" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-14 md:py-20">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#609E31]">
              {t(language, "handpickedStaples")}
            </span>
            <h2 className="font-display text-3xl font-bold text-[#31310F] sm:text-4xl">
              {t(language, "featuredProducts")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {catFilters.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`min-h-9 rounded-full px-4 text-xs font-semibold transition-all ${
                  activeCategory === cat.key
                    ? "bg-[#609E31] text-white shadow-sm"
                    : "bg-[#FFFFFF] text-[#31310F] border border-[#C7B3A2] hover:bg-[#DFD3B1]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#C7B3A2] bg-[#FFFFFF] p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold">{t(language, "noMatchingProducts")}</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              {t(language, "resetFilters")}
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const displayName = language === "hi" ? product.nameHi : product.name;
              const displayCat = language === "hi" ? product.categoryHi : product.category;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col justify-between rounded-3xl border border-[#C7B3A2] bg-[#FFFFFF] p-4 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div>
                    <div className="relative flex h-44 items-center justify-center rounded-2xl bg-[#F1EEEA] overflow-hidden">
                      <ProductImageTile
                        slug={product.imageSlug}
                        fallbackLabel={displayName}
                        className="h-full w-full rounded-2xl"
                      />
                      <Badge className="absolute left-3 top-3 rounded-full bg-[#C74B13] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {product.discountLabel}
                      </Badge>
                      <div className="flex items-center gap-1 rounded-full bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#31310F] absolute right-3 top-3 border border-[#C7B3A2]/50">
                        <Star className="size-3 fill-[#BFAE56] text-[#BFAE56]" />
                        {product.rating}
                      </div>
                    </div>

                    <div className="mt-4 space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5C5B44]">
                        {displayCat} · {product.packSize}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#31310F] line-clamp-2">
                        {displayName}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-[#C7B3A2]/50">
                    <div>
                      <p className="font-display text-xl font-extrabold text-[#31310F]">
                        {formatINR(product.price, language)}
                      </p>
                      <p className="text-xs text-[#5C5B44] line-through">
                        {formatINR(product.originalPrice, language)}
                      </p>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => {
                        addToLandingCart(product.itemId);
                        toast.success(`${displayName} — ${t(language, "addToCart")}`);
                      }}
                      className="bg-[#609E31] text-white hover:bg-[#31310F]"
                    >
                      <Plus className="size-3.5" /> {t(language, "addToCart")}
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. PROMOTIONAL BANNER */}
      <section id="deals" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-10">
        <div className="relative overflow-hidden rounded-[32px] border border-[#C7B3A2] bg-[#DFD3B1] px-6 py-10 text-[#31310F] shadow-md md:px-12 md:py-14">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <Badge className="rounded-full bg-[#BFAE56] px-3.5 py-1 text-xs font-bold text-[#31310F]">
                {t(language, "promoBadge")}
              </Badge>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-[#31310F] sm:text-5xl">
                {t(language, "promoTitle")}
              </h2>
              <p className="max-w-md text-base text-[#31310F]/85">
                {t(language, "promoDesc")}
              </p>
              <div className="pt-2">
                <Link
                  href="/c"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#609E31] px-7 text-sm font-bold text-white shadow-md hover:bg-[#31310F] active:scale-95 transition-all"
                >
                  {t(language, "exploreOffers")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="hidden md:block">
                <Promo3DBag />
              </div>
              <ProductImageTile
                slug="kirana-hero"
                fallbackLabel={t(language, "promoTitle")}
                className="md:hidden h-44 w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section id="why-us" className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-16 md:py-20">
        <div className="mb-10 text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#609E31]">
            {t(language, "whyUsLabel")}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#31310F] sm:text-4xl">
            {t(language, "whyUsTitle")}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-3xl border border-[#C7B3A2] bg-[#FFFFFF] p-6 shadow-sm space-y-4"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#DFD3B1] text-[#31310F]">
                  <Icon className="size-7 text-[#609E31]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#31310F]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C5B44]">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="w-full bg-[#DFD3B1]/55 border-y border-[#C7B3A2] py-16 md:py-20 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-12 text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#609E31]">
            {t(language, "howItWorksLabel")}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#31310F] sm:text-4xl">
            {t(language, "howItWorksTitle")}
          </h2>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-[#C7B3A2]"
          />

          {steps.map((st, idx) => (
            <motion.div
              key={st.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="relative flex flex-col items-center text-center space-y-3"
            >
              <div className="relative z-10 flex size-24 items-center justify-center rounded-3xl border border-[#C7B3A2] bg-[#FFFFFF] shadow-md">
                <ProductImageTile
                  slug={st.slug}
                  fallbackLabel={st.title}
                  className="size-20 rounded-2xl"
                />
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-[#609E31] text-xs font-bold text-white">
                  {st.num}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#31310F]">
                {st.title}
              </h3>
              <p className="max-w-xs text-sm text-[#5C5B44]">{st.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="w-full bg-[#31310F] text-[#F1EEEA] pt-14 pb-8 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-10 pb-10 border-b border-[#C7B3A2]/25 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <NityaLogo href="/" variant="light" size="md" />
            <p className="text-sm leading-relaxed text-[#F1EEEA]/80">
              {language === "hi" ? BRAND.taglineHi : BRAND.tagline}.{" "}
              {t(language, "payAfterApproval")}
            </p>
            <div className="flex gap-2.5">
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social media"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-[#B1B69E] hover:bg-[#609E31] hover:text-white transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#BFAE56]">
              {t(language, "quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-[#F1EEEA]/80">
              <li><Link href="/c" className="hover:text-white">{t(language, "roleCustomer")}</Link></li>
              <li><Link href="/s" className="hover:text-white">{t(language, "roleShop")}</Link></li>
              <li><Link href="/a" className="hover:text-white">{t(language, "roleAdmin")}</Link></li>
              <li><Link href="/whatsapp-sim" className="hover:text-white">{t(language, "roleWhatsapp")}</Link></li>
              <li><Link href="/styleguide" className="hover:text-white">Styleguide</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#BFAE56]">
              {t(language, "categoriesHeading")}
            </h3>
            <ul className="space-y-2 text-sm text-[#F1EEEA]/80">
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
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#BFAE56]">
              {t(language, "newsletterHeading")}
            </h3>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t(language, "enterEmail")}
                aria-label={t(language, "enterEmail")}
                className="bg-[#FFFFFF] border-[#C7B3A2] text-[#31310F] placeholder:text-[#5C5B44]"
              />
              <Button type="submit" className="bg-[#609E31] text-white hover:bg-[#BFAE56] hover:text-[#31310F]">
                {t(language, "join")}
              </Button>
            </form>
            <div className="space-y-1.5 text-xs text-[#F1EEEA]/80">
              <p className="inline-flex items-center gap-2">
                <MapPin className="size-3.5 text-[#B1B69E]" />{" "}
                {language === "hi" ? BRAND.neighbourhoodHi : BRAND.neighbourhood}
              </p>
              <p className="inline-flex items-center gap-2 ml-4">
                <Phone className="size-3.5 text-[#B1B69E]" /> +91 98101 00000
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-3.5 text-[#B1B69E]" /> hello@nitya.demo
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-2 text-xs text-[#B1B69E] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {language === "hi" ? BRAND.nameHi : BRAND.name}. {t(language, "footerRights")}</p>
          <p className="inline-flex items-center gap-1">
            <ShoppingBag className="size-3.5 text-[#609E31]" />{" "}
            {language === "hi" ? BRAND.taglineHi : BRAND.tagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
