"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Star,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ProductImageTile } from "@/components/product-image-tile";
import { BRAND } from "@/lib/brand";
import { formatINR } from "@/lib/format";
import { slotLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { Item } from "@/lib/types";

// 9 Category Tiles per Request 6(d)
const NINE_CATEGORIES = [
  { id: "rice", en: "Rice and grains", hi: "चावल और अनाज", slug: "cat-rice-grains", match: "Atta & Rice" },
  { id: "atta", en: "Atta and flour", hi: "आटा और बेसन", slug: "cat-atta-flour", match: "Atta & Rice" },
  { id: "dal", en: "Dal and pulses", hi: "दाल और दलहन", slug: "cat-dal-pulses", match: "Dal & Pulses" },
  { id: "sugar-tea", en: "Sugar and tea", hi: "चीनी और चाय", slug: "cat-sugar-tea", match: "Tea, Coffee & Snacks" },
  { id: "oil-ghee", en: "Oil and ghee", hi: "तेल और घी", slug: "cat-oil-ghee", match: "Oil & Ghee" },
  { id: "spices", en: "Spices", hi: "मसाले", slug: "cat-spices", match: "Spices & Masala" },
  { id: "vegetables", en: "Vegetables", hi: "सब्ज़ियाँ", slug: "cat-vegetables", match: "Vegetables" },
  { id: "fruits", en: "Fruits", hi: "फल", slug: "cat-fruits", match: "Fruits" },
  { id: "dairy", en: "Dairy", hi: "डेयरी", slug: "cat-dairy", match: "Dairy & Bread" },
] as const;

const KITCHEN_STAPLE_IDS = [
  "item-04", // Basmati Rice
  "item-01", // Chakki Atta
  "item-36", // Sugar
  "item-46", // Tea
  "item-11", // Toor Dal
  "item-21", // Cooking Oil
  "item-29", // Salt
  "item-30", // Turmeric
];

export default function CustomerDashboardPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const shops = useParchiStore((s) => s.shops);
  const items = useParchiStore((s) => s.items);
  const lists = useParchiStore((s) => s.lists);
  const orders = useParchiStore((s) => s.orders);
  const landingCart = useParchiStore((s) => s.landingCart);
  const addToLandingCart = useParchiStore((s) => s.addToLandingCart);
  const updateLandingCartQty = useParchiStore((s) => s.updateLandingCartQty);
  const markRecentlyViewed = useParchiStore((s) => s.markRecentlyViewed);

  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [sheetItem, setSheetItem] = useState<Item | null>(null);

  const customer =
    customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  const approvedShops = useMemo(
    () =>
      shops
        .filter((s) => s.status === "approved")
        .sort((a, b) => a.distanceKm - b.distanceKm),
    [shops]
  );

  const savedMonthlyList = useMemo(
    () =>
      lists.find((l) => l.customerId === customer?.id && l.isSavedMonthly),
    [lists, customer]
  );

  const activeOrders = useMemo(
    () =>
      orders.filter(
        (o) =>
          o.customerId === customer?.id &&
          [
            "awaiting_shop",
            "bill_ready",
            "approved_unpaid",
            "paid",
            "packing",
            "out_for_delivery",
          ].includes(o.status)
      ),
    [orders, customer]
  );

  const qLower = query.trim().toLowerCase();

  const filteredShops = useMemo(() => {
    if (!qLower) return approvedShops;
    return approvedShops.filter(
      (s) =>
        s.name.toLowerCase().includes(qLower) ||
        (s.nameHi ?? "").toLowerCase().includes(qLower) ||
        s.address.toLowerCase().includes(qLower)
    );
  }, [approvedShops, qLower]);

  const kitchenStaples = useMemo(() => {
    const base =
      selectedCat !== "All"
        ? items.filter((i) => i.category === selectedCat)
        : items.filter((i) => KITCHEN_STAPLE_IDS.includes(i.id));
    return base.filter(
      (i) =>
        !qLower ||
        i.name.toLowerCase().includes(qLower) ||
        i.nameHi.toLowerCase().includes(qLower)
    );
  }, [items, selectedCat, qLower]);

  const vegetables = useMemo(
    () =>
      items.filter(
        (i) =>
          i.category === "Vegetables" &&
          (!qLower ||
            i.name.toLowerCase().includes(qLower) ||
            i.nameHi.toLowerCase().includes(qLower))
      ),
    [items, qLower]
  );

  const fruits = useMemo(
    () =>
      items.filter(
        (i) =>
          i.category === "Fruits" &&
          (!qLower ||
            i.name.toLowerCase().includes(qLower) ||
            i.nameHi.toLowerCase().includes(qLower))
      ),
    [items, qLower]
  );

  function getMinPriceAndShopCount(item: Item) {
    const stockingShops = approvedShops.filter(
      (s) => !s.outOfStockIds.includes(item.id)
    );
    const prices = stockingShops.map(
      (s) => s.priceOverrides?.[item.id] ?? item.price
    );
    const minPrice = prices.length > 0 ? Math.min(...prices) : item.price;
    return { minPrice, shopCount: stockingShops.length };
  }

  function renderProductCard(item: Item, compactRail = false) {
    const displayName = language === "hi" ? item.nameHi : item.name;
    const { minPrice, shopCount } = getMinPriceAndShopCount(item);
    const qty = landingCart[item.id] ?? 0;

    return (
      <Card
        key={item.id}
        className={`border-[#C7B3A2] bg-[#FFFFFF] rounded-2xl overflow-hidden transition-shadow hover:shadow-md ${
          compactRail ? "shrink-0 w-44 snap-start" : ""
        }`}
      >
        <CardContent className="p-3 flex flex-col justify-between h-full gap-2.5">
          <button
            type="button"
            onClick={() => {
              markRecentlyViewed(item.id);
              setSheetItem(item);
            }}
            className="text-left space-y-2 w-full"
          >
            <ProductImageTile
              slug={item.imageSlug}
              fallbackLabel={displayName}
              className="h-28 w-full rounded-xl"
            />
            <div className="space-y-0.5">
              <h3 className="font-display text-sm font-bold text-[#31310F] line-clamp-2 leading-snug">
                {displayName}
              </h3>
              <p className="text-[11px] text-[#5C5B44]">{item.packSize}</p>
            </div>
          </button>

          <div className="space-y-2 pt-1 border-t border-[#C7B3A2]/40">
            <p className="text-xs font-bold text-[#31310F]">
              {language === "hi"
                ? `${shopCount} दुकानों पर ${formatINR(minPrice, language)} से`
                : `from ${formatINR(minPrice, language)} at ${shopCount} shops`}
            </p>

            {qty === 0 ? (
              <Button
                size="xs"
                className="w-full min-h-11 bg-[#609E31] text-white hover:bg-[#31310F]"
                onClick={() => {
                  addToLandingCart(item.id);
                  toast.success(`${displayName} — ${t(language, "addToCart")}`);
                }}
              >
                <Plus className="size-3.5" /> {t(language, "add")}
              </Button>
            ) : (
              <div className="flex min-h-11 items-center justify-between rounded-full border border-[#609E31] bg-[#DFD3B1]/50 px-2">
                <button
                  type="button"
                  aria-label={`Decrease ${displayName}`}
                  onClick={() => updateLandingCartQty(item.id, -1)}
                  className="flex size-9 items-center justify-center rounded-full bg-[#FFFFFF] text-[#31310F]"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="text-sm font-bold text-[#31310F]">{qty}</span>
                <button
                  type="button"
                  aria-label={`Increase ${displayName}`}
                  onClick={() => updateLandingCartQty(item.id, 1)}
                  className="flex size-9 items-center justify-center rounded-full bg-[#609E31] text-white"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 pb-6">
      {/* (b) Search Box: Products & Shops */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3.5 size-4 text-[#B1B69E]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(language, "searchForGroceries")}
          aria-label={t(language, "searchForGroceries")}
          className="pl-10 bg-[#FFFFFF] border-[#C7B3A2] text-base"
        />
      </div>

      {/* Active Order Strip (if any) */}
      {activeOrders.length > 0 && (
        <section aria-label="Active orders" className="grid gap-3 sm:grid-cols-2">
          {activeOrders.slice(0, 2).map((order) => {
            const shop = shops.find((s) => s.id === order.shopId);
            const isBillReady =
              order.status === "bill_ready" || order.status === "approved_unpaid";
            const href =
              order.status === "awaiting_shop" || isBillReady
                ? `/c/requests/${order.id}`
                : `/c/orders/${order.id}`;
            return (
              <Link key={order.id} href={href} className="block">
                <Card className="border-[#C7B3A2] bg-[#DFD3B1]">
                  <CardContent className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-[#31310F]">
                        {order.orderNumber} · {isBillReady ? t(language, "reviewBill") : order.status.replaceAll("_", " ")}
                      </p>
                      <p className="truncate text-sm font-bold text-[#31310F]">
                        {language === "hi" ? (shop?.nameHi ?? shop?.name) : shop?.name}
                        {order.totalAmount > 0 ? ` · ${formatINR(order.totalAmount, language)}` : ""}
                      </p>
                    </div>
                    <span className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-[#609E31] px-3.5 text-xs font-semibold text-white">
                      {isBillReady ? t(language, "reviewBill") : t(language, "viewDetails")}
                      <ArrowRight className="size-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </section>
      )}

      {/* (c) Hero Banner with Kirana Shop Image & "Send your list to your shop" */}
      <section className="rounded-3xl border border-[#C7B3A2] bg-[#DFD3B1] p-5 sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-7">
            <h1 className="font-display text-2xl font-extrabold leading-tight text-[#31310F] sm:text-4xl">
              {t(language, "customerHeroTitle")}
            </h1>
            <p className="text-sm text-[#31310F]/85 max-w-lg">
              {t(language, "payAfterApproval")}
            </p>
            <div className="pt-1">
              <Link
                href="/c/list/new"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#609E31] px-6 text-sm font-semibold text-white hover:bg-[#31310F] transition-colors"
              >
                {t(language, "sendListToShop")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <ProductImageTile
              slug="kirana-hero"
              fallbackLabel={
                language === "hi"
                  ? `${BRAND.nameHi} — ${BRAND.neighbourhoodHi}`
                  : `${BRAND.name} — ${BRAND.neighbourhood}`
              }
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-44 sm:h-52 w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* (d) 9 Category Tiles */}
      <section id="categories" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#31310F]">
            {t(language, "shopByCategory")}
          </h2>
          {selectedCat !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedCat("All")}
              className="text-xs font-semibold text-[#609E31] hover:underline"
            >
              {t(language, "showAll")}
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
          {NINE_CATEGORIES.map((cat) => {
            const label = language === "hi" ? cat.hi : cat.en;
            const active = selectedCat === cat.match;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCat((prev) => (prev === cat.match ? "All" : cat.match))
                }
                className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-center transition-all min-h-11 ${
                  active
                    ? "border-[#609E31] bg-[#DFD3B1]"
                    : "border-[#C7B3A2] bg-[#FFFFFF] hover:bg-[#DFD3B1]/50"
                }`}
              >
                <ProductImageTile
                  slug={cat.slug}
                  fallbackLabel={label}
                  className="h-14 w-full rounded-xl"
                />
                <span className="text-[11px] font-semibold text-[#31310F] line-clamp-2">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* (e) Repeat Last Month Card */}
      {savedMonthlyList && (
        <Card className="border-[#C7B3A2] bg-[#31310F] text-[#F1EEEA]">
          <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BFAE56]">
                <RotateCcw className="size-3.5" />
                <span>{t(language, "repeatLastMonth")}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#F1EEEA]">
                {savedMonthlyList.title} ({savedMonthlyList.lines.length} items)
              </h2>
            </div>
            <Link
              href={`/c/list/new?listId=${savedMonthlyList.id}`}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#609E31] px-5 text-sm font-semibold text-white hover:bg-[#BFAE56] hover:text-[#31310F]"
            >
              {t(language, "reorder")} <ArrowRight className="size-4" />
            </Link>
          </CardContent>
        </Card>
      )}

      {/* (f) Kitchen Staples Grid (2 columns at 360px) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#31310F]">
            {language === "hi" ? "रसोई के ज़रूरी सामान" : "Kitchen staples"}
          </h2>
          <Link
            href="/c/list/new"
            className="text-xs font-semibold text-[#609E31] hover:underline"
          >
            {t(language, "sendCustomList")}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {kitchenStaples.map((it) => renderProductCard(it, false))}
        </div>
      </section>

      {/* (g) Fresh Vegetables Horizontal Rail */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#31310F]">
          {language === "hi" ? "ताज़ा सब्ज़ियाँ" : "Fresh vegetables"}
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
          {vegetables.map((it) => renderProductCard(it, true))}
        </div>
      </section>

      {/* (g) Fresh Fruits Horizontal Rail */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#31310F]">
          {language === "hi" ? "ताज़ा फल" : "Fresh fruits"}
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
          {fruits.map((it) => renderProductCard(it, true))}
        </div>
      </section>

      {/* (h) Shops Near You */}
      <section id="shops" className="space-y-3 pt-2 border-t border-[#C7B3A2]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#31310F]">
            {t(language, "shopsNearYou")} ({language === "hi" ? BRAND.neighbourhoodHi : BRAND.neighbourhood})
          </h2>
          <Link
            href="/c/list/new?mode=quote"
            className="text-xs font-semibold text-[#609E31] hover:underline"
          >
            {t(language, "askThreeShops")}
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {filteredShops.map((shop) => {
            const shopName = language === "hi" ? (shop.nameHi ?? shop.name) : shop.name;
            return (
              <Card key={shop.id} className="border-[#C7B3A2] bg-[#FFFFFF] overflow-hidden">
                <CardContent className="space-y-3 p-3.5">
                  <ProductImageTile
                    slug={shop.id}
                    fallbackLabel={shopName}
                    className="h-32 w-full rounded-xl"
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#31310F]">
                        {shopName}
                      </h3>
                      <p className="text-xs text-[#5C5B44]">
                        {shop.address} · {shop.distanceKm} km
                      </p>
                    </div>
                    <Badge className="rounded-full bg-[#DFD3B1] text-[#31310F] shrink-0">
                      <Star className="mr-1 size-3 fill-[#BFAE56] text-[#BFAE56]" />
                      {shop.rating.toFixed(1)} · {t(language, "demoBadge")}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5B44]">
                    <Badge
                      className={
                        shop.isOpen
                          ? "rounded-full bg-[#DFD3B1] text-[#31310F]"
                          : "rounded-full bg-[#F9E5DC] text-[#C74B13]"
                      }
                    >
                      {shop.isOpen
                        ? language === "hi" ? "खुला है" : "Open"
                        : language === "hi" ? "बंद है" : "Closed"}
                    </Badge>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5 text-[#B1B69E]" />
                      {shop.deliverySlots[0]
                        ? slotLabel(shop.deliverySlots[0], language)
                        : shop.openingHours}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/c/shops/${shop.id}`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C7B3A2] px-3 text-xs font-semibold text-[#31310F] hover:bg-[#DFD3B1]"
                    >
                      <Store className="size-3.5 text-[#B1B69E]" /> {t(language, "viewShop")}
                    </Link>
                    <Link
                      href={`/c/list/new?shopId=${shop.id}`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#609E31] px-3 text-xs font-semibold text-white hover:bg-[#31310F]"
                    >
                      {t(language, "sendMyList")}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Product Sheet: Shows nearby shops stocking this item with prices */}
      <Sheet open={Boolean(sheetItem)} onOpenChange={() => setSheetItem(null)}>
        <SheetContent className="bg-[#F1EEEA] flex flex-col">
          {sheetItem && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-xl text-[#31310F]">
                  {language === "hi" ? sheetItem.nameHi : sheetItem.name}
                </SheetTitle>
              </SheetHeader>
              <div className="space-y-4 py-4 flex-1 overflow-y-auto">
                <ProductImageTile
                  slug={sheetItem.imageSlug}
                  fallbackLabel={language === "hi" ? sheetItem.nameHi : sheetItem.name}
                  className="h-40 w-full rounded-2xl"
                />
                <p className="text-xs text-[#5C5B44]">
                  {sheetItem.packSize} · {sheetItem.brand}
                </p>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#31310F]">
                    {language === "hi" ? "पास की दुकानों में कीमत" : "Prices at nearby shops"}
                  </p>
                  {approvedShops.map((shop) => {
                    const out = shop.outOfStockIds.includes(sheetItem.id);
                    const price = shop.priceOverrides?.[sheetItem.id] ?? sheetItem.price;
                    return (
                      <div
                        key={shop.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#C7B3A2] bg-[#FFFFFF] p-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#31310F]">
                            {language === "hi" ? (shop.nameHi ?? shop.name) : shop.name}
                          </p>
                          <p className="text-xs text-[#5C5B44]">
                            {shop.distanceKm} km · {out ? t(language, "notAvailable") : t(language, "available")}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-[#31310F]">
                            {formatINR(price, language)}
                          </span>
                          <Button
                            size="xs"
                            disabled={out}
                            onClick={() => {
                              addToLandingCart(sheetItem.id);
                              setSheetItem(null);
                              router.push(`/c/list/new?shopId=${shop.id}&items=${sheetItem.id}:1`);
                            }}
                          >
                            {t(language, "sendMyList")}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
