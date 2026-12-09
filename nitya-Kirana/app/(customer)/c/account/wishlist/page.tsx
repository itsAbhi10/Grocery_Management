"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Plus, Store, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AccountShell } from "@/components/customer/account-shell";
import { ProductImageTile } from "@/components/product-image-tile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerAccountWishlistPage() {
  const language = useParchiStore((s) => s.language);
  const items = useParchiStore((s) => s.items);
  const shops = useParchiStore((s) => s.shops);
  const wishlistIds = useParchiStore((s) => s.wishlistIds);
  const wishlistShopIds = useParchiStore((s) => s.wishlistShopIds);
  const toggleWishlist = useParchiStore((s) => s.toggleWishlist);
  const toggleShopWishlist = useParchiStore((s) => s.toggleShopWishlist);
  const addToLandingCart = useParchiStore((s) => s.addToLandingCart);

  const [sortBy, setSortBy] = useState<"recent" | "name">("recent");

  const approvedShops = useMemo(
    () => shops.filter((s) => s.status === "approved"),
    [shops]
  );

  const savedProducts = useMemo(() => {
    const list = wishlistIds
      .map((id) => items.find((i) => i.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    if (sortBy === "name") {
      return [...list].sort((a, b) =>
        (language === "hi" ? a.nameHi : a.name).localeCompare(
          language === "hi" ? b.nameHi : b.name
        )
      );
    }
    return list;
  }, [wishlistIds, items, sortBy, language]);

  const savedShops = useMemo(() => {
    const list = wishlistShopIds
      .map((id) => shops.find((s) => s.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    if (sortBy === "name") {
      return [...list].sort((a, b) =>
        (language === "hi" ? a.nameHi ?? a.name : a.name).localeCompare(
          language === "hi" ? b.nameHi ?? b.name : b.name
        )
      );
    }
    return list;
  }, [wishlistShopIds, shops, sortBy, language]);

  function getProductOffer(itemId: string, basePrice: number) {
    const stocking = approvedShops.filter((s) => !s.outOfStockIds.includes(itemId));
    if (stocking.length === 0) return { available: false, minPrice: basePrice, shopCount: 0 };
    const prices = stocking.map((s) => s.priceOverrides?.[itemId] ?? basePrice);
    return { available: true, minPrice: Math.min(...prices), shopCount: stocking.length };
  }

  function handleAddAllAvailable() {
    let added = 0;
    for (const item of savedProducts) {
      const offer = getProductOffer(item.id, item.price);
      if (offer.available) {
        addToLandingCart(item.id);
        added++;
      }
    }
    if (added > 0) {
      toast.success(`${added} ${t(language, "addedAllWishlistToast")}`);
    } else {
      toast.info(t(language, "noAvailableWishlistToast"));
    }
  }

  return (
    <AccountShell>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">
              {t(language, "menuYourWishlist")}
            </h1>
            <p className="text-xs text-ink-muted">{t(language, "menuYourWishlistDesc")}</p>
          </div>
          <select
            aria-label={t(language, "sortWishlistAria")}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "recent" | "name")}
            className="min-h-10 rounded-[8px] border border-input bg-surface-white px-3 text-base sm:text-xs font-medium"
          >
            <option value="recent">{t(language, "sortRecentOpt")}</option>
            <option value="name">{t(language, "sortNameOpt")}</option>
          </select>
        </div>

        <Tabs defaultValue="products">
          <TabsList>
            <TabsTrigger value="products">
              {t(language, "wishlistProductsTab")} ({savedProducts.length})
            </TabsTrigger>
            <TabsTrigger value="shops">
              {t(language, "wishlistShopsTab")} ({savedShops.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-3 pt-2">
            {savedProducts.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
                  <Heart className="size-8 text-ink-muted" />
                  <p className="font-semibold text-ink">{t(language, "emptyWishlistProducts")}</p>
                  <Link href="/c">
                    <Button>{t(language, "browseItemsBtn")}</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="flex justify-end">
                  <Button size="sm" onClick={handleAddAllAvailable}>
                    <Plus className="size-4" /> {t(language, "addAllAvailableBtn")}
                  </Button>
                </div>

                <div className="space-y-2.5">
                  {savedProducts.map((item) => {
                    const name = language === "hi" ? item.nameHi : item.name;
                    const offer = getProductOffer(item.id, item.price);
                    return (
                      <Card key={item.id}>
                        <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <ProductImageTile
                              slug={item.imageSlug}
                              fallbackLabel={name}
                              className="size-16 shrink-0 rounded-[8px]"
                            />
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="font-display text-sm font-bold text-ink truncate">
                                  {name}
                                </p>
                                {!offer.available && (
                                  <Badge variant="destructive">
                                    {t(language, "unavailableLabel")}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-ink-muted">{item.packSize}</p>
                              {offer.available && (
                                <p className="text-xs font-semibold text-primary">
                                  {language === "hi"
                                    ? `${offer.shopCount} दुकानों पर ${formatINR(offer.minPrice, "hi")} से`
                                    : `from ${formatINR(offer.minPrice, "en")} at ${offer.shopCount} shops`}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              disabled={!offer.available}
                              onClick={() => {
                                addToLandingCart(item.id);
                                toast.success(`${name} — ${t(language, "addToCart")}`);
                              }}
                            >
                              <Plus className="size-3.5" /> {t(language, "addToListBtn")}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                toggleWishlist(item.id);
                                toast.info(
                                  `${name} — ${t(language, "removedFromWishlistToast")}`,
                                  {
                                    action: {
                                      label: t(language, "undoBtn"),
                                      onClick: () => toggleWishlist(item.id),
                                    },
                                  }
                                );
                              }}
                            >
                              <Trash2 className="size-3.5" /> {t(language, "removeBtn")}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="shops" className="space-y-2.5 pt-2">
            {savedShops.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
                  <Store className="size-8 text-ink-muted" />
                  <p className="font-semibold text-ink">{t(language, "emptyWishlistShops")}</p>
                  <Link href="/c">
                    <Button>{t(language, "browseShopsBtn")}</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              savedShops.map((shop) => {
                const isActive = shop.status === "approved";
                const shopName =
                  language === "hi" && shop.nameHi ? shop.nameHi : shop.name;

                return (
                  <Card key={shop.id}>
                    <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ProductImageTile
                          slug={shop.id}
                          fallbackLabel={shopName}
                          className="size-16 shrink-0 rounded-[8px]"
                        />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-base font-bold text-ink truncate">
                              {shopName}
                            </p>
                            {!isActive && (
                              <Badge variant="destructive">
                                {t(language, "unavailableLabel")}
                              </Badge>
                            )}
                          </div>
                          {isActive && (
                            <p className="text-xs text-ink-muted">
                              {shop.distanceKm} km |{" "}
                              {shop.isOpen
                                ? language === "hi"
                                  ? "खुला है"
                                  : "Open"
                                : language === "hi"
                                ? "बंद है"
                                : "Closed"}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {isActive && (
                          <>
                            <Link href={`/c/shops/${shop.id}`}>
                              <Button size="sm" variant="outline">
                                {t(language, "viewShop")}
                              </Button>
                            </Link>
                            <Link href={`/c/list/new?shopId=${shop.id}`}>
                              <Button size="sm">{t(language, "sendMyList")}</Button>
                            </Link>
                          </>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-danger"
                          onClick={() => {
                            toggleShopWishlist(shop.id);
                            toast.info(
                              `${shopName} — ${t(language, "removedFromWishlistToast")}`,
                              {
                                action: {
                                  label: t(language, "undoBtn"),
                                  onClick: () => toggleShopWishlist(shop.id),
                                },
                              }
                            );
                          }}
                        >
                          <Trash2 className="size-3.5" /> {t(language, "removeBtn")}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AccountShell>
  );
}
