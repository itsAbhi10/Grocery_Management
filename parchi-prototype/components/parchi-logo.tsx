"use client";

import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function NityaLogo({
  href = "/",
  variant = "dark",
  size = "md",
  className,
}: {
  href?: string;
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const language = useParchiStore((s) => s.language);
  const label = language === "hi" ? BRAND.nameHi : BRAND.name;

  const iconSize = size === "sm" ? 26 : size === "lg" ? 40 : 32;
  const textSize =
    size === "sm" ? "text-xl" : size === "lg" ? "text-3xl" : "text-2xl";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 font-display font-bold tracking-tight select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#609E31] rounded-lg",
        variant === "light" ? "text-[#F1EEEA]" : "text-[#31310F]",
        className
      )}
      aria-label={`${BRAND.name} home`}
    >
      <NityaGlyph size={iconSize} variant={variant} />
      <span className={cn(textSize, "leading-none")}>{label}</span>
    </Link>
  );
}

export function NityaGlyph({
  size = 32,
  variant = "dark",
}: {
  size?: number;
  variant?: "dark" | "light";
}) {
  const bg = variant === "light" ? "#609E31" : "#609E31";
  const fg = "#FFFFFF";
  const leaf = variant === "light" ? "#BFAE56" : "#DFD3B1";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={bg} />
      <path
        d="M11 25V12.5C11 11.67 11.67 11 12.5 11H13.6L21.8 21.8V11H24.5V25H22.1L13.7 14V25H11Z"
        fill={fg}
      />
      <path
        d="M22.5 7.5C25.5 7.5 27.5 9.5 27.5 12.2C24.8 12.2 22.5 10.2 22.5 7.5Z"
        fill={leaf}
      />
    </svg>
  );
}

export const ParchiLogo = NityaLogo;
