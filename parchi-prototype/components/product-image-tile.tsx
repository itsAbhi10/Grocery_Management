"use client";

import Image from "next/image";
import { getImageAsset } from "@/lib/images";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductImageTile({
  slug,
  fallbackLabel,
  sizes = "(max-width: 640px) 50vw, 25vw",
  priority = false,
  className,
}: {
  slug?: string;
  fallbackLabel: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const language = useParchiStore((s) => s.language);
  const asset = getImageAsset(slug);

  if (asset && asset.available) {
    return (
      <div className={cn("relative overflow-hidden bg-[#F1EEEA]", className)}>
        <Image
          src={asset.filePath}
          alt={language === "hi" ? asset.altHi : asset.altEn}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  // Neutral tile in existing tokens with the product/category/shop name (no emojis or illustrations)
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl border border-[#C7B3A2] bg-[#DFD3B1]/60 px-3 text-center",
        className
      )}
    >
      <span className="font-display text-xs font-bold leading-snug text-[#31310F] line-clamp-2">
        {fallbackLabel}
      </span>
    </div>
  );
}
