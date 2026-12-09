"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  Headphones,
  Heart,
  HelpCircle,
  MapPin,
  Package,
  Shield,
  User,
} from "lucide-react";
import { LogoutButton } from "@/components/logout-button";
import { Badge } from "@/components/ui/badge";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AccountShell({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);
  const wishlistIds = useParchiStore((s) => s.wishlistIds);
  const wishlistShopIds = useParchiStore((s) => s.wishlistShopIds);
  const supportTickets = useParchiStore((s) => s.supportTickets);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const isHub = pathname === "/c/account";

  const custOrders = orders.filter((o) => o.customerId === customer?.id);
  const custTickets = supportTickets.filter((tk) => tk.customerId === customer?.id);
  const openTicketCount = custTickets.filter((tk) => tk.status !== "resolved").length;
  const unreadRepliesCount = custTickets.filter((tk) => tk.unreadByCustomer).length;
  const addressCount = customer?.addresses.length ?? 0;
  const wishlistCount = wishlistIds.length + wishlistShopIds.length;

  const menuItems = [
    {
      href: "/c/account/help",
      label: t(language, "menuNeedHelp"),
      desc: t(language, "menuNeedHelpDesc"),
      icon: HelpCircle,
      active: pathname.startsWith("/c/account/help"),
    },
    {
      href: "/c/account/support",
      label: t(language, "menuCustomerSupport"),
      desc: t(language, "menuCustomerSupportDesc"),
      icon: Headphones,
      active: pathname.startsWith("/c/account/support"),
      count: openTicketCount > 0 ? openTicketCount : undefined,
      unread: unreadRepliesCount > 0,
    },
    {
      href: "/c/orders",
      label: t(language, "menuOrderHistory"),
      desc: t(language, "menuOrderHistoryDesc"),
      icon: Package,
      active: pathname.startsWith("/c/orders"),
      count: custOrders.length,
    },
    {
      href: "/c/account/addresses",
      label: t(language, "menuAddressBook"),
      desc: t(language, "menuAddressBookDesc"),
      icon: MapPin,
      active: pathname.startsWith("/c/account/addresses"),
      count: addressCount,
    },
    {
      href: "/c/account/wishlist",
      label: t(language, "menuYourWishlist"),
      desc: t(language, "menuYourWishlistDesc"),
      icon: Heart,
      active: pathname.startsWith("/c/account/wishlist"),
      count: wishlistCount,
    },
    {
      href: "/c/account/privacy",
      label: t(language, "menuAccountPrivacy"),
      desc: t(language, "menuAccountPrivacyDesc"),
      icon: Shield,
      active: pathname.startsWith("/c/account/privacy"),
    },
  ];

  return (
    <div className="w-full grid gap-6 md:grid-cols-12 items-start">
      {/* Menu Rail: visible full-screen on mobile /c/account, always visible on desktop >= 768px */}
      <aside
        aria-label={t(language, "accountMenuAria")}
        className={cn(
          "md:col-span-4 lg:col-span-4 space-y-3",
          !isHub && "hidden md:block"
        )}
      >
        {/* Profile Summary */}
        {customer && (
          <div className="signboard-band bg-surface-white p-4 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[8px] bg-mint-wash text-primary">
              <User className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg font-bold text-ink truncate">
                {customer.name}
              </p>
              <p className="text-xs text-ink-muted">{customer.phone}</p>
            </div>
          </div>
        )}

        {/* Six Menu Items + Logout */}
        <nav className="rounded-[10px] border border-border bg-surface-white divide-y divide-border overflow-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center justify-between gap-3 px-4 py-3 transition-colors",
                  item.active
                    ? "bg-primary text-white"
                    : "text-ink hover:bg-mint-wash/60"
                )}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <Icon
                    className={cn(
                      "size-5 mt-0.5 shrink-0",
                      item.active ? "text-white" : "text-primary"
                    )}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">{item.label}</span>
                      {item.unread && (
                        <Badge variant="sticker">
                          {t(language, "unreadReplyBadge")}
                        </Badge>
                      )}
                      {item.count !== undefined && (
                        <span
                          className={cn(
                            "rounded-[4px] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                            item.active
                              ? "bg-white/20 text-white"
                              : "bg-mint-wash text-ink"
                          )}
                        >
                          {item.count}
                        </span>
                      )}
                    </div>
                    <p
                      className={cn(
                        "text-xs truncate",
                        item.active ? "text-white/85" : "text-ink-muted"
                      )}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={cn(
                    "size-4 shrink-0",
                    item.active ? "text-white" : "text-ink-muted"
                  )}
                />
              </Link>
            );
          })}

          <div className="p-3 bg-canvas-cream/50">
            <LogoutButton role="customer" variant="outline" className="w-full" />
          </div>
        </nav>
      </aside>

      {/* Right Content Pane (desktop on /c/account, always visible on sub-routes) */}
      <section className={cn("md:col-span-8 lg:col-span-8 min-w-0", isHub && "hidden md:block")}>
        {children}
      </section>
    </div>
  );
}
