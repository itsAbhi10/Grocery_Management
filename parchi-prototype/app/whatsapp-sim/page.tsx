"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BackButton } from "@/components/back-button";
import { HomeButton } from "@/components/home-button";
import { ParchiLogo } from "@/components/parchi-logo";
import { formatINR } from "@/lib/format";
import { statusLabel, t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";
import type { BillLine, ListLine } from "@/lib/types";

export default function WhatsAppSimulatorPage() {
  const language = useParchiStore((s) => s.language);
  const shops = useParchiStore((s) => s.shops);
  const items = useParchiStore((s) => s.items);
  const customers = useParchiStore((s) => s.customers);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const orders = useParchiStore((s) => s.orders);
  const whatsappMessages = useParchiStore((s) => s.whatsappMessages);
  const addWhatsAppMessage = useParchiStore((s) => s.addWhatsAppMessage);
  const resetWhatsAppChat = useParchiStore((s) => s.resetWhatsAppChat);
  const createListAndSendRequests = useParchiStore((s) => s.createListAndSendRequests);
  const sendBillForRequest = useParchiStore((s) => s.sendBillForRequest);
  const createWhatsAppHandoff = useParchiStore((s) => s.createWhatsAppHandoff);

  const [inputText, setInputText] = useState("");
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [awaitingListText, setAwaitingListText] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const approvedShops = shops.filter((s) => s.status === "approved");
  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  function parseChatList(raw: string): ListLine[] {
    const rows = raw
      .split(/[\n,]/)
      .map((r) => r.trim())
      .filter(Boolean);
    return rows.map((row, idx) => {
      const lower = row.toLowerCase();
      const matched = items.find((it) =>
        it.name
          .toLowerCase()
          .split(" ")
          .some((tok) => tok.length > 3 && lower.includes(tok))
      );
      return {
        id: `wa-line-${Date.now()}-${idx}`,
        rawText: row,
        matchedItemId: matched?.id,
        quantity: 1,
        unit: matched?.packSize ?? "1 unit",
        confidence: matched ? "likely" : "unmatched",
      };
    });
  }

  function handleAction(action: string, value?: string, label?: string) {
    if (label) {
      addWhatsAppMessage({ sender: "user", text: label });
    }

    if (action === "hi") {
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? `नमस्ते ${customer.name.split(" ")[0]}! नीचे से अपनी पास की दुकान चुनें:`
            : `Namaste ${customer.name.split(" ")[0]}! Pick a verified shop near you:`,
        buttons: approvedShops.slice(0, 4).map((s) => ({
          label: `${language === "hi" && s.nameHi ? s.nameHi : s.name} (${s.distanceKm} km)`,
          action: "pick_shop",
          value: s.id,
        })),
      });
      return;
    }

    if (action === "pick_shop" && value) {
      setSelectedShopId(value);
      const shop = shops.find((s) => s.id === value);
      const shopName = shop ? (language === "hi" && shop.nameHi ? shop.nameHi : shop.name) : "";
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? `आपने ${shopName} चुना है। आप क्या करना चाहते हैं?`
            : `Selected ${shopName}. What would you like to do?`,
        buttons: [
          { label: t(language, "waSendMyList"), action: "start_list" },
          { label: t(language, "waBrowseItems"), action: "browse_items" },
          { label: t(language, "waHelp"), action: "help" },
        ],
      });
      return;
    }

    if (action === "start_list") {
      setAwaitingListText(true);
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? "नीचे अपने किराना सामान टाइप या पेस्ट करें (कॉमा या नई लाइन से अलग करें), या नमूना सूची टैप करें।"
            : "Type or paste your grocery items below (comma or new line separated), or tap the sample list.",
        buttons: [
          {
            label: t(language, "waUseSampleList"),
            action: "submit_list",
            value: "Aashirvaad Atta 10kg, Tata Toor Dal 1kg, Fortune Oil 1L, Tata Salt 1kg",
          },
        ],
      });
      return;
    }

    if (action === "submit_list" && value) {
      submitListOrder(value);
      return;
    }

    if (action === "browse_items") {
      const shop = shops.find((s) => s.id === selectedShopId) ?? approvedShops[0];
      const shopName = shop ? (language === "hi" && shop.nameHi ? shop.nameHi : shop.name) : "";
      const top = items
        .slice(0, 4)
        .map(
          (i) =>
            `• ${language === "hi" && i.nameHi ? i.nameHi : i.name} (${i.packSize}) — ${formatINR(i.price, language)}`
        )
        .join("\n");
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? `${shopName} पर लोकप्रिय सामान:\n${top}\n\nऑर्डर करने के लिए '${t(language, "waSendMyList")}' दबाएं।`
            : `Popular items at ${shopName}:\n${top}\n\nTap 'Send my list' to order or open the full shop page in Nitya.`,
        buttons: [
          { label: t(language, "waSendMyList"), action: "start_list" },
          { label: t(language, "waHelp"), action: "help" },
        ],
      });
      return;
    }

    if (action === "help") {
      addWhatsAppMessage({
        sender: "bot",
        text: language === "hi" ? "आज हम आपकी क्या मदद कर सकते हैं?" : "How can we help you today?",
        buttons: [
          { label: t(language, "waOrderStatus"), action: "help_status" },
          { label: t(language, "waMissingItem"), action: "help_missing" },
          { label: t(language, "waTalkToPerson"), action: "help_human" },
        ],
      });
      return;
    }

    if (action === "help_status") {
      const latest = orders.find((o) => o.customerId === customer.id);
      addWhatsAppMessage({
        sender: "bot",
        text: latest
          ? language === "hi"
            ? `आपका नवीनतम ऑर्डर ${latest.orderNumber} अभी: ${statusLabel(latest.status, language)} है।`
            : `Your latest order ${latest.orderNumber} is currently: ${statusLabel(latest.status, language)}.`
          : language === "hi"
          ? "अभी आपका कोई सक्रिय ऑर्डर नहीं है।"
          : "You have no active orders right now.",
      });
      return;
    }

    if (action === "help_missing") {
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? "नित्या में अपना डिलीवर हुआ ऑर्डर खोलें और किसी भी गायब या खराब सामान के लिए 'समस्या रिपोर्ट करें' दबाएं।"
            : "Open your delivered order in Nitya and tap 'Report issue' to claim a credit for any missing or damaged item.",
      });
      return;
    }

    if (action === "help_human") {
      createWhatsAppHandoff(
        customer.name,
        customer.phone,
        "Requested human support from WhatsApp simulator"
      );
      addWhatsAppMessage({
        sender: "bot",
        text:
          language === "hi"
            ? "समझ गया! सहायता टीम को सूचित कर दिया गया है और आपका टिकट एडमिन व्हाट्सऐप कंसोल (/a/whatsapp) में है।"
            : "Got it! A support person has been notified and your ticket is now in the Admin WhatsApp Console (/a/whatsapp).",
      });
      toast.success(t(language, "handoffCreatedToast"));
      return;
    }

    if (action === "sim_shop_bill" && value) {
      const ord = orders.find((o) => o.id === value);
      const shop = shops.find((s) => s.id === ord?.shopId);
      if (!ord || !shop) return;

      const sampleLines: BillLine[] = [
        {
          id: `wa-bl-1`,
          listLineId: "wa-ll-1",
          itemId: "item-01",
          name: "Aashirvaad Shudh Chakki Atta",
          packSize: "10 kg",
          quantity: 1,
          unitPrice: 455,
          status: "swap_proposed",
          swap: {
            id: "wa-sw-1",
            proposedItemId: "item-03",
            proposedItemName: "Fortune Chakki Fresh Atta",
            proposedPackSize: "10 kg",
            proposedPrice: 430,
            reason: "Aashirvaad 10kg out of stock today",
            decision: "pending",
          },
        },
        {
          id: `wa-bl-2`,
          listLineId: "wa-ll-2",
          itemId: "item-11",
          name: "Tata Sampann Toor Dal",
          packSize: "1 kg",
          quantity: 1,
          unitPrice: 195,
          status: "available",
        },
        {
          id: `wa-bl-3`,
          listLineId: "wa-ll-3",
          itemId: "item-21",
          name: "Fortune Sunlite Sunflower Oil",
          packSize: "1 L",
          quantity: 1,
          unitPrice: 142,
          status: "available",
        },
      ];

      const bill = sendBillForRequest({
        orderId: ord.id,
        shopId: shop.id,
        lines: sampleLines,
        estimatedDate: ord.preferredDate,
        estimatedSlot: ord.preferredSlot,
        shopNote: "Bill prepared from WhatsApp list.",
      });

      const shopName = language === "hi" && shop.nameHi ? shop.nameHi : shop.name;
      addWhatsAppMessage({
        sender: "shop",
        text:
          language === "hi"
            ? `${shopName} ने आपका बिल (${formatINR(bill.total, language)}, 1 बदलाव प्रस्तावित) भेजा है। भुगतान से पहले समीक्षा करें:`
            : `${shopName} sent your itemised bill (${formatINR(bill.total, language)}, 1 swap proposed). Review & approve before paying:`,
        billLinkOrderId: ord.id,
      });
      toast.success(t(language, "billArrivedToast"));
    }
  }

  function submitListOrder(rawText: string) {
    const shopId = selectedShopId ?? approvedShops[0]?.id;
    if (!shopId) return;
    const shop = shops.find((s) => s.id === shopId);
    const shopName = shop ? (language === "hi" && shop.nameHi ? shop.nameHi : shop.name) : "";
    const parsed = parseChatList(rawText);
    const res = createListAndSendRequests({
      customerId: customer.id,
      title: "WhatsApp Kirana List",
      source: "whatsapp",
      lines: parsed,
      shopIds: [shopId],
      preferredDate: "2026-12-05",
      preferredSlot: shop?.deliverySlots[0] ?? "4:00 PM - 7:00 PM",
      isPrioritySlot: customer.hasPrioritySlotPerk,
      customerNote: "Sent via WhatsApp Simulator",
      saveMonthly: false,
    });
    setAwaitingListText(false);
    setLastOrderId(res.orderIds[0]);

    const echo = parsed.map((l, i) => `${i + 1}. ${l.rawText}`).join("\n");
    addWhatsAppMessage({
      sender: "bot",
      text:
        language === "hi"
          ? `${parsed.length} सामान समझे गए:\n${echo}\n\n${shopName} को भेज दिया गया! यह अब दुकानदार डैशबोर्ड (/s/requests) में दिख रहा है।`
          : `Parsed ${parsed.length} items:\n${echo}\n\nSent to ${shopName}! It is now visible in the Shopkeeper Dashboard (/s/requests). The shop will reply with your bill shortly.`,
      buttons: [
        {
          label: t(language, "waSimShopBill"),
          action: "sim_shop_bill",
          value: res.orderIds[0],
        },
      ],
    });
    toast.success(`${t(language, "orderSentToToast")} ${shopName}`);
  }

  function handleSendText(e: React.FormEvent) {
    e.preventDefault();
    const txt = inputText.trim();
    if (!txt) return;
    setInputText("");
    addWhatsAppMessage({ sender: "user", text: txt });

    if (awaitingListText) {
      submitListOrder(txt);
      return;
    }

    if (/^hi|hello|namaste|hey/i.test(txt)) {
      handleAction("hi");
      return;
    }

    addWhatsAppMessage({
      sender: "bot",
      text:
        language === "hi"
          ? "ऑर्डर शुरू करने के लिए 'Hi' लिखें, या नीचे विकल्प चुनें:"
          : "Type 'Hi' to start ordering, or tap an option below:",
      buttons: [
        { label: t(language, "waSayHi"), action: "hi" },
        { label: t(language, "waHelp"), action: "help" },
      ],
    });
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HomeButton />
          <BackButton fallbackHref="/" />
        </div>
      </div>
      {/* Phone Frame */}
      <div className="overflow-hidden rounded-[28px] border-4 border-brand-green-dark bg-surface-white shadow-xl flex flex-col h-[min(640px,calc(100dvh-10rem))] min-h-[400px]">
        {/* Phone Top Header (Original Nitya styling, no WhatsApp logo) */}
        <div className="flex items-center justify-between bg-brand-green-dark px-4 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <ParchiLogo href="/whatsapp-sim" variant="light" size="sm" />
            <span className="rounded-full bg-accent-turmeric px-2 py-0.5 text-[10px] font-bold text-ink">
              {t(language, "waChatSimBadge")}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              resetWhatsAppChat();
              setSelectedShopId(null);
              setAwaitingListText(false);
              setLastOrderId(null);
              toast.info(t(language, "chatResetToast"));
            }}
            className="inline-flex min-h-8 items-center gap-1 rounded-full bg-white/10 px-2.5 text-xs hover:bg-white/20"
          >
            <RotateCcw className="size-3" /> {t(language, "waResetBtn")}
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-canvas-cream p-3.5 space-y-3">
          {whatsappMessages.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line parchi-card-shadow ${
                    isUser
                      ? "bg-brand-green text-white rounded-br-sm"
                      : msg.sender === "shop"
                      ? "bg-mint-wash text-ink border border-brand-green/30 rounded-bl-sm"
                      : "bg-surface-white text-ink rounded-bl-sm"
                  }`}
                >
                  {msg.text}

                  {msg.billLinkOrderId && (
                    <div className="mt-2.5">
                      <Link
                        href={`/c/requests/${msg.billLinkOrderId}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand-green px-4 text-xs font-semibold text-white hover:bg-brand-green-dark"
                      >
                        <Sparkles className="size-3.5" /> {t(language, "waOpenBillReview")} <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {msg.buttons && msg.buttons.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.buttons.map((b) => (
                      <button
                        key={b.label}
                        type="button"
                        onClick={() => handleAction(b.action, b.value, b.label)}
                        className="min-h-9 rounded-full border border-brand-green bg-surface-white px-3.5 text-xs font-semibold text-brand-green hover:bg-mint-wash transition-colors"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendText}
          className="flex items-center gap-2 border-t border-border bg-surface-white p-2.5"
        >
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              awaitingListText
                ? t(language, "waTypeItemsPlaceholder")
                : t(language, "waTypeHiPlaceholder")
            }
            className="flex-1 min-h-10 text-base sm:text-sm"
          />
          <Button type="submit" size="icon" aria-label={t(language, "sendMessageAria")}>
            <Send className="size-4" />
          </Button>
        </form>
      </div>

      {lastOrderId && (
        <p className="text-center text-xs text-ink-muted">
          <Link href="/s/requests" className="font-semibold text-brand-green underline">
            {t(language, "openShopIncomingLink")}
          </Link>
        </p>
      )}
    </div>
  );
}
