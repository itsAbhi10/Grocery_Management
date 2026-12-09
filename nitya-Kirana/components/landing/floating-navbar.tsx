"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LanguageToggle } from "@/components/language-toggle";
import { NityaLogo } from "@/components/parchi-logo";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export function FloatingNavbar({
  searchQuery,
  onSearchChange,
}: {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}) {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const landingCart = useParchiStore((s) => s.landingCart);
  const items = useParchiStore((s) => s.items);
  const updateLandingCartQty = useParchiStore((s) => s.updateLandingCartQty);
  const clearLandingCart = useParchiStore((s) => s.clearLandingCart);
  const loginRole = useParchiStore((s) => s.loginRole);

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const demoMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!demoMenuOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDemoMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (demoMenuOpen && demoMenuRef.current && !demoMenuRef.current.contains(e.target as Node)) {
        setDemoMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [demoMenuOpen, mobileMenuOpen]);

  const demoLinks = [
    { href: "/c", label: t(language, "roleCustomer"), onSelect: () => loginRole("customer") },
    { href: "/s", label: t(language, "roleShop"), onSelect: () => loginRole("shop") },
    { href: "/a", label: t(language, "roleAdmin"), onSelect: () => loginRole("admin") },
    { href: "/whatsapp-sim", label: t(language, "roleWhatsapp") },
  ];

  const cartEntries = Object.entries(landingCart).filter(([, qty]) => qty > 0);
  const totalCount = cartEntries.reduce((sum, [, qty]) => sum + qty, 0);
  const cartTotal = cartEntries.reduce((sum, [id, qty]) => {
    const item = items.find((i) => i.id === id);
    return sum + (item?.price ?? 0) * qty;
  }, 0);

  const navLinks = [
    { href: "#top", label: t(language, "navHome") },
    { href: "#featured", label: t(language, "navShop") },
    { href: "#categories", label: t(language, "navCategories") },
    { href: "#deals", label: t(language, "navDeals") },
    { href: "#why-us", label: t(language, "navAboutUs") },
  ];

  function handleCheckoutAsList() {
    const encoded = cartEntries.map(([id, qty]) => `${id}:${qty}`).join(",");
    setCartOpen(false);
    router.push(`/c/list/new${encoded ? `?items=${encoded}` : ""}`);
  }

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-3">
      <div className="flex items-center justify-between gap-2 sm:gap-3 rounded-[10px] border-2 border-ink bg-ink px-4 sm:px-5 py-2 text-canvas-cream">
        <NityaLogo href="/" variant="light" size="sm" />

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-10 items-center rounded-[8px] px-3.5 text-sm font-medium text-canvas-cream/90 hover:bg-primary hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {searchOpen ? (
            <div className="flex items-center gap-1 rounded-[8px] border border-border bg-surface-white px-3 text-ink">
              <Search className="size-4 text-primary" />
              <Input
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  const el = document.getElementById("featured");
                  if (el && e.target.value.length === 1) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder={t(language, "searchGroceries")}
                className="h-9 min-h-9 w-32 border-0 bg-transparent px-1 text-base text-ink focus-visible:ring-0 sm:w-48"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => {
                  setSearchOpen(false);
                  onSearchChange("");
                }}
                className="flex size-7 items-center justify-center rounded-[6px] hover:bg-mint-wash"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label={t(language, "searchGroceries")}
              onClick={() => setSearchOpen(true)}
              className="flex size-10 items-center justify-center rounded-[8px] text-canvas-cream hover:bg-white/10 transition-colors"
            >
              <Search className="size-4" />
            </button>
          )}

          {/* Cart Drawer */}
          <Sheet open={cartOpen} onOpenChange={setCartOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label={t(language, "openCart")}
                  className="relative flex size-10 items-center justify-center rounded-[8px] text-canvas-cream hover:bg-white/10 transition-colors"
                >
                  <ShoppingBag className="size-4" />
                  {totalCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-[4px] bg-accent-turmeric text-[10px] font-bold text-ink">
                      {totalCount}
                    </span>
                  )}
                </button>
              }
            />
            <SheetContent className="flex flex-col bg-canvas-cream">
              <SheetHeader>
                <SheetTitle className="font-display text-xl text-ink">
                  {t(language, "yourBasket")} ({totalCount})
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {cartEntries.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#C7B3A2] bg-[#FFFFFF] p-6 text-center space-y-2">
                    <ShoppingBag className="mx-auto size-8 text-[#B1B69E]" />
                    <p className="text-sm font-semibold text-[#31310F]">
                      {t(language, "emptyBasketTitle")}
                    </p>
                    <p className="text-xs text-[#5C5B44]">
                      {t(language, "emptyBasketDesc")}
                    </p>
                  </div>
                ) : (
                  cartEntries.map(([id, qty]) => {
                    const item = items.find((i) => i.id === id);
                    if (!item) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#C7B3A2] bg-[#FFFFFF] p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#31310F]">
                            {language === "hi" ? item.nameHi : item.name}
                          </p>
                          <p className="text-xs text-[#5C5B44]">
                            {item.packSize} | {formatINR(item.price, language)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name}`}
                            onClick={() => updateLandingCartQty(id, -1)}
                            className="flex size-8 items-center justify-center rounded-full border border-[#C7B3A2] hover:bg-[#DFD3B1]"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name}`}
                            onClick={() => updateLandingCartQty(id, 1)}
                            className="flex size-8 items-center justify-center rounded-full border border-[#C7B3A2] hover:bg-[#DFD3B1]"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {cartEntries.length > 0 && (
                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex items-center justify-between text-base font-bold text-ink">
                    <span>{t(language, "estimatedTotal")}</span>
                    <span className="text-primary">{formatINR(cartTotal, language)}</span>
                  </div>
                  <Button onClick={handleCheckoutAsList} className="w-full">
                    {t(language, "sendBasketToShop")}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearLandingCart}
                    className="w-full text-xs text-ink-muted"
                  >
                    <Trash2 className="size-3.5" /> {t(language, "clearBasket")}
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>

          <div ref={demoMenuRef} className="relative hidden sm:block">
            <button
              type="button"
              aria-expanded={demoMenuOpen}
              onClick={() => setDemoMenuOpen((v) => !v)}
              className="inline-flex min-h-10 items-center gap-1 rounded-[8px] border border-canvas-cream/30 px-3 text-xs font-semibold text-canvas-cream hover:bg-white/10 transition-colors"
            >
              <span>{t(language, "tryDemoBtn")}</span>
              <ChevronDown className="size-3.5" />
            </button>
            {demoMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-[10px] border-2 border-ink bg-surface-white p-1.5 text-ink shadow-md z-50">
                {demoLinks.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => {
                      d.onSelect?.();
                      setDemoMenuOpen(false);
                    }}
                    className="flex min-h-11 items-center rounded-[6px] px-3 text-xs font-semibold hover:bg-mint-wash"
                  >
                    {d.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <LanguageToggle variant="light" />

          <Link
            href="/login"
            className="hidden sm:inline-flex min-h-10 items-center rounded-[8px] border border-canvas-cream/40 bg-transparent px-4 text-xs font-semibold text-canvas-cream hover:bg-white/10 transition-colors"
          >
            {t(language, "login")}
          </Link>

          <Link
            href="/register"
            className="hidden sm:inline-flex min-h-10 items-center rounded-[8px] bg-primary px-4 text-xs font-semibold text-white hover:bg-accent-turmeric hover:text-ink transition-colors"
          >
            {t(language, "register")}
          </Link>

          <button
            type="button"
            aria-label={t(language, "toggleMenuAria")}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-[8px] text-canvas-cream hover:bg-white/10 lg:hidden"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          />
          <div className="relative z-40 mt-2 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-[10px] border-2 border-ink bg-surface-white p-3 shadow-lg lg:hidden space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-[8px] px-3 text-sm font-medium text-ink hover:bg-mint-wash"
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <p className="px-3 py-1 text-xs font-bold text-ink-muted">
                {t(language, "tryDemoBtn")}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {demoLinks.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => {
                      d.onSelect?.();
                      setMobileMenuOpen(false);
                    }}
                    className="flex min-h-11 items-center justify-center rounded-[8px] border border-border bg-canvas-cream px-3 text-xs font-semibold text-ink hover:bg-mint-wash"
                  >
                    {d.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-[8px] border-2 border-ink bg-surface-white text-sm font-semibold text-ink"
              >
                {t(language, "login")}
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-[8px] bg-primary text-sm font-semibold text-white"
              >
                {t(language, "register")}
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
