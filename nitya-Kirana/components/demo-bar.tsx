"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, RotateCcw, Smartphone, X } from "lucide-react";
import { toast } from "sonner";
import { LanguageToggle } from "@/components/language-toggle";
import { NityaLogo } from "@/components/parchi-logo";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

function subscribeNoop() {
  return () => {};
}

function getIsEmbedSnapshot() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("embed") === "1";
}

export function DemoBar() {
  const pathname = usePathname();
  const language = useParchiStore((s) => s.language);
  const resetDemoData = useParchiStore((s) => s.resetDemoData);
  const loginRole = useParchiStore((s) => s.loginRole);
  const mobileViewByModule = useParchiStore((s) => s.mobileViewByModule);
  const setMobileView = useParchiStore((s) => s.setMobileView);
  const turnOffAllMobileViews = useParchiStore((s) => s.turnOffAllMobileViews);

  const isEmbed = useSyncExternalStore(subscribeNoop, getIsEmbedSnapshot, () => false);
  const activeModule: "customer" | "shop" | null = pathname.startsWith("/c")
    ? "customer"
    : pathname.startsWith("/s")
    ? "shop"
    : null;
  const isMobileViewOn = Boolean(activeModule && mobileViewByModule[activeModule]);

  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  const navItems = [
    { href: "/", label: t(language, "navHome"), active: pathname === "/" },
    {
      href: "/c",
      label: t(language, "roleCustomer"),
      active: pathname.startsWith("/c"),
      onSelect: () => loginRole("customer"),
    },
    {
      href: "/s",
      label: t(language, "roleShop"),
      active: pathname.startsWith("/s"),
      onSelect: () => loginRole("shop"),
    },
    {
      href: "/a",
      label: t(language, "roleAdmin"),
      active: pathname.startsWith("/a"),
      onSelect: () => {
        turnOffAllMobileViews();
        loginRole("admin");
      },
    },
    {
      href: "/whatsapp-sim",
      label: t(language, "roleWhatsapp"),
      active: pathname.startsWith("/whatsapp-sim"),
      onSelect: () => turnOffAllMobileViews(),
    },
  ];

  // Lock background scroll and manage focus / Escape when mobile menu is open
  useEffect(() => {
    if (isEmbed || pathname === "/") return;
    if (menuOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const focusTimer = window.setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 10);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [menuOpen, isEmbed, pathname]);

  if (isEmbed || pathname === "/") {
    return null;
  }

  return (
    <header
      role="banner"
      aria-label={t(language, "globalHeaderAria")}
      className="sticky top-0 z-50 w-full border-b border-white/15 bg-brand-green-dark text-white"
    >
      <div className="flex w-full items-center justify-between gap-2 px-3 sm:px-6 py-2 text-xs">
        {/* Left: Logo + App Name + Inline Desktop Nav */}
        <div className="flex items-center gap-3 min-w-0">
          <NityaLogo href="/" variant="light" size="sm" />

          <nav
            aria-label={t(language, "primaryNavAria")}
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={item.onSelect}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full px-3 py-1.5 text-xs font-medium transition-colors motion-reduce:transition-none whitespace-nowrap",
                  item.active
                    ? "bg-white text-brand-green-dark font-semibold"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Reset (desktop) + Mobile view toggle + Language Toggle (far upper right) + Hamburger (< 768px) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              toast.success(t(language, "demoResetDone"));
            }}
            className="hidden md:inline-flex min-h-9 items-center gap-1 rounded-full border border-white/25 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/10"
          >
            <RotateCcw className="size-3.5" />
            <span>{t(language, "resetDemo")}</span>
          </button>

          {activeModule && (
            <button
              type="button"
              aria-pressed={isMobileViewOn}
              onClick={() => setMobileView(activeModule, !isMobileViewOn)}
              className={cn(
                "hidden md:inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                isMobileViewOn
                  ? "border-accent-turmeric bg-accent-turmeric text-ink"
                  : "border-white/25 text-white hover:bg-white/10"
              )}
            >
              <Smartphone className="size-3.5" />
              <span>
                {t(language, isMobileViewOn ? "exitMobileView" : "mobileViewBtn")}
              </span>
            </button>
          )}

          <LanguageToggle variant="light" />

          <button
            ref={triggerRef}
            type="button"
            aria-label={menuOpen ? t(language, "closeMenuAria") : t(language, "openMenuAria")}
            aria-expanded={menuOpen}
            aria-controls="global-mobile-nav-panel"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer (< 768px) */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-[57px] z-40 bg-black/50 md:hidden"
          />
          <nav
            id="global-mobile-nav-panel"
            aria-label={t(language, "primaryNavAria")}
            className="fixed inset-x-0 top-[57px] z-50 max-h-[calc(100dvh-57px)] overflow-y-auto border-b border-white/15 bg-brand-green-dark px-4 py-3 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-xl md:hidden motion-reduce:transition-none"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => {
                    item.onSelect?.();
                    setMenuOpen(false);
                  }}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-4 py-2.5 text-sm font-medium whitespace-normal transition-colors motion-reduce:transition-none",
                    item.active
                      ? "bg-white text-brand-green-dark font-semibold"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-3 border-t border-white/15 pt-3">
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  toast.success(t(language, "demoResetDone"));
                  setMenuOpen(false);
                }}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <RotateCcw className="size-4" />
                <span>{t(language, "resetDemo")}</span>
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
