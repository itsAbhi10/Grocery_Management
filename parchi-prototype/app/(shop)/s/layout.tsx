"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  PackageCheck,
  Boxes,
  Users,
  AlertCircle,
  AlertTriangle,
  Wallet,
  Settings,
  MoreHorizontal,
} from "lucide-react";
import { BackButton } from "@/components/back-button";
import { LogoutButton } from "@/components/logout-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const shops = useParchiStore((s) => s.shops);
  const shopSessionActive = useParchiStore((s) => s.shopSessionActive);
  const activeShop = shops.find((s) => s.id === activeShopId) ?? shops[0];
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    if (!shopSessionActive) {
      router.replace("/login");
    }
  }, [shopSessionActive, router]);

  const navItems = [
    { href: "/s", label: t(language, "navDashboard"), icon: LayoutDashboard, exact: true },
    { href: "/s/requests", label: t(language, "navRequests"), icon: Inbox },
    { href: "/s/orders", label: t(language, "navOrders"), icon: PackageCheck },
    { href: "/s/catalogue", label: t(language, "navCatalogue"), icon: Boxes },
    { href: "/s/customers", label: t(language, "navCustomers"), icon: Users },
    { href: "/s/claims", label: t(language, "navClaims"), icon: AlertCircle },
    { href: "/s/payouts", label: t(language, "navPayouts"), icon: Wallet },
    { href: "/s/settings", label: t(language, "navSettings"), icon: Settings },
  ];

  const mobileTabs = [
    { href: "/s", label: t(language, "navHome"), icon: LayoutDashboard, exact: true },
    { href: "/s/requests", label: t(language, "navRequests"), icon: Inbox },
    { href: "/s/orders", label: t(language, "navOrders"), icon: PackageCheck },
    { href: "/s/catalogue", label: t(language, "navCatalogue"), icon: Boxes },
  ];

  const moreItems = navItems.slice(4);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F1EEEA] text-[#31310F] pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0 overflow-x-hidden">
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Desktop/Tablet Sidebar (>= 768px only) */}
        <aside className="hidden md:flex w-64 shrink-0 bg-[#31310F] text-[#F1EEEA] md:min-h-[calc(100dvh-57px)] flex-col justify-between">
          <div>
            {activeShop && (
              <div className="border-b border-white/15 px-4 py-3.5 text-xs">
                <p className="font-semibold text-white truncate">
                  {language === "hi" ? (activeShop.nameHi ?? activeShop.name) : activeShop.name}
                </p>
                <p className="text-white/70">
                  {statusLabel(activeShop.status, language)}
                </p>
              </div>
            )}

            <nav aria-label="Shopkeeper navigation" className="flex flex-col gap-1 p-3">
              {navItems.map((item) => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#609E31] text-white font-semibold"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-white/15 p-3">
            <LogoutButton
              role="shop"
              variant="ghost"
              className="w-full justify-start text-white hover:bg-white/10 hover:text-white"
            />
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-3 sm:p-4 md:p-6 overflow-x-hidden">
          {activeShop?.status === "suspended" && (
            <div
              role="status"
              className="mb-4 flex items-center gap-2.5 rounded-2xl border border-danger/30 bg-danger-wash px-4 py-3 text-sm font-semibold text-danger"
            >
              <AlertTriangle className="size-4 shrink-0" />
              <span>{t(language, "shopInactiveBanner")}</span>
            </div>
          )}
          {pathname !== "/s" && (
            <div className="mb-4">
              <BackButton />
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (< 768px): Home, Requests, Orders, Catalogue, More */}
      <nav
        aria-label="Mobile shopkeeper navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-[#C7B3A2] bg-[#FFFFFF] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {mobileTabs.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium transition-colors",
                  active ? "text-[#609E31] font-semibold" : "text-[#5C5B44]"
                )}
              >
                <Icon className={cn("size-5", active && "stroke-[2.4]")} />
                <span className="truncate max-w-full">{item.label}</span>
              </Link>
            );
          })}

          <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label={t(language, "navMore")}
                  className="flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium text-[#5C5B44]"
                >
                  <MoreHorizontal className="size-5" />
                  <span>{t(language, "navMore")}</span>
                </button>
              }
            />
            <SheetContent side="bottom" className="rounded-t-3xl bg-[#F1EEEA]">
              <SheetHeader>
                <SheetTitle className="font-display text-lg text-[#31310F]">
                  {t(language, "navMore")}
                </SheetTitle>
              </SheetHeader>
              <div className="grid grid-cols-2 gap-2 py-4">
                {moreItems.map((it) => {
                  const Icon = it.icon;
                  return (
                    <Link
                      key={it.href}
                      href={it.href}
                      onClick={() => setMoreOpen(false)}
                      className="flex min-h-12 items-center gap-2.5 rounded-xl border border-[#C7B3A2] bg-[#FFFFFF] px-3 text-sm font-semibold text-[#31310F]"
                    >
                      <Icon className="size-4 text-[#609E31]" />
                      <span>{it.label}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="border-t border-[#C7B3A2] pt-3 pb-[env(safe-area-inset-bottom)]">
                <LogoutButton role="shop" variant="outline" className="w-full" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
}
