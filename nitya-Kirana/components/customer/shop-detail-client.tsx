"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Heart, Minus, Plus, Search, Star, Send, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { ItemCategory } from "@/lib/types";

export function ShopDetailClient({ shopId }: { shopId: string }) {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const items = useParchiStore((s) => s.items);
  const wishlistIds = useParchiStore((s) => s.wishlistIds);
  const toggleWishlist = useParchiStore((s) => s.toggleWishlist);

  const shop = shops.find((s) => s.id === shopId);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | "All">("All");
  const [cart, setCart] = useState<Record<string, number>>({});

  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category));
    return ["All", ...Array.from(set)] as const;
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = selectedCategory === "All" || item.category === selectedCategory;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [items, search, selectedCategory]);

  if (!shop || shop.status !== "approved") {
    return (
      <Card className="parchi-card-shadow">
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <AlertTriangle className="size-8 text-warning-ink" />
          <p className="font-display text-lg font-bold text-ink">Shop not available</p>
          <p className="text-sm text-ink-muted">
            This shop is either not found or awaiting Super Admin verification.
          </p>
          <Link
            href="/c"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-green px-5 text-sm font-semibold text-white"
          >
            Back to your shops
          </Link>
        </CardContent>
      </Card>
    );
  }

  const cartEntries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const totalCartItems = cartEntries.reduce((sum, [, qty]) => sum + qty, 0);

  function updateQty(itemId: string, delta: number) {
    setCart((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      return { ...prev, [itemId]: next };
    });
  }

  function handleSendCart() {
    const encoded = cartEntries.map(([id, qty]) => `${id}:${qty}`).join(",");
    router.push(`/c/list/new?shopId=${shop!.id}${encoded ? `&items=${encoded}` : ""}`);
  }

  return (
    <div className="space-y-5 pb-20">
      <Link
        href="/c"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-green hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to shops
      </Link>

      {/* Shop Header */}
      <Card className="parchi-card-shadow">
        <CardContent className="space-y-3 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-brand-green">
                {shop.name}
              </h1>
              <p className="text-xs text-ink-muted">
                {shop.address} | {shop.distanceKm} km away
              </p>
            </div>
            <Badge className="rounded-full bg-mint-wash text-brand-green-dark">
              <Star className="mr-1 size-3.5 fill-accent-turmeric text-accent-turmeric" />
              {shop.rating.toFixed(1)} ({shop.ratingCount})
            </Badge>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" /> {shop.openingHours}
            </span>
            <span>Min order {formatINR(shop.minOrder)}</span>
            <span>Delivery {shop.deliveryFee === 0 ? "Free" : formatINR(shop.deliveryFee)}</span>
          </div>

          <Button onClick={handleSendCart} className="w-full">
            <Send className="size-4" />
            Send my list to this shop
          </Button>
        </CardContent>
      </Card>

      {/* Search & Category Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search atta, dal, oil, soap..."
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-brand-green text-white"
                  : "bg-surface-white text-ink-muted border border-border hover:bg-mint-wash"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalogue List */}
      <div className="grid gap-2.5">
        {filteredItems.map((item) => {
          const isOut = shop.outOfStockIds.includes(item.id);
          const price = shop.priceOverrides?.[item.id] ?? item.price;
          const qty = cart[item.id] ?? 0;

          return (
            <Card key={item.id} className="parchi-card-shadow">
              <CardContent className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="font-semibold text-sm text-ink">{item.name}</p>
                    {isOut && (
                      <Badge className="rounded-full bg-warning-wash text-warning-ink text-[10px]">
                        Out today (swap ok)
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-ink-muted">
                    {item.packSize} | {formatINR(price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`${t(language, wishlistIds.includes(item.id) ? "removeFromWishlistAria" : "addToWishlistAria")}: ${item.name}`}
                    aria-pressed={wishlistIds.includes(item.id)}
                    onClick={() => {
                      const wasIn = wishlistIds.includes(item.id);
                      toggleWishlist(item.id);
                      toast.success(
                        `${language === "hi" ? item.nameHi : item.name} — ${t(
                          language,
                          wasIn ? "removedFromWishlistToast" : "savedToWishlistToast"
                        )}`,
                        {
                          action: {
                            label: t(language, "undoBtn"),
                            onClick: () => toggleWishlist(item.id),
                          },
                        }
                      );
                    }}
                    className="flex size-10 items-center justify-center rounded-[8px] border border-border bg-surface-white hover:bg-mint-wash"
                  >
                    <Heart
                      className={`size-4 ${
                        wishlistIds.includes(item.id) ? "fill-danger text-danger" : "text-ink-muted"
                      }`}
                    />
                  </button>
                  {qty === 0 ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQty(item.id, 1)}
                    >
                      <Plus className="size-3.5" /> Add
                    </Button>
                  ) : (
                    <div className="flex items-center gap-1.5 rounded-full border border-brand-green bg-mint-wash px-1.5 py-0.5">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => updateQty(item.id, -1)}
                        className="flex size-9 items-center justify-center rounded-full text-brand-green hover:bg-white"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="min-w-5 text-center text-sm font-bold text-brand-green">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => updateQty(item.id, 1)}
                        className="flex size-9 items-center justify-center rounded-full text-brand-green hover:bg-white"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sticky Bottom Cart Bar */}
      {totalCartItems > 0 && (
        <div className="fixed bottom-16 inset-x-0 z-30 px-4 md:bottom-4">
          <div className="mx-auto max-w-2xl">
            <Button onClick={handleSendCart} className="w-full shadow-lg">
              Send {totalCartItems} item{totalCartItems > 1 ? "s" : ""} to {shop.name}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
