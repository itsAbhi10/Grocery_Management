"use client";

import { useState } from "react";
import Image from "next/image";
import { getImageAsset, type ImageFit } from "@/lib/images";
import { useParchiStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductImageTile({
  slug,
  fallbackLabel,
  sizes = "(max-width: 640px) 50vw, 25vw",
  priority = false,
  fit,
  className,
}: {
  slug?: string;
  fallbackLabel: string;
  sizes?: string;
  priority?: boolean;
  fit?: ImageFit;
  className?: string;
}) {
  const language = useParchiStore((s) => s.language);
  const asset = getImageAsset(slug);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (asset && asset.available && !failed) {
    const resolvedFit = fit ?? asset.fit ?? "contain";
    const isContain = resolvedFit === "contain";

    return (
      <div
        className={cn(
          "group relative overflow-hidden rounded-xl border border-border/60",
          isContain ? "bg-surface-white" : "bg-canvas-cream",
          className
        )}
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-mint-wash/40"
          />
        )}
        <Image
          src={asset.filePath}
          alt={language === "hi" ? asset.altHi : asset.altEn}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "transition-all duration-300",
            isContain
              ? "object-contain p-2 group-hover:scale-105"
              : "object-cover group-hover:scale-105",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    );
  }

  // Neutral tile in existing tokens with the product/category/shop name
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl border border-border bg-mint-wash/60 px-3 text-center",
        className
      )}
    >
      <span className="font-display text-xs font-bold leading-snug text-ink line-clamp-2">
        {fallbackLabel}
      </span>
    </div>
  );
}
