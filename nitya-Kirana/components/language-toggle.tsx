"use client";

import { Languages } from "lucide-react";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const language = useParchiStore((s) => s.language);
  const setLanguage = useParchiStore((s) => s.setLanguage);

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "en" ? "hi" : "en")}
      aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
        variant === "light"
          ? "border border-white/25 text-[#F1EEEA] hover:bg-white/10"
          : "border border-[#C7B3A2] bg-[#FFFFFF] text-[#31310F] hover:bg-[#DFD3B1]",
        className
      )}
    >
      <Languages className="size-3.5 shrink-0" />
      <span>{language === "en" ? "हिन्दी" : "EN"}</span>
    </button>
  );
}
