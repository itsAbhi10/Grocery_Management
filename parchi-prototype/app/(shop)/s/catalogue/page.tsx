"use client";

import { useMemo, useState } from "react";
import { Search, Upload } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShopApprovalGate, ShopHeaderBar } from "@/components/shop/shop-gate";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopCataloguePage() {
  const language = useParchiStore((s) => s.language);
  const activeShopId = useParchiStore((s) => s.activeShopId);
  const shops = useParchiStore((s) => s.shops);
  const items = useParchiStore((s) => s.items);
  const toggleItemStock = useParchiStore((s) => s.toggleItemStock);
  const updateItemPrice = useParchiStore((s) => s.updateItemPrice);

  const [query, setQuery] = useState("");
  const shop = shops.find((s) => s.id === activeShopId) ?? shops[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.nameHi.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.brand.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div>
      <ShopHeaderBar
        title={t(language, "catalogueTitle")}
        subtitle={t(language, "catalogueSubtitle")}
      />

      <ShopApprovalGate>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-56 max-w-sm">
              <Search className="absolute left-3.5 top-3.5 size-4 text-[#B1B69E]" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(language, "searchGroceries")}
                className="pl-10 text-base sm:text-sm"
              />
            </div>

            <Button
              variant="outline"
              onClick={() =>
                toast.success("Bulk price sheet (CSV) uploaded — mock sync complete")
              }
            >
              <Upload className="size-4" /> {t(language, "bulkUploadCsv")}
            </Button>
          </div>

          {/* Mobile Card List (< 768px) */}
          <div className="space-y-2.5 md:hidden">
            {filtered.map((item) => {
              const isOut = shop?.outOfStockIds.includes(item.id) ?? false;
              const currentPrice = shop?.priceOverrides?.[item.id] ?? item.price;
              const displayName = language === "hi" ? item.nameHi : item.name;
              return (
                <Card key={item.id} className="border-[#C7B3A2] bg-[#FFFFFF]">
                  <CardContent className="space-y-2.5 p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-bold text-[#31310F]">
                          {displayName}
                        </p>
                        <p className="text-xs text-[#5C5B44]">
                          {item.category} · {item.packSize}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Switch
                          checked={!isOut}
                          onCheckedChange={() => {
                            toggleItemStock(shop.id, item.id);
                            toast.info(
                              `${displayName}: ${isOut ? t(language, "inStockLabel") : t(language, "outOfStockLabel")}`
                            );
                          }}
                          aria-label={`Toggle stock for ${displayName}`}
                        />
                        <span className="text-xs font-semibold text-[#31310F]">
                          {isOut ? t(language, "outOfStockLabel") : t(language, "inStockLabel")}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#C7B3A2]/40">
                      <span className="text-xs text-[#5C5B44]">Price (₹)</span>
                      <Input
                        type="number"
                        inputMode="numeric"
                        value={currentPrice}
                        aria-label={`Price for ${displayName}`}
                        onChange={(e) =>
                          updateItemPrice(
                            shop.id,
                            item.id,
                            Math.max(1, Number(e.target.value) || item.price)
                          )
                        }
                        className="w-28 min-h-10 text-base"
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Desktop Table (>= 768px) */}
          <Card className="hidden md:block parchi-card-shadow overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/60">
                  <TableRow className="h-10">
                    <TableHead>Item</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Pack</TableHead>
                    <TableHead>Price (₹)</TableHead>
                    <TableHead>Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((item) => {
                    const isOut = shop?.outOfStockIds.includes(item.id) ?? false;
                    const currentPrice = shop?.priceOverrides?.[item.id] ?? item.price;
                    const displayName = language === "hi" ? item.nameHi : item.name;

                    return (
                      <TableRow key={item.id} className="h-11">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <span>{displayName}</span>
                            {item.lowStock && (
                              <Badge className="rounded-full bg-warning-wash text-warning-ink text-[10px]">
                                Low stock
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-ink-muted">{item.category}</TableCell>
                        <TableCell className="text-xs">{item.packSize}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            inputMode="numeric"
                            value={currentPrice}
                            aria-label={`Price for ${displayName}`}
                            onChange={(e) =>
                              updateItemPrice(
                                shop.id,
                                item.id,
                                Math.max(1, Number(e.target.value) || item.price)
                              )
                            }
                            className="w-24 min-h-8 h-8 text-xs"
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={!isOut}
                              onCheckedChange={() => {
                                toggleItemStock(shop.id, item.id);
                                toast.info(
                                  `${displayName}: ${isOut ? t(language, "inStockLabel") : t(language, "outOfStockLabel")}`
                                );
                              }}
                              aria-label={`Toggle stock for ${displayName}`}
                            />
                            <span className="text-xs text-ink-muted">
                              {isOut ? t(language, "outOfStockLabel") : t(language, "inStockLabel")}
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </ShopApprovalGate>
    </div>
  );
}
