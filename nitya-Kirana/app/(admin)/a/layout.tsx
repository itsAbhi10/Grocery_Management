"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardCheck,
  Store,
  Users,
  ShoppingBag,
  Scale,
  Sliders,
  Headphones,
  MessageSquare,
  History,
} from "lucide-react";
import { BackButton } from "@/components/back-button";
import { LogoutButton } from "@/components/logout-button";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const adminSessionActive = useParchiStore((s) => s.adminSessionActive);
  const pendingCount = useParchiStore(
    (s) => s.approvals.filter((a) => a.decision === "pending").length
  );
  const unreadSupportCount = useParchiStore(
    (s) => s.supportTickets.filter((tk) => tk.unreadByAdmin).length
  );

  useEffect(() => {
    if (!adminSessionActive) {
      router.replace("/login");
    }
  }, [adminSessionActive, router]);

  const navItems = [
    { href: "/a", label: t(language, "navDashboard"), icon: LayoutDashboard, exact: true },
    { href: "/a/approvals", label: t(language, "navApprovals"), icon: ClipboardCheck, badge: pendingCount },
    { href: "/a/shops", label: t(language, "navShops"), icon: Store },
    { href: "/a/customers", label: t(language, "navCustomers"), icon: Users },
    { href: "/a/orders", label: t(language, "navOrders"), icon: ShoppingBag },
    { href: "/a/claims", label: t(language, "navClaims"), icon: Scale },
    { href: "/a/support", label: t(language, "navSupport"), icon: Headphones, badge: unreadSupportCount },
    { href: "/a/settings", label: t(language, "navSettings"), icon: Sliders },
    { href: "/a/whatsapp", label: t(language, "roleWhatsapp"), icon: MessageSquare },
    { href: "/a/audit", label: t(language, "navAudit"), icon: History },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-canvas-cream text-ink overflow-x-hidden">
      <div className="flex flex-1 flex-col md:flex-row min-w-0">
        <aside className="w-full shrink-0 bg-brand-green-dark text-white md:w-64 md:min-h-[calc(100dvh-57px)] flex flex-col justify-between">
          <div>
            <nav
              aria-label="Admin navigation"
              className="flex gap-1 overflow-x-auto p-2 md:flex-col md:p-3"
            >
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
                      "inline-flex min-h-11 shrink-0 items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand-green text-white font-semibold"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="rounded-full bg-accent-turmeric px-2 py-0.5 text-[11px] font-bold text-ink">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:block border-t border-white/15 p-3">
            <LogoutButton
              role="admin"
              variant="ghost"
              className="w-full justify-start text-white hover:bg-white/10 hover:text-white"
            />
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {pathname !== "/a" && (
            <div className="mb-4">
              <BackButton />
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
