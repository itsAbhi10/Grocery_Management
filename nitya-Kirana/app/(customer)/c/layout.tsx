"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ClipboardList,
  Home,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  User,
} from "lucide-react";
import { BackButton } from "@/components/back-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const items = useParchiStore((s) => s.items);
  const landingCart = useParchiStore((s) => s.landingCart);
  const updateLandingCartQty = useParchiStore((s) => s.updateLandingCartQty);
  const clearLandingCart = useParchiStore((s) => s.clearLandingCart);
  const customerSessionActive = useParchiStore((s) => s.customerSessionActive);
  const supportTickets = useParchiStore((s) => s.supportTickets);

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (!customerSessionActive && pathname !== "/c/login") {
      router.replace("/c/login");
    }
  }, [customerSessionActive, pathname, router]);

  const customer =
    customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const hasUnreadSupport = supportTickets.some(
    (tk) => tk.customerId === customer?.id && tk.unreadByCustomer
  );
  const defaultAddr =
    customer?.addresses.find((a) => a.isDefault) ?? customer?.addresses[0];

  const cartEntries = Object.entries(landingCart).filter(([, qty]) => qty > 0);
  const cartCount = cartEntries.reduce((s, [, q]) => s + q, 0);
  const cartTotal = cartEntries.reduce((sum, [id, qty]) => {
    const item = items.find((i) => i.id === id);
    return sum + (item?.price ?? 0) * qty;
  }, 0);

  function handleSendCartAsList() {
    const encoded = cartEntries.map(([id, qty]) => `${id}:${qty}`).join(",");
    setCartOpen(false);
    router.push(`/c/list/new${encoded ? `?items=${encoded}` : ""}`);
  }

  // Exact 5 mobile bottom tabs per Request 2: Home, Shops, Lists, Orders, Profile
  const bottomNav = [
    {
      href: "/c",
      label: t(language, "navHome"),
      icon: Home,
      match: (p: string) => p === "/c",
    },
    {
      href: "/c#shops",
      label: t(language, "navShops"),
      icon: Store,
      match: (p: string) => p.startsWith("/c/shops"),
    },
    {
      href: "/c/lists",
      label: t(language, "navLists"),
      icon: ClipboardList,
      match: (p: string) => p.startsWith("/c/lists") || p.startsWith("/c/list"),
    },
    {
      href: "/c/orders",
      label: t(language, "navOrders"),
      icon: Package,
      match: (p: string) =>
        p.startsWith("/c/orders") ||
        p.startsWith("/c/requests") ||
        p.startsWith("/c/pay"),
    },
    {
      href: "/c/account",
      label: t(language, "navProfile"),
      icon: User,
      match: (p: string) =>
        p.startsWith("/c/account") ||
        p.startsWith("/c/profile") ||
        p.startsWith("/c/wishlist") ||
        p.startsWith("/c/perks") ||
        p.startsWith("/c/help"),
    },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-canvas-cream text-ink pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-8 overflow-x-hidden">
      {/* Sticky Top Bar: location, cart, profile */}
      <header className="sticky top-0 z-30 border-b border-border bg-ink text-canvas-cream">
        <div className="flex w-full items-center justify-between gap-2 px-3 sm:px-6 lg:px-10 xl:px-14 py-2">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <Link
              href="/c/account/addresses"
              className="inline-flex min-h-10 items-center gap-1 rounded-[8px] border border-white/15 bg-white/10 px-2.5 sm:px-3 text-xs font-medium text-canvas-cream hover:bg-white/20 truncate max-w-[160px] sm:max-w-xs"
            >
              <MapPin className="size-3.5 text-accent-turmeric shrink-0" />
              <span className="truncate">
                {defaultAddr?.society ?? "Shastri Nagar"}
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/c/orders"
              className="hidden md:inline-flex min-h-10 items-center rounded-full px-3 text-xs font-medium text-canvas-cream/85 hover:bg-white/10 hover:text-white"
            >
              {t(language, "navOrders")}
            </Link>
            <Link
              href="/c/lists"
              className="hidden md:inline-flex min-h-10 items-center rounded-full px-3 text-xs font-medium text-canvas-cream/85 hover:bg-white/10 hover:text-white"
            >
              {t(language, "navMonthlyLists")}
            </Link>

            {/* Bottom-sheet Cart Trigger */}
            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    aria-label={t(language, "openCart")}
                    className="relative inline-flex size-11 items-center justify-center rounded-full bg-primary text-white hover:bg-accent-turmeric hover:text-ink"
                  >
                    <ShoppingBag className="size-4" />
                    {cartCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
                        {cartCount}
                      </span>
                    )}
                  </button>
                }
              />
              <SheetContent side="bottom" className="max-h-[85vh] rounded-t-3xl bg-canvas-cream flex flex-col">
                <SheetHeader>
                  <SheetTitle className="font-display text-xl text-ink">
                    {t(language, "yourBasket")} ({cartCount})
                  </SheetTitle>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
                  {cartEntries.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-surface-white p-6 text-center space-y-2">
                      <ShoppingBag className="mx-auto size-8 text-ink-muted" />
                      <p className="text-sm font-semibold text-ink">
                        {t(language, "emptyBasketTitle")}
                      </p>
                      <p className="text-xs text-ink-muted">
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
                          className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-surface-white p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {language === "hi" ? item.nameHi : item.name}
                            </p>
                            <p className="text-xs text-ink-muted">
                              {item.packSize} | {formatINR(item.price, language)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => updateLandingCartQty(id, -1)}
                              className="flex size-10 items-center justify-center rounded-full border border-border hover:bg-mint-wash"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => updateLandingCartQty(id, 1)}
                              className="flex size-10 items-center justify-center rounded-full border border-border hover:bg-mint-wash"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {cartEntries.length > 0 && (
                  <div className="border-t border-border pt-3 pb-[env(safe-area-inset-bottom)] space-y-2.5">
                    <div className="flex items-center justify-between text-base font-bold text-ink">
                      <span>{t(language, "estimatedTotal")}</span>
                      <span className="text-primary">
                        {formatINR(cartTotal, language)}
                      </span>
                    </div>
                    <Button
                      onClick={handleSendCartAsList}
                      className="w-full bg-primary text-white hover:bg-ink"
                    >
                      {t(language, "sendBasketToShop")} <ArrowRight className="size-4" />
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

            <Link
              href="/c/account"
              aria-label={t(language, "navProfile")}
              className="relative inline-flex size-11 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-canvas-cream hover:bg-white/20"
            >
              <User className="size-4" />
              {hasUnreadSupport && (
                <span
                  aria-label={t(language, "unreadReplyBadge")}
                  className="absolute right-1.5 top-1.5 size-2.5 rounded-full bg-accent-turmeric"
                />
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="w-full flex-1 px-3 sm:px-6 lg:px-10 xl:px-14 py-5">
        {pathname !== "/c" && (
          <div className="mb-4">
            <BackButton />
          </div>
        )}
        {children}
      </main>

      {/* Mobile Fixed Bottom Navigation (Home, Shops, Lists, Orders, Profile) with safe-area */}
      <nav
        aria-label="Mobile customer navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-surface-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {bottomNav.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium transition-colors",
                  active
                    ? "text-primary font-semibold"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <Icon className={cn("size-5", active && "stroke-[2.4]")} />
                <span className="truncate max-w-full">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
