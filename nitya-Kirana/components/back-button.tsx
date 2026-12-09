"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function getParentRoute(pathname: string): string | null {
  // Home screens have no BackButton
  if (pathname === "/" || pathname === "/c" || pathname === "/s" || pathname === "/a") {
    return null;
  }

  // Customer routes
  if (pathname === "/c/account") return "/c";
  if (pathname.startsWith("/c/account/support/")) return "/c/account/support";
  if (pathname.startsWith("/c/account/privacy/")) return "/c/account/privacy";
  if (pathname.startsWith("/c/account/")) return "/c/account";
  if (pathname.startsWith("/c/pay/")) {
    const id = pathname.replace("/c/pay/", "");
    return `/c/requests/${id}`;
  }
  if (pathname.startsWith("/c/requests/")) return "/c/orders";
  if (pathname.startsWith("/c/orders/")) return "/c/orders";
  if (pathname.startsWith("/c/shops/")) return "/c";
  if (pathname === "/c/login") return "/";
  if (pathname.startsWith("/c/")) return "/c";

  // Shop routes
  if (pathname.startsWith("/s/requests/")) return "/s/requests";
  if (pathname.startsWith("/s/")) return "/s";

  // Admin routes
  if (pathname.startsWith("/a/support/")) return "/a/support";
  if (pathname.startsWith("/a/shops/")) return "/a/shops";
  if (pathname.startsWith("/a/")) return "/a";

  // Public / Simulator
  return "/";
}

export function BackButton({
  fallbackHref,
  className,
}: {
  fallbackHref?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const language = useParchiStore((s) => s.language);

  const resolvedFallback = fallbackHref ?? getParentRoute(pathname);
  if (!resolvedFallback) return null;

  const label = t(language, "back");

  function handleBack() {
    if (
      typeof window !== "undefined" &&
      window.history.length > 1 &&
      (!document.referrer ||
        document.referrer.startsWith(window.location.origin))
    ) {
      router.back();
      return;
    }
    router.push(resolvedFallback!);
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={label}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[#C7B3A2] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#31310F] hover:bg-[#DFD3B1] transition-colors",
        className
      )}
    >
      <ArrowLeft className="size-4 shrink-0" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
