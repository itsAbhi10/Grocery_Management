"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  FileText,
  Mic,
  Plus,
  Search,
  Send,
  Sparkles,
  Square,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { formatINR } from "@/lib/format";
import { t } from "@/lib/i18n";
import { AddressPicker } from "@/components/customer/address-picker";
import { ProductImageTile } from "@/components/product-image-tile";
import { useParchiStore } from "@/lib/store";
import type { DeliverySlot, Item, ListLine, ListSource } from "@/lib/types";

const SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

function parseTextLines(raw: string, catalog: Item[]): ListLine[] {
  const rows = raw
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean);

  return rows.map((row, idx) => {
    const lower = row.toLowerCase();
    // Extract trailing/embedded quantity number if present
    const qtyMatch = lower.match(/\b(\d+)\s*(?:x|pcs|pack|pkt)?\b/);
    const qty = qtyMatch ? Math.max(1, Math.min(20, Number(qtyMatch[1]))) : 1;

    // Simple keyword match against catalog
    let best: Item | undefined;
    let bestScore = 0;
    for (const item of catalog) {
      const tokens = item.name.toLowerCase().split(/\s+/);
      let hits = 0;
      for (const tok of tokens) {
        if (tok.length > 2 && lower.includes(tok)) hits++;
      }
      if (hits > bestScore) {
        bestScore = hits;
        best = item;
      }
    }

    const confidence =
      bestScore >= 2 ? "exact" : bestScore === 1 ? "likely" : "unmatched";

    return {
      id: `line-${Date.now()}-${idx}`,
      rawText: row,
      matchedItemId: bestScore >= 1 ? best?.id : undefined,
      quantity: qty,
      unit: best?.packSize ?? "1 unit",
      confidence,
      note: confidence === "unmatched" ? "Shop will confirm" : undefined,
    };
  });
}

export function CreateListClient({
  initialShopId,
  initialListId,
  initialMode,
  initialItemsParam,
  initialReorderId,
}: {
  initialShopId?: string;
  initialListId?: string;
  initialMode?: string;
  initialItemsParam?: string;
  initialReorderId?: string;
}) {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const items = useParchiStore((s) => s.items);
  const lists = useParchiStore((s) => s.lists);
  const orders = useParchiStore((s) => s.orders);
  const bills = useParchiStore((s) => s.bills);
  const customers = useParchiStore((s) => s.customers);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const createListAndSendRequests = useParchiStore((s) => s.createListAndSendRequests);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const approvedShops = useMemo(
    () => shops.filter((s) => s.status === "approved"),
    [shops]
  );

  const reorderInfo = useMemo(() => {
    if (!initialReorderId) return { lines: null as ListLine[] | null, unavailable: [] as string[] };
    const ord = orders.find((o) => o.id === initialReorderId);
    if (!ord) return { lines: null, unavailable: [] };
    const ordShop = shops.find((s) => s.id === ord.shopId);
    const ordBill = bills.find((b) => b.id === ord.billId || b.requestId === ord.id);
    const ordList = lists.find((l) => l.id === ord.listId);
    const unavailable: string[] = [];

    if (ordShop && ordShop.status !== "approved") {
      unavailable.push(ordShop.name);
    }

    if (ordBill && ordBill.lines.length > 0) {
      const built: ListLine[] = ordBill.lines.map((bl, idx) => {
        const isOut = Boolean(bl.itemId && ordShop?.outOfStockIds.includes(bl.itemId));
        if (isOut) unavailable.push(bl.name);
        return {
          id: `reord-${idx}`,
          rawText: `${bl.name} (${bl.packSize})`,
          matchedItemId: bl.itemId,
          quantity: bl.quantity,
          unit: bl.packSize,
          confidence: "exact",
        };
      });
      return { lines: built, unavailable };
    }
    if (ordList && ordList.lines.length > 0) {
      const built = ordList.lines.map((l, idx) => {
        if (l.matchedItemId && ordShop?.outOfStockIds.includes(l.matchedItemId)) {
          unavailable.push(l.rawText);
        }
        return { ...l, id: `reord-${idx}` };
      });
      return { lines: built, unavailable };
    }
    return { lines: null, unavailable };
  }, [initialReorderId, orders, shops, bills, lists]);

  // Build initial lines from reorderId, listId, itemsParam, or sensible default
  const initialLines = useMemo<ListLine[]>(() => {
    if (reorderInfo.lines && reorderInfo.lines.length > 0) {
      return reorderInfo.lines;
    }
    if (initialListId) {
      const found = lists.find((l) => l.id === initialListId);
      if (found) return structuredClone(found.lines);
    }
    if (initialItemsParam) {
      const pairs = initialItemsParam.split(",").filter(Boolean);
      const parsed: ListLine[] = [];
      pairs.forEach((pair, idx) => {
        const [itemId, qtyStr] = pair.split(":");
        const item = items.find((i) => i.id === itemId);
        if (item) {
          parsed.push({
            id: `init-${idx}`,
            rawText: `${item.name} (${item.packSize})`,
            matchedItemId: item.id,
            quantity: Math.max(1, Number(qtyStr) || 1),
            unit: item.packSize,
            confidence: "exact",
          });
        }
      });
      if (parsed.length > 0) return parsed;
    }
    return [
      {
        id: "def-1",
        rawText: "Aashirvaad Shudh Chakki Atta 10 kg",
        matchedItemId: "item-01",
        quantity: 1,
        unit: "10 kg",
        confidence: "exact",
      },
      {
        id: "def-2",
        rawText: "Tata Sampann Toor Dal 1 kg",
        matchedItemId: "item-11",
        quantity: 2,
        unit: "1 kg",
        confidence: "exact",
      },
    ];
  }, [initialListId, initialItemsParam, lists, items, reorderInfo.lines]);

  const [source, setSource] = useState<ListSource>("typed");
  const [title, setTitle] = useState("Monthly Kirana List");
  const [typedText, setTypedText] = useState(
    "Aashirvaad Shudh Chakki Atta 10kg\nTata Sampann Toor Dal 1kg\nFortune Sunflower Oil 1L\nLoose jeera 100g"
  );
  const [lines, setLines] = useState<ListLine[]>(initialLines);
  const [catSearch, setCatSearch] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  // C5 Send options
  const [sendMode, setSendMode] = useState<"single" | "quote">(
    initialMode === "quote" ? "quote" : "single"
  );
  const [selectedShopIds, setSelectedShopIds] = useState<string[]>(() => {
    if (initialShopId && approvedShops.some((s) => s.id === initialShopId)) {
      return [initialShopId];
    }
    if (initialMode === "quote") {
      return approvedShops.slice(0, 3).map((s) => s.id);
    }
    return approvedShops[0] ? [approvedShops[0].id] : [];
  });
  const [preferredDate, setPreferredDate] = useState("2026-12-05");
  const [preferredSlot, setPreferredSlot] = useState<DeliverySlot>("4:00 PM - 7:00 PM");
  const [usePrioritySlot, setUsePrioritySlot] = useState(customer?.hasPrioritySlotPerk ?? false);
  const [customerNote, setCustomerNote] = useState("");
  const [saveMonthly, setSaveMonthly] = useState(true);

  const filteredCatalog = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    return items
      .filter(
        (i) =>
          !q ||
          i.name.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [items, catSearch]);

  function handleParseTyped() {
    const parsed = parseTextLines(typedText, items);
    if (parsed.length === 0) {
      toast.error("Please type at least one item.");
      return;
    }
    setLines(parsed);
    setSource("typed");
    toast.success(`Parsed ${parsed.length} items`);
  }

  function handleAddFromCatalog(item: Item) {
    setSource("catalogue");
    setLines((prev) => {
      const existing = prev.find((l) => l.matchedItemId === item.id);
      if (existing) {
        return prev.map((l) =>
          l.id === existing.id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [
        ...prev,
        {
          id: `cat-${Date.now()}-${item.id}`,
          rawText: `${item.name} (${item.packSize})`,
          matchedItemId: item.id,
          quantity: 1,
          unit: item.packSize,
          confidence: "exact",
        },
      ];
    });
    toast.success(`Added ${item.name}`);
  }

  function handleLoadHandwrittenMock() {
    setSource("photo");
    setLines([
      { id: "ph-1", rawText: "Chakki Atta 10kg", matchedItemId: "item-01", quantity: 1, unit: "10 kg", confidence: "likely" },
      { id: "ph-2", rawText: "Toor Dal 2kg", matchedItemId: "item-11", quantity: 2, unit: "1 kg", confidence: "exact" },
      { id: "ph-3", rawText: "Mustard Oil 1L", matchedItemId: "item-22", quantity: 1, unit: "1 L", confidence: "exact" },
      { id: "ph-4", rawText: "Tata Salt 1kg", matchedItemId: "item-29", quantity: 2, unit: "1 kg", confidence: "exact" },
      { id: "ph-5", rawText: "Poja supari & camphor", quantity: 1, unit: "1 pkt", confidence: "unmatched", note: "Shop will confirm" },
    ]);
    toast.success("Handwritten parchi scanned & parsed");
  }

  function handleToggleVoice() {
    if (!isRecording) {
      setIsRecording(true);
      return;
    }
    setIsRecording(false);
    setSource("voice");
    setLines([
      { id: "vc-1", rawText: "Amul Taaza Milk 1L", matchedItemId: "item-39", quantity: 2, unit: "1 L", confidence: "exact" },
      { id: "vc-2", rawText: "Harvest Gold Bread", matchedItemId: "item-44", quantity: 1, unit: "400 g", confidence: "exact" },
      { id: "vc-3", rawText: "Amul Fresh Paneer 200g", matchedItemId: "item-42", quantity: 1, unit: "200 g", confidence: "exact" },
      { id: "vc-4", rawText: "Fresh coriander bunch", quantity: 1, unit: "1 bunch", confidence: "unmatched", note: "Shop will confirm" },
    ]);
    toast.success("Voice note transcribed into 4 items");
  }

  function toggleShop(shopId: string) {
    if (sendMode === "single") {
      setSelectedShopIds([shopId]);
      return;
    }
    setSelectedShopIds((prev) => {
      if (prev.includes(shopId)) return prev.filter((id) => id !== shopId);
      if (prev.length >= 3) {
        toast.info("You can ask up to 3 shops for a quote.");
        return prev;
      }
      return [...prev, shopId];
    });
  }

  function handleSend() {
    if (lines.length === 0) {
      toast.error("Add at least one item to your list before sending.");
      return;
    }
    if (selectedShopIds.length === 0) {
      toast.error("Please select at least one shop.");
      return;
    }
    const res = createListAndSendRequests({
      customerId: customer.id,
      title,
      source,
      lines,
      shopIds: selectedShopIds,
      preferredDate,
      preferredSlot,
      isPrioritySlot: usePrioritySlot,
      customerNote: customerNote.trim() || undefined,
      saveMonthly,
    });
    toast.success(
      selectedShopIds.length > 1
        ? `Sent quote request to ${selectedShopIds.length} shops!`
        : "List sent! Waiting for shopkeeper to confirm bill."
    );
    router.replace(`/c/requests/${res.orderIds[0]}`);
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-brand-green">
          Create your kirana list
        </h1>
        <p className="text-sm text-ink-muted">
          Type, pick items, scan a handwritten note, or record a voice note.
        </p>
      </div>

      {/* C4: 4 Ways to Create a List */}
      <Card className="parchi-card-shadow">
        <CardContent className="pt-4">
          <Tabs defaultValue="type" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4 h-auto p-1">
              <TabsTrigger value="type" className="min-h-10 text-xs gap-1">
                <FileText className="size-3.5" /> Type
              </TabsTrigger>
              <TabsTrigger value="catalog" className="min-h-10 text-xs gap-1">
                <Plus className="size-3.5" /> Pick
              </TabsTrigger>
              <TabsTrigger value="photo" className="min-h-10 text-xs gap-1">
                <Camera className="size-3.5" /> Photo
              </TabsTrigger>
              <TabsTrigger value="voice" className="min-h-10 text-xs gap-1">
                <Mic className="size-3.5" /> Voice
              </TabsTrigger>
            </TabsList>

            <TabsContent value="type" className="space-y-3">
              <Label htmlFor="typed-list">One item per line</Label>
              <Textarea
                id="typed-list"
                rows={5}
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                placeholder="Aashirvaad Atta 10kg&#10;Toor Dal 2kg&#10;Loose jeera 100g"
                className="rounded-xl bg-surface-white"
              />
              <Button type="button" onClick={handleParseTyped} variant="secondary" className="w-full">
                Parse list items
              </Button>
            </TabsContent>

            <TabsContent value="catalog" className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 size-4 text-ink-muted" />
                <Input
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  placeholder="Search 60 everyday items..."
                  className="pl-10"
                />
              </div>
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                {filteredCatalog.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-surface-white px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ProductImageTile
                        slug={item.imageSlug}
                        fallbackLabel={item.name}
                        sizes="44px"
                        className="size-11 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{item.name}</p>
                        <p className="text-xs text-ink-muted">
                          {item.packSize} | {formatINR(item.price)}
                        </p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleAddFromCatalog(item)}
                    >
                      <Plus className="size-3.5" /> Add
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="photo" className="space-y-3">
              <div className="rounded-xl border border-dashed border-brand-green/50 bg-canvas-cream p-4 space-y-3">
                <p className="text-xs font-semibold text-brand-green">
                  Sample handwritten parchi (mock)
                </p>
                <div className="rounded-lg bg-white p-3 tabular-nums text-xs text-ink border border-border space-y-1 shadow-xs">
                  <p>1. Chakki Atta - 10kg</p>
                  <p>2. Toor Dal - 2kg</p>
                  <p>3. Mustard Oil - 1L</p>
                  <p>4. Tata Salt - 2 pkt</p>
                  <p>5. Pooja supari & camphor</p>
                </div>
                <Button type="button" onClick={handleLoadHandwrittenMock} className="w-full">
                  <Camera className="size-4" /> Use parsed handwritten list
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="voice" className="space-y-3">
              <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-canvas-cream p-5 text-center">
                <Button
                  type="button"
                  variant={isRecording ? "destructive" : "default"}
                  onClick={handleToggleVoice}
                  className="min-w-52"
                >
                  {isRecording ? (
                    <>
                      <Square className="size-4" /> Stop & transcribe
                    </>
                  ) : (
                    <>
                      <Mic className="size-4" /> Tap to record voice note
                    </>
                  )}
                </Button>
                <p className="text-xs text-ink-muted">
                  {isRecording
                    ? "Listening... \"2 litre Amul Taaza, 1 Harvest Gold bread, 200g paneer, 1 bunch dhaniya\""
                    : "Mock voice note: tap record, then stop to see parsed items."}
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Parsed Items Preview */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="font-display text-lg">
              Your list ({lines.length} items)
            </CardTitle>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-label="List title"
              className="max-w-44 min-h-10 text-base sm:text-sm"
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {lines.length === 0 ? (
            <p className="py-4 text-center text-sm text-ink-muted">
              Your list is empty. Add items above.
            </p>
          ) : (
            lines.map((line) => {
              const matched = line.matchedItemId
                ? items.find((it) => it.id === line.matchedItemId)
                : undefined;
              return (
              <div
                key={line.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-canvas-cream/60 px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {matched && (
                    <ProductImageTile
                      slug={matched.imageSlug}
                      fallbackLabel={matched.name}
                      sizes="40px"
                      className="size-10 shrink-0 rounded-lg"
                    />
                  )}
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-ink truncate">{line.rawText}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-ink-muted">
                        Qty: {line.quantity} ({line.unit})
                      </span>
                      <Badge
                        className={
                          line.confidence === "exact"
                            ? "rounded-full bg-mint-wash text-brand-green-dark text-[10px]"
                            : line.confidence === "likely"
                            ? "rounded-full bg-warning-wash text-warning-ink text-[10px]"
                            : "rounded-full bg-muted text-ink-muted text-[10px]"
                        }
                      >
                        {line.confidence === "exact"
                          ? "Exact match"
                          : line.confidence === "likely"
                          ? "Likely match"
                          : "Shop will confirm"}
                      </Badge>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${line.rawText}`}
                  onClick={() => setLines((prev) => prev.filter((l) => l.id !== line.id))}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-danger-wash hover:text-danger"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* C5: Choose Shop(s) & Slot */}
      <Card className="parchi-card-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">Choose shop & delivery slot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setSendMode("single");
                setSelectedShopIds((prev) => (prev[0] ? [prev[0]] : approvedShops[0] ? [approvedShops[0].id] : []));
              }}
              className={`min-h-11 rounded-full px-3 text-xs font-semibold border transition-colors ${
                sendMode === "single"
                  ? "border-brand-green bg-brand-green text-white"
                  : "border-border bg-surface-white text-ink"
              }`}
            >
              Send to my shop
            </button>
            <button
              type="button"
              onClick={() => {
                setSendMode("quote");
                setSelectedShopIds(approvedShops.slice(0, 3).map((s) => s.id));
              }}
              className={`min-h-11 rounded-full px-3 text-xs font-semibold border transition-colors ${
                sendMode === "quote"
                  ? "border-brand-green bg-brand-green text-white"
                  : "border-border bg-surface-white text-ink"
              }`}
            >
              Ask up to 3 shops
            </button>
          </div>

          <div className="space-y-2">
            {approvedShops.map((shop) => {
              const selected = selectedShopIds.includes(shop.id);
              return (
                <button
                  key={shop.id}
                  type="button"
                  onClick={() => toggleShop(shop.id)}
                  className={`flex w-full min-h-12 items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-brand-green bg-mint-wash"
                      : "border-border bg-surface-white hover:bg-muted/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{shop.name}</p>
                    <p className="text-xs text-ink-muted">
                      {shop.distanceKm} km | Delivery{" "}
                      {shop.deliveryFee === 0 ? "Free" : formatINR(shop.deliveryFee)}
                    </p>
                  </div>
                  <span
                    className={`flex size-6 items-center justify-center rounded-full border ${
                      selected
                        ? "border-brand-green bg-brand-green text-white"
                        : "border-border bg-white"
                    }`}
                  >
                    {selected && <Check className="size-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          <AddressPicker />

          {reorderInfo.unavailable.length > 0 && (
            <div
              role="status"
              className="rounded-[8px] border border-danger/30 bg-danger-wash px-3.5 py-2.5 text-xs font-semibold text-danger"
            >
              {t(language, "reorderUnavailableFlag")}: {reorderInfo.unavailable.join(", ")}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="pref-date">Delivery date</Label>
              <Input
                id="pref-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pref-slot">Preferred time slot</Label>
              <select
                id="pref-slot"
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value as DeliverySlot)}
                className="min-h-11 w-full rounded-xl border border-input bg-surface-white px-3 text-sm"
              >
                {SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {customer?.hasPrioritySlotPerk && (
            <div className="flex items-center justify-between rounded-xl bg-accent-turmeric px-3.5 py-2.5 text-ink">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Sparkles className="size-4" />
                <span>Use unlocked Priority Delivery Slot</span>
              </div>
              <Checkbox
                checked={usePrioritySlot}
                onCheckedChange={(v) => setUsePrioritySlot(Boolean(v))}
                aria-label="Use priority delivery slot"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="cust-note">Note for shopkeeper (optional)</Label>
            <Input
              id="cust-note"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="e.g. Please send fresh curd, call on intercom"
            />
          </div>

          <label className="flex min-h-11 items-center gap-2.5 text-sm text-ink cursor-pointer">
            <Checkbox
              checked={saveMonthly}
              onCheckedChange={(v) => setSaveMonthly(Boolean(v))}
            />
            <span>Save as a monthly list for 1-tap repeat</span>
          </label>

          <Button onClick={handleSend} className="w-full" size="lg">
            <Send className="size-4" />
            {sendMode === "quote"
              ? `Request quotes from ${selectedShopIds.length} shops`
              : "Send list to shop"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
