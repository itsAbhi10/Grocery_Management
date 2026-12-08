"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AdminSettings,
  AuditEntry,
  Bill,
  BillLine,
  Claim,
  Customer,
  DeliverySlot,
  Item,
  List,
  ListLine,
  Order,
  OrderStatus,
  PaymentMethod,
  Shop,
  ShopApproval,
  ShopStatus,
  WhatsAppHandoff,
  WhatsAppMessage,
} from "@/lib/types";
import type { Language } from "@/lib/i18n";
import {
  MOCK_APPROVALS,
  MOCK_AUDIT_LOG,
  MOCK_BILLS,
  MOCK_CLAIMS,
  MOCK_CUSTOMERS,
  MOCK_ITEMS,
  MOCK_LISTS,
  MOCK_ORDERS,
  MOCK_SHOPS,
  MOCK_WHATSAPP_HANDOFFS,
} from "@/lib/mock";

const DEFAULT_SETTINGS: AdminSettings = {
  commissionRatePct: 5,
  upiFeePct: 0,
  cardFeePct: 2,
  deliveryModel: "shop_delivers",
  prioritySlotThreshold: 3,
};

const INITIAL_WA_MESSAGES: WhatsAppMessage[] = [
  {
    id: "wa-init-1",
    sender: "bot",
    text: "Namaste! Welcome to Nitya on WhatsApp. Type 'Hi' or tap below to send your monthly kirana list to a nearby approved shop.",
    timestamp: "2026-12-05T09:00:00.000Z",
    buttons: [{ label: "Say Hi", action: "hi" }],
  },
];

export interface ParchiStoreState {
  language: Language;
  demoBarDismissed: boolean;
  activeCustomerId: string;
  customerLoggedIn: boolean;
  customerSessionActive: boolean;
  shopSessionActive: boolean;
  adminSessionActive: boolean;
  activeShopId: string;

  shops: Shop[];
  items: Item[];
  customers: Customer[];
  lists: List[];
  orders: Order[];
  bills: Bill[];
  claims: Claim[];
  approvals: ShopApproval[];
  settings: AdminSettings;
  whatsappHandoffs: WhatsAppHandoff[];
  auditLog: AuditEntry[];
  whatsappMessages: WhatsAppMessage[];
  landingCart: Record<string, number>;
  wishlistIds: string[];
  recentlyViewedIds: string[];
  mobileViewByModule: { customer: boolean; shop: boolean };
  mobileViewWidthByModule: { customer: 360 | 390 | 430; shop: 360 | 390 | 430 };

  setLanguage: (lang: Language) => void;
  setMobileView: (mod: "customer" | "shop", enabled: boolean) => void;
  setMobileViewWidth: (mod: "customer" | "shop", width: 360 | 390 | 430) => void;
  turnOffAllMobileViews: () => void;
  setDemoBarDismissed: (dismissed: boolean) => void;
  setActiveCustomer: (customerId: string) => void;
  setCustomerLoggedIn: (loggedIn: boolean) => void;
  loginRole: (role: "customer" | "shop" | "admin") => void;
  logoutRole: (role: "customer" | "shop" | "admin") => void;
  setActiveShop: (shopId: string) => void;
  resetDemoData: () => void;
  addToLandingCart: (itemId: string) => void;
  updateLandingCartQty: (itemId: string, delta: number) => void;
  clearLandingCart: () => void;
  toggleWishlist: (itemId: string) => void;
  markRecentlyViewed: (itemId: string) => void;

  // Customer actions
  createListAndSendRequests: (params: {
    customerId: string;
    title: string;
    source: List["source"];
    lines: ListLine[];
    shopIds: string[];
    preferredDate: string;
    preferredSlot: DeliverySlot;
    isPrioritySlot: boolean;
    customerNote?: string;
    saveMonthly?: boolean;
  }) => { listId: string; orderIds: string[]; requestGroupId?: string };

  decideSwap: (billId: string, billLineId: string, decision: "accepted" | "skipped") => void;
  chooseQuoteShop: (orderId: string) => void;
  approveBillAndPay: (orderId: string, paymentMethod: PaymentMethod, simulateFailure?: boolean) => boolean;
  rateOrder: (orderId: string, rating: number, note?: string) => void;
  raiseClaim: (params: {
    orderId: string;
    customerId: string;
    shopId: string;
    affectedItemName: string;
    reason: Claim["reason"];
    description: string;
    hasPhotoMock: boolean;
    requestedAmount: number;
  }) => Claim;
  updateSavedList: (listId: string, patch: Partial<List>) => void;
  updateCustomerProfile: (customerId: string, patch: Partial<Customer>) => void;

  // Shopkeeper actions
  loginShopByPhone: (phone: string) => { ok: true; shop: Shop } | { ok: false };
  registerShop: (params: {
    name: string;
    ownerName: string;
    phone: string;
    address: string;
    area: string;
    openingHours: string;
    minOrder: number;
    deliveryFee: number;
  }) => Shop | null;
  sendBillForRequest: (params: {
    orderId: string;
    shopId: string;
    lines: BillLine[];
    estimatedDate: string;
    estimatedSlot: DeliverySlot;
    shopNote?: string;
  }) => Bill;
  declineRequest: (orderId: string, reason: string) => void;
  advanceOrderStatus: (orderId: string, nextStatus: OrderStatus, label: string) => void;
  toggleItemStock: (shopId: string, itemId: string) => void;
  updateItemPrice: (shopId: string, itemId: string, price: number) => void;
  resolveClaimByShop: (claimId: string, action: "credit" | "dispute", note: string) => void;
  updateShopSettings: (shopId: string, patch: Partial<Shop>) => void;

  // Admin actions
  adminCreateShop: (params: {
    name: string;
    nameHi?: string;
    ownerName: string;
    phone: string;
    address: string;
    area: string;
    distanceKm: number;
    openingHours: string;
    deliverySlots: DeliverySlot[];
    minOrder: number;
    deliveryFee: number;
    status: "approved" | "suspended";
    docs: { type: "shop_licence" | "shop_act" | "fssai" | "gst" | "id_proof"; label: string; fileName: string; verified: boolean }[];
  }) => Shop;
  adminUpdateShop: (shopId: string, patch: Partial<Shop>) => void;
  decideShopApproval: (
    approvalId: string,
    decision: "approved" | "needs_more_info" | "rejected",
    remarks?: string
  ) => void;
  toggleShopSuspension: (shopId: string) => void;
  toggleCustomerBlock: (customerId: string) => void;
  resolveClaimByAdmin: (
    claimId: string,
    decision: "credited" | "partial_credit" | "resolved_shop",
    creditedAmount: number,
    note: string
  ) => void;
  updateAdminSettings: (patch: Partial<AdminSettings>) => void;

  // WhatsApp actions
  addWhatsAppMessage: (msg: Omit<WhatsAppMessage, "id" | "timestamp">) => void;
  resetWhatsAppChat: () => void;
  createWhatsAppHandoff: (customerName: string, phone: string, topic: string) => void;
  resolveWhatsAppHandoff: (handoffId: string) => void;
}

function calcBillTotals(lines: BillLine[], deliveryFee: number) {
  let itemsSubtotal = 0;
  for (const line of lines) {
    if (line.status === "available") {
      itemsSubtotal += line.unitPrice * line.quantity;
    } else if (line.status === "swap_proposed" && line.swap) {
      if (line.swap.decision === "accepted") {
        itemsSubtotal += line.swap.proposedPrice * line.quantity;
      } else if (line.swap.decision === "pending") {
        itemsSubtotal += line.swap.proposedPrice * line.quantity;
      }
    }
  }
  return { itemsSubtotal, total: itemsSubtotal + deliveryFee };
}

function getInitialData() {
  return {
    language: "en" as Language,
    demoBarDismissed: false,
    activeCustomerId: "cust-01",
    customerLoggedIn: true,
    customerSessionActive: true,
    shopSessionActive: true,
    adminSessionActive: true,
    activeShopId: "shop-sharma",
    shops: structuredClone(MOCK_SHOPS),
    items: structuredClone(MOCK_ITEMS),
    customers: structuredClone(MOCK_CUSTOMERS),
    lists: structuredClone(MOCK_LISTS),
    orders: structuredClone(MOCK_ORDERS),
    bills: structuredClone(MOCK_BILLS),
    claims: structuredClone(MOCK_CLAIMS),
    approvals: structuredClone(MOCK_APPROVALS),
    settings: { ...DEFAULT_SETTINGS },
    whatsappHandoffs: structuredClone(MOCK_WHATSAPP_HANDOFFS),
    auditLog: structuredClone(MOCK_AUDIT_LOG),
    whatsappMessages: structuredClone(INITIAL_WA_MESSAGES),
    landingCart: {} as Record<string, number>,
    wishlistIds: ["item-01", "item-24", "item-39"] as string[],
    recentlyViewedIds: ["item-11", "item-46", "item-44", "item-52"] as string[],
    mobileViewByModule: { customer: false, shop: false },
    mobileViewWidthByModule: { customer: 390 as const, shop: 390 as const },
  };
}

export const useParchiStore = create<ParchiStoreState>()(
  persist(
    (set, get) => ({
      ...getInitialData(),

      setLanguage: (language) => set({ language }),
      setMobileView: (mod, enabled) =>
        set((s) => ({
          mobileViewByModule: { ...s.mobileViewByModule, [mod]: enabled },
        })),
      setMobileViewWidth: (mod, width) =>
        set((s) => ({
          mobileViewWidthByModule: { ...s.mobileViewWidthByModule, [mod]: width },
        })),
      turnOffAllMobileViews: () =>
        set({ mobileViewByModule: { customer: false, shop: false } }),
      setDemoBarDismissed: (demoBarDismissed) => set({ demoBarDismissed }),
      setActiveCustomer: (activeCustomerId) => set({ activeCustomerId }),
      setCustomerLoggedIn: (customerLoggedIn) =>
        set({ customerLoggedIn, customerSessionActive: customerLoggedIn }),
      loginRole: (role) => {
        if (role === "customer") {
          set({ customerSessionActive: true, customerLoggedIn: true });
        } else if (role === "shop") {
          set({ shopSessionActive: true });
        } else {
          set({ adminSessionActive: true });
        }
      },
      logoutRole: (role) => {
        if (role === "customer") {
          set({
            customerSessionActive: false,
            customerLoggedIn: false,
            landingCart: {},
          });
        } else if (role === "shop") {
          set({ shopSessionActive: false });
        } else {
          set({ adminSessionActive: false });
        }
      },
      setActiveShop: (activeShopId) => set({ activeShopId }),
      resetDemoData: () => set(getInitialData()),

      addToLandingCart: (itemId) =>
        set((s) => ({
          landingCart: {
            ...s.landingCart,
            [itemId]: (s.landingCart[itemId] ?? 0) + 1,
          },
        })),

      updateLandingCartQty: (itemId, delta) =>
        set((s) => {
          const next = Math.max(0, (s.landingCart[itemId] ?? 0) + delta);
          const copy = { ...s.landingCart };
          if (next === 0) delete copy[itemId];
          else copy[itemId] = next;
          return { landingCart: copy };
        }),

      clearLandingCart: () => set({ landingCart: {} }),

      toggleWishlist: (itemId) =>
        set((s) => ({
          wishlistIds: s.wishlistIds.includes(itemId)
            ? s.wishlistIds.filter((id) => id !== itemId)
            : [itemId, ...s.wishlistIds],
        })),

      markRecentlyViewed: (itemId) =>
        set((s) => ({
          recentlyViewedIds: [
            itemId,
            ...s.recentlyViewedIds.filter((id) => id !== itemId),
          ].slice(0, 8),
        })),

      createListAndSendRequests: (params) => {
        const now = new Date().toISOString();
        const listId = `list-${Date.now()}`;
        const newList: List = {
          id: listId,
          customerId: params.customerId,
          title: params.title || "Monthly Kirana List",
          source: params.source,
          lines: params.lines,
          isSavedMonthly: Boolean(params.saveMonthly),
          reminderDayOfMonth: params.saveMonthly ? 5 : undefined,
          lastOrderedAt: now,
          createdAt: now,
        };

        const isQuoteRequest = params.shopIds.length > 1;
        const requestGroupId = isQuoteRequest ? `grp-${Date.now()}` : undefined;
        const state = get();
        const orderIds: string[] = [];
        const newOrders: Order[] = params.shopIds.map((shopId, idx) => {
          const shop = state.shops.find((s) => s.id === shopId);
          const ordId = `ord-${Date.now()}-${idx}`;
          orderIds.push(ordId);
          return {
            id: ordId,
            orderNumber: `PRC-${2100 + state.orders.length + idx}`,
            requestGroupId,
            isQuoteRequest,
            customerId: params.customerId,
            shopId,
            listId,
            status: "awaiting_shop",
            preferredDate: params.preferredDate,
            preferredSlot: params.preferredSlot,
            isPrioritySlot: params.isPrioritySlot,
            customerNote: params.customerNote,
            paymentStatus: "unpaid",
            itemsTotal: 0,
            deliveryFee: shop?.deliveryFee ?? 20,
            totalAmount: 0,
            timeline: [
              {
                status: "awaiting_shop",
                label: `List sent to ${shop?.name ?? "shop"}`,
                timestamp: now,
              },
            ],
            createdAt: now,
            updatedAt: now,
          };
        });

        set((s) => ({
          lists: [newList, ...s.lists],
          orders: [...newOrders, ...s.orders],
        }));

        return { listId, orderIds, requestGroupId };
      },

      decideSwap: (billId, billLineId, decision) => {
        set((s) => {
          const bills = s.bills.map((b) => {
            if (b.id !== billId) return b;
            const lines = b.lines.map((line) => {
              if (line.id !== billLineId || !line.swap) return line;
              return { ...line, swap: { ...line.swap, decision } };
            });
            const totals = calcBillTotals(lines, b.deliveryFee);
            return { ...b, lines, itemsSubtotal: totals.itemsSubtotal, total: totals.total };
          });
          const updatedBill = bills.find((b) => b.id === billId);
          const orders = s.orders.map((o) =>
            o.billId === billId && updatedBill
              ? {
                  ...o,
                  itemsTotal: updatedBill.itemsSubtotal,
                  totalAmount: updatedBill.total,
                  updatedAt: new Date().toISOString(),
                }
              : o
          );
          return { bills, orders };
        });
      },

      chooseQuoteShop: (orderId) => {
        const now = new Date().toISOString();
        set((s) => {
          const chosen = s.orders.find((o) => o.id === orderId);
          if (!chosen || !chosen.requestGroupId) return s;
          const orders = s.orders.map((o) => {
            if (o.requestGroupId !== chosen.requestGroupId) return o;
            if (o.id === orderId) return o;
            return {
              ...o,
              status: "cancelled" as OrderStatus,
              timeline: [
                ...o.timeline,
                { status: "cancelled", label: "Closed — customer chose another shop", timestamp: now },
              ],
              updatedAt: now,
            };
          });
          return { orders };
        });
      },

      approveBillAndPay: (orderId, paymentMethod, simulateFailure = false) => {
        const now = new Date().toISOString();
        if (simulateFailure) {
          set((s) => ({
            orders: s.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status: "approved_unpaid",
                    paymentMethod,
                    paymentStatus: "failed",
                    updatedAt: now,
                  }
                : o
            ),
          }));
          return false;
        }

        set((s) => {
          const target = s.orders.find((o) => o.id === orderId);
          const bills = s.bills.map((b) =>
            b.id === target?.billId ? { ...b, status: "approved" as const } : b
          );
          const orders = s.orders.map((o) => {
            if (o.id !== orderId) return o;
            return {
              ...o,
              status: "paid" as OrderStatus,
              paymentMethod,
              paymentStatus: "paid" as const,
              timeline: [
                ...o.timeline,
                { status: "paid", label: `Bill approved & paid via ${paymentMethod.toUpperCase()}`, timestamp: now },
              ],
              updatedAt: now,
            };
          });
          const customers = s.customers.map((c) => {
            if (c.id !== target?.customerId) return c;
            const nextCount = c.consecutiveMonthlyOrders + 1;
            return {
              ...c,
              consecutiveMonthlyOrders: nextCount,
              hasPrioritySlotPerk: nextCount >= s.settings.prioritySlotThreshold,
            };
          });
          return { bills, orders, customers };
        });
        return true;
      },

      rateOrder: (orderId, rating, note) => {
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId ? { ...o, rating, ratingNote: note } : o
          ),
        }));
      },

      raiseClaim: (params) => {
        const claim: Claim = {
          id: `clm-${Date.now()}`,
          ...params,
          creditedAmount: 0,
          status: "open",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ claims: [claim, ...s.claims] }));
        return claim;
      },

      updateSavedList: (listId, patch) => {
        set((s) => ({
          lists: s.lists.map((l) => (l.id === listId ? { ...l, ...patch } : l)),
        }));
      },

      updateCustomerProfile: (customerId, patch) => {
        set((s) => ({
          customers: s.customers.map((c) => (c.id === customerId ? { ...c, ...patch } : c)),
        }));
      },

      loginShopByPhone: (phone) => {
        const normalize = (val: string) => {
          const digits = val.replace(/\D/g, "");
          return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
        };
        const target = normalize(phone);
        if (!target) return { ok: false };
        const match = get().shops.find((s) => normalize(s.phone) === target);
        if (!match) return { ok: false };
        set({ activeShopId: match.id, shopSessionActive: true });
        return { ok: true, shop: match };
      },

      registerShop: (params) => {
        // One-login-one-shop guard: only a logged-out visitor can self-register
        if (get().shopSessionActive) {
          return null;
        }
        const now = new Date().toISOString();
        const shopId = `shop-${Date.now()}`;
        const newShop: Shop = {
          id: shopId,
          name: params.name,
          ownerName: params.ownerName,
          phone: params.phone,
          address: params.address,
          area: params.area || "Shastri Nagar",
          distanceKm: 0.8,
          rating: 0,
          ratingCount: 0,
          isOpen: true,
          openingHours: params.openingHours,
          deliverySlots: ["9:00 AM - 12:00 PM", "4:00 PM - 7:00 PM"],
          minOrder: params.minOrder,
          deliveryFee: params.deliveryFee,
          status: "pending",
          usualStockIds: MOCK_ITEMS.slice(0, 40).map((i) => i.id),
          outOfStockIds: [],
          createdAt: now,
        };
        const newApproval: ShopApproval = {
          id: `appr-${Date.now()}`,
          shopId,
          submittedAt: now,
          docs: [
            { type: "shop_licence", label: "Municipal Shop Licence", fileName: "shop_licence.pdf", uploadedAt: now, verified: false },
            { type: "shop_act", label: "Shop & Establishment Act", fileName: "shop_act.pdf", uploadedAt: now, verified: false },
            { type: "fssai", label: "FSSAI Registration", fileName: "fssai_cert.pdf", uploadedAt: now, verified: false },
            { type: "id_proof", label: "Owner ID Proof", fileName: "owner_id.jpg", uploadedAt: now, verified: false },
          ],
          checklist: { licenceValid: false, shopActValid: false, fssaiValid: false, idProofValid: false },
          decision: "pending",
        };
        set((s) => ({
          shops: [newShop, ...s.shops],
          approvals: [newApproval, ...s.approvals],
          activeShopId: shopId,
        }));
        return newShop;
      },

      sendBillForRequest: ({ orderId, shopId, lines, estimatedDate, estimatedSlot, shopNote }) => {
        const now = new Date().toISOString();
        const state = get();
        const shop = state.shops.find((s) => s.id === shopId);
        const deliveryFee = shop?.deliveryFee ?? 20;
        const totals = calcBillTotals(lines, deliveryFee);
        const billId = `bill-${Date.now()}`;
        const newBill: Bill = {
          id: billId,
          requestId: orderId,
          shopId,
          lines,
          itemsSubtotal: totals.itemsSubtotal,
          deliveryFee,
          total: totals.total,
          estimatedDate,
          estimatedSlot,
          shopNote,
          status: "sent",
          createdAt: now,
        };

        set((s) => ({
          bills: [newBill, ...s.bills],
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  billId,
                  status: "bill_ready",
                  itemsTotal: totals.itemsSubtotal,
                  deliveryFee,
                  totalAmount: totals.total,
                  timeline: [
                    ...o.timeline,
                    { status: "bill_ready", label: `Bill sent by ${shop?.name ?? "shop"}`, timestamp: now },
                  ],
                  updatedAt: now,
                }
              : o
          ),
        }));

        return newBill;
      },

      declineRequest: (orderId, reason) => {
        const now = new Date().toISOString();
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: "declined",
                  timeline: [
                    ...o.timeline,
                    { status: "declined", label: `Declined by shop: ${reason}`, timestamp: now },
                  ],
                  updatedAt: now,
                }
              : o
          ),
        }));
      },

      advanceOrderStatus: (orderId, nextStatus, label) => {
        const now = new Date().toISOString();
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: nextStatus,
                  timeline: [...o.timeline, { status: nextStatus, label, timestamp: now }],
                  updatedAt: now,
                }
              : o
          ),
        }));
      },

      toggleItemStock: (shopId, itemId) => {
        set((s) => ({
          shops: s.shops.map((shop) => {
            if (shop.id !== shopId) return shop;
            const isOut = shop.outOfStockIds.includes(itemId);
            return {
              ...shop,
              outOfStockIds: isOut
                ? shop.outOfStockIds.filter((id) => id !== itemId)
                : [...shop.outOfStockIds, itemId],
            };
          }),
        }));
      },

      updateItemPrice: (shopId, itemId, price) => {
        set((s) => ({
          shops: s.shops.map((shop) =>
            shop.id === shopId
              ? { ...shop, priceOverrides: { ...(shop.priceOverrides ?? {}), [itemId]: price } }
              : shop
          ),
        }));
      },

      resolveClaimByShop: (claimId, action, note) => {
        set((s) => ({
          claims: s.claims.map((c) => {
            if (c.id !== claimId) return c;
            if (action === "credit") {
              return { ...c, status: "credited", creditedAmount: c.requestedAmount, resolutionNote: note };
            }
            return { ...c, status: "disputed", resolutionNote: note };
          }),
        }));
      },

      updateShopSettings: (shopId, patch) => {
        set((s) => ({
          shops: s.shops.map((shop) => (shop.id === shopId ? { ...shop, ...patch } : shop)),
        }));
      },

      decideShopApproval: (approvalId, decision, remarks) => {
        const now = new Date().toISOString();
        set((s) => {
          const target = s.approvals.find((a) => a.id === approvalId);
          if (!target) return s;
          const shop = s.shops.find((sh) => sh.id === target.shopId);
          const nextShopStatus: ShopStatus =
            decision === "approved"
              ? "approved"
              : decision === "needs_more_info"
              ? "needs_more_info"
              : "rejected";

          return {
            approvals: s.approvals.map((a) =>
              a.id === approvalId
                ? {
                    ...a,
                    decision,
                    adminRemarks: remarks,
                    reviewedAt: now,
                    checklist:
                      decision === "approved"
                        ? { licenceValid: true, shopActValid: true, fssaiValid: true, idProofValid: true }
                        : a.checklist,
                  }
                : a
            ),
            shops: s.shops.map((sh) =>
              sh.id === target.shopId ? { ...sh, status: nextShopStatus } : sh
            ),
            auditLog: [
              {
                id: `aud-${Date.now()}`,
                actor: "Super Admin",
                action: decision === "approved" ? "APPROVE_SHOP" : decision === "rejected" ? "REJECT_SHOP" : "REQUEST_MORE_INFO",
                target: shop?.name ?? target.shopId,
                detail: remarks || `Marked as ${decision}`,
                timestamp: now,
              },
              ...s.auditLog,
            ],
          };
        });
      },

      toggleShopSuspension: (shopId) => {
        const now = new Date().toISOString();
        set((s) => {
          const target = s.shops.find((sh) => sh.id === shopId);
          if (!target) return s;
          const nextStatus: ShopStatus = target.status === "suspended" ? "approved" : "suspended";
          return {
            shops: s.shops.map((sh) => (sh.id === shopId ? { ...sh, status: nextStatus } : sh)),
            auditLog: [
              {
                id: `aud-${Date.now()}`,
                actor: "Super Admin",
                action: nextStatus === "suspended" ? "SUSPEND_SHOP" : "REACTIVATE_SHOP",
                target: target.name,
                detail: `Shop status changed to ${nextStatus}`,
                timestamp: now,
              },
              ...s.auditLog,
            ],
          };
        });
      },

      toggleCustomerBlock: (customerId) => {
        const now = new Date().toISOString();
        set((s) => {
          const cust = s.customers.find((c) => c.id === customerId);
          if (!cust) return s;
          const nextBlocked = !cust.isBlocked;
          return {
            customers: s.customers.map((c) =>
              c.id === customerId ? { ...c, isBlocked: nextBlocked } : c
            ),
            auditLog: [
              {
                id: `aud-${Date.now()}`,
                actor: "Super Admin",
                action: nextBlocked ? "BLOCK_CUSTOMER" : "UNBLOCK_CUSTOMER",
                target: cust.name,
                detail: nextBlocked ? "Customer blocked" : "Customer unblocked",
                timestamp: now,
              },
              ...s.auditLog,
            ],
          };
        });
      },

      adminCreateShop: (params) => {
        const now = new Date().toISOString();
        const shopId = `shop-${Date.now()}`;
        const newShop: Shop = {
          id: shopId,
          name: params.name,
          nameHi: params.nameHi || undefined,
          ownerName: params.ownerName,
          phone: params.phone,
          address: params.address,
          area: params.area || "Shastri Nagar",
          distanceKm: params.distanceKm || 1.0,
          rating: 0,
          ratingCount: 0,
          isOpen: params.status === "approved",
          openingHours: params.openingHours,
          deliverySlots:
            params.deliverySlots.length > 0
              ? params.deliverySlots
              : ["9:00 AM - 12:00 PM", "4:00 PM - 7:00 PM"],
          minOrder: params.minOrder,
          deliveryFee: params.deliveryFee,
          status: params.status,
          usualStockIds: MOCK_ITEMS.slice(0, 40).map((i) => i.id),
          outOfStockIds: [],
          createdAt: now,
        };
        set((s) => ({
          shops: [newShop, ...s.shops],
          auditLog: [
            {
              id: `aud-${Date.now()}`,
              actor: "Super Admin",
              action: "ADD_SHOP",
              target: newShop.name,
              detail: `Created directly by admin (${params.status === "approved" ? "Active" : "Inactive"}) · ${newShop.phone}`,
              timestamp: now,
            },
            ...s.auditLog,
          ],
        }));
        return newShop;
      },

      adminUpdateShop: (shopId, patch) => {
        const now = new Date().toISOString();
        set((s) => {
          const existing = s.shops.find((sh) => sh.id === shopId);
          return {
            shops: s.shops.map((sh) => (sh.id === shopId ? { ...sh, ...patch } : sh)),
            auditLog: [
              {
                id: `aud-${Date.now()}`,
                actor: "Super Admin",
                action: "UPDATE_SHOP",
                target: patch.name ?? existing?.name ?? shopId,
                detail: `Updated shop details${patch.status ? ` (status: ${patch.status})` : ""}`,
                timestamp: now,
              },
              ...s.auditLog,
            ],
          };
        });
      },

      resolveClaimByAdmin: (claimId, decision, creditedAmount, note) => {
        const now = new Date().toISOString();
        set((s) => ({
          claims: s.claims.map((c) =>
            c.id === claimId ? { ...c, status: decision, creditedAmount, resolutionNote: note } : c
          ),
          auditLog: [
            {
              id: `aud-${Date.now()}`,
              actor: "Super Admin",
              action: "RESOLVE_CLAIM",
              target: claimId,
              detail: `${decision} (${creditedAmount}) — ${note}`,
              timestamp: now,
            },
            ...s.auditLog,
          ],
        }));
      },

      updateAdminSettings: (patch) => {
        const now = new Date().toISOString();
        set((s) => ({
          settings: { ...s.settings, ...patch },
          auditLog: [
            {
              id: `aud-${Date.now()}`,
              actor: "Super Admin",
              action: "UPDATE_SETTINGS",
              target: "Platform Settings",
              detail: JSON.stringify(patch),
              timestamp: now,
            },
            ...s.auditLog,
          ],
        }));
      },

      addWhatsAppMessage: (msg) => {
        set((s) => ({
          whatsappMessages: [
            ...s.whatsappMessages,
            {
              ...msg,
              id: `wa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: new Date().toISOString(),
            },
          ],
        }));
      },

      resetWhatsAppChat: () => {
        set({ whatsappMessages: structuredClone(INITIAL_WA_MESSAGES) });
      },

      createWhatsAppHandoff: (customerName, phone, topic) => {
        set((s) => ({
          whatsappHandoffs: [
            {
              id: `wa-ho-${Date.now()}`,
              customerName,
              phone,
              topic,
              status: "open",
              createdAt: new Date().toISOString(),
            },
            ...s.whatsappHandoffs,
          ],
        }));
      },

      resolveWhatsAppHandoff: (handoffId) => {
        set((s) => ({
          whatsappHandoffs: s.whatsappHandoffs.map((h) =>
            h.id === handoffId ? { ...h, status: "resolved" } : h
          ),
        }));
      },
    }),
    {
      name: "parchi-prototype-store-v1",
    }
  )
);
