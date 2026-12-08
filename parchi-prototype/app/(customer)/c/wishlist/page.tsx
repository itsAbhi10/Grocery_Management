"use client";

import Link from "next/link";
import { Heart, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerWishlistPage() {
  const language = useParchiStore((s) => s.language);
  const items = useParchiStore((s) => s.items);
  const wishlistIds = useParchiStore((s) => s.wishlistIds);
  const toggleWishlist = useParchiStore((s) => s.toggleWishlist);
  const addToLandingCart = useParchiStore((s) => s.addToLandingCart);

  const savedItems = items.filter((i) => wishlistIds.includes(i.id));

  return (
    <div className="space-y-5 w-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#31310F]">
            {t(language, "yourWishlist")} ({savedItems.length})
          </h1>
          <p className="text-xs text-[#5C5B44]">
            {t(language, "emptyBasketDesc")}
          </p>
        </div>
        <Link
          href="/c/list/new"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#609E31] px-4 text-xs font-semibold text-white hover:bg-[#31310F]"
        >
          <ShoppingBag className="size-3.5" /> {t(language, "openCart")}
        </Link>
      </div>

      {savedItems.length === 0 ? (
        <Card className="border-[#C7B3A2] bg-[#FFFFFF]">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <Heart className="size-10 text-[#B1B69E]" />
            <p className="font-display text-lg font-bold text-[#31310F]">
              No saved items yet
            </p>
            <p className="text-xs text-[#5C5B44]">
              Tap the heart icon on any grocery item to save it here.
            </p>
            <Link
              href="/c"
              className="inline-flex min-h-11 items-center rounded-full bg-[#609E31] px-6 text-sm font-semibold text-white hover:bg-[#31310F]"
            >
              Browse Groceries
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {savedItems.map((item) => (
            <Card key={item.id} className="border-[#C7B3A2] bg-[#FFFFFF]">
              <CardContent className="flex flex-col justify-between gap-3 p-3.5 h-full">
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#5C5B44]">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from wishlist`}
                      onClick={() => {
                        toggleWishlist(item.id);
                        toast.info(`Removed ${item.name} from wishlist`);
                      }}
                      className="flex size-8 items-center justify-center rounded-full bg-[#F1EEEA] text-[#C74B13]"
                    >
                      <Heart className="size-4 fill-[#C74B13]" />
                    </button>
                  </div>
                  <p className="font-display text-sm font-bold text-[#31310F] line-clamp-2">
                    {language === "hi" ? item.nameHi : item.name}
                  </p>
                  <p className="text-xs text-[#5C5B44]">{item.packSize}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#C7B3A2]/50">
                  <span className="font-display text-base font-bold text-[#31310F]">
                    {formatINR(item.price, language)}
                  </span>
                  <Button
                    size="xs"
                    onClick={() => {
                      addToLandingCart(item.id);
                      toast.success(`${language === "hi" ? item.nameHi : item.name} — ${t(language, "addToCart")}`);
                    }}
                  >
                    <Plus className="size-3" /> {t(language, "add")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
