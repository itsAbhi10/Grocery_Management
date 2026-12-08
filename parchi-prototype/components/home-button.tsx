"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function HomeButton({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const language = useParchiStore((s) => s.language);
  const label = t(language, "home");

  return (
    <Link
      href="/"
      aria-label={label}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
        variant === "light"
          ? "text-[#F1EEEA] hover:bg-white/10"
          : "border border-[#C7B3A2] bg-[#FFFFFF] text-[#31310F] hover:bg-[#DFD3B1]",
        className
      )}
    >
      <Home className="size-4 shrink-0" />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
