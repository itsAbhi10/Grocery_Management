import type { Bill, DeliverySlot, Order, PaymentMethod } from "@/lib/types";
import { MOCK_CUSTOMERS } from "./customers";
import { MOCK_ITEMS } from "./items";
import { MOCK_SHOPS } from "./shops";

const APPROVED_SHOP_IDS = MOCK_SHOPS.filter((s) => s.status === "approved").map((s) => s.id);
const SLOTS: DeliverySlot[] = [
  "7:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "4:00 PM - 7:00 PM",
  "7:00 PM - 9:30 PM",
];

// Deterministic pseudo-random helper so SSR and client hydration always match
function seeded(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// Reference "today" matching the prototype's current date (2026-12-05)
const BASE_DATE = new Date("2026-12-05T12:00:00.000Z");

function generate90DayOrders(): Order[] {
  const orders: Order[] = [];
  let counter = 1001;

  for (let dayOffset = 89; dayOffset >= 1; dayOffset--) {
    const d = new Date(BASE_DATE.getTime() - dayOffset * 86400000);
    const dayOfWeek = d.getUTCDay(); // 0=Sun, 6=Sat
    const dayOfMonth = d.getUTCDate();

    // Base 2 orders/day + weekend bump + 1st-5th monthly ration bump + festival bump (days 38-45 ago)
    let count = 2;
    if (dayOfWeek === 0 || dayOfWeek === 6) count += 2;
    if (dayOfMonth <= 5) count += 2;
    if (dayOffset >= 38 && dayOffset <= 45) count += 3; // Festival bump

    for (let j = 0; j < count; j++) {
      const s1 = seeded(dayOffset * 31 + j * 7 + 1);
      const s2 = seeded(dayOffset * 31 + j * 7 + 2);
      const s3 = seeded(dayOffset * 31 + j * 7 + 3);
      const s4 = seeded(dayOffset * 31 + j * 7 + 4);

      const shopId = APPROVED_SHOP_IDS[Math.floor(s1 * APPROVED_SHOP_IDS.length)];
      const cust = MOCK_CUSTOMERS[Math.floor(s2 * MOCK_CUSTOMERS.length)];
      const slot = SLOTS[Math.floor(s3 * SLOTS.length)];
      const paymentMethod: PaymentMethod = s4 > 0.18 ? "upi" : "card";

      // Pick 4-10 items for a realistic ₹650–₹2,400 kirana basket
      const itemCount = 4 + Math.floor(s1 * 7);
      let itemsTotal = 0;
      for (let k = 0; k < itemCount; k++) {
        const item = MOCK_ITEMS[Math.floor(seeded(dayOffset * 97 + j * 13 + k) * MOCK_ITEMS.length)];
        itemsTotal += item.price;
      }
      const deliveryFee = shopId === "shop-reddy" ? 0 : 20;
      const iso = new Date(d.getTime() + (9 + j * 2) * 3600000).toISOString();

      orders.push({
        id: `ord-hist-${counter}`,
        orderNumber: `PRC-${counter}`,
        isQuoteRequest: false,
        customerId: cust.id,
        shopId,
        listId: "list-monthly-main",
        status: "delivered",
        preferredDate: iso.slice(0, 10),
        preferredSlot: slot,
        isPrioritySlot: cust.hasPrioritySlotPerk && s2 > 0.5,
        paymentMethod,
        paymentStatus: "paid",
        itemsTotal,
        deliveryFee,
        totalAmount: itemsTotal + deliveryFee,
        rating: s3 > 0.25 ? (s4 > 0.35 ? 5 : 4) : undefined,
        timeline: [
          { status: "awaiting_shop", label: "List sent to shop", timestamp: iso },
          { status: "bill_ready", label: "Bill sent by shop", timestamp: iso },
          { status: "paid", label: "Paid via " + paymentMethod.toUpperCase(), timestamp: iso },
          { status: "delivered", label: "Delivered", timestamp: iso },
        ],
        createdAt: iso,
        updatedAt: iso,
      });
      counter++;
    }
  }

  return orders;
}

export const MOCK_BILLS: Bill[] = [
  {
    id: "bill-demo-ready",
    requestId: "ord-active-bill",
    shopId: "shop-sharma",
    status: "sent",
    estimatedDate: "2026-12-05",
    estimatedSlot: "4:00 PM - 7:00 PM",
    shopNote: "Aashirvaad 10kg is out today, packed fresh Fortune Chakki Atta 10kg as an option.",
    itemsSubtotal: 1621,
    deliveryFee: 20,
    total: 1641,
    createdAt: "2026-12-05T07:45:00.000Z",
    lines: [
      {
        id: "bl-01",
        listLineId: "ll-01",
        itemId: "item-01",
        name: "Aashirvaad Shudh Chakki Atta",
        packSize: "10 kg",
        quantity: 1,
        unitPrice: 455,
        status: "swap_proposed",
        swap: {
          id: "swap-01",
          proposedItemId: "item-03",
          proposedItemName: "Fortune Chakki Fresh Atta",
          proposedPackSize: "10 kg",
          proposedPrice: 430,
          reason: "Aashirvaad 10kg out of stock today",
          decision: "pending",
        },
      },
      {
        id: "bl-02",
        listLineId: "ll-02",
        itemId: "item-11",
        name: "Tata Sampann Toor Dal",
        packSize: "1 kg",
        quantity: 2,
        unitPrice: 195,
        status: "available",
      },
      {
        id: "bl-03",
        listLineId: "ll-03",
        itemId: "item-21",
        name: "Fortune Sunlite Refined Sunflower Oil",
        packSize: "1 L",
        quantity: 2,
        unitPrice: 142,
        status: "available",
      },
      {
        id: "bl-04",
        listLineId: "ll-05",
        itemId: "item-29",
        name: "Tata Salt Iodised",
        packSize: "1 kg",
        quantity: 2,
        unitPrice: 27,
        status: "available",
      },
      {
        id: "bl-05",
        listLineId: "ll-07",
        itemId: "item-46",
        name: "Tata Tea Gold",
        packSize: "500 g",
        quantity: 1,
        unitPrice: 275,
        status: "available",
      },
      {
        id: "bl-06",
        listLineId: "ll-08",
        itemId: "item-24",
        name: "Amul Pure Cow Ghee",
        packSize: "500 ml",
        quantity: 1,
        unitPrice: 335,
        status: "available",
      },
    ],
  },
];

export const MOCK_ORDERS: Order[] = [
  // Active order 1: Bill ready with swap for Aarav Mehta at Sharma General Store
  {
    id: "ord-active-bill",
    orderNumber: "PRC-2041",
    isQuoteRequest: false,
    customerId: "cust-01",
    shopId: "shop-sharma",
    listId: "list-monthly-main",
    billId: "bill-demo-ready",
    status: "bill_ready",
    preferredDate: "2026-12-05",
    preferredSlot: "4:00 PM - 7:00 PM",
    isPrioritySlot: false,
    customerNote: "Please call on intercom #302 on arrival.",
    paymentStatus: "unpaid",
    itemsTotal: 1621,
    deliveryFee: 20,
    totalAmount: 1641,
    timeline: [
      { status: "awaiting_shop", label: "List sent to Sharma General Store", timestamp: "2026-12-05T07:20:00.000Z" },
      { status: "bill_ready", label: "Bill & 1 swap sent by shop", timestamp: "2026-12-05T07:45:00.000Z" },
    ],
    createdAt: "2026-12-05T07:20:00.000Z",
    updatedAt: "2026-12-05T07:45:00.000Z",
  },
  // Active order 2: Waiting on Sharma General Store from another customer (shows up in S4 incoming queue)
  {
    id: "ord-incoming-01",
    orderNumber: "PRC-2042",
    isQuoteRequest: false,
    customerId: "cust-02",
    shopId: "shop-sharma",
    listId: "list-monthly-breakfast",
    status: "awaiting_shop",
    preferredDate: "2026-12-05",
    preferredSlot: "7:00 PM - 9:30 PM",
    isPrioritySlot: true,
    customerNote: "Priority slot — need fresh paneer if available.",
    paymentStatus: "unpaid",
    itemsTotal: 0,
    deliveryFee: 20,
    totalAmount: 0,
    timeline: [
      { status: "awaiting_shop", label: "List sent to Sharma General Store", timestamp: "2026-12-05T08:50:00.000Z" },
    ],
    createdAt: "2026-12-05T08:50:00.000Z",
    updatedAt: "2026-12-05T08:50:00.000Z",
  },
  // Active order 3: Paid & packing at Sharma General Store (shows up in S6 board)
  {
    id: "ord-packing-01",
    orderNumber: "PRC-2040",
    isQuoteRequest: false,
    customerId: "cust-03",
    shopId: "shop-sharma",
    listId: "list-monthly-home",
    status: "packing",
    preferredDate: "2026-12-05",
    preferredSlot: "4:00 PM - 7:00 PM",
    isPrioritySlot: true,
    paymentMethod: "upi",
    paymentStatus: "paid",
    itemsTotal: 745,
    deliveryFee: 20,
    totalAmount: 765,
    timeline: [
      { status: "awaiting_shop", label: "List sent to shop", timestamp: "2026-12-05T06:30:00.000Z" },
      { status: "bill_ready", label: "Bill sent by shop", timestamp: "2026-12-05T06:45:00.000Z" },
      { status: "paid", label: "Paid via UPI", timestamp: "2026-12-05T06:52:00.000Z" },
      { status: "packing", label: "Shop is packing", timestamp: "2026-12-05T07:10:00.000Z" },
    ],
    createdAt: "2026-12-05T06:30:00.000Z",
    updatedAt: "2026-12-05T07:10:00.000Z",
  },
  // Recent delivered order for Aarav Mehta (for claims & 1-tap reorder)
  {
    id: "ord-cust1-delivered",
    orderNumber: "PRC-1998",
    isQuoteRequest: false,
    customerId: "cust-01",
    shopId: "shop-sharma",
    listId: "list-monthly-main",
    status: "delivered",
    preferredDate: "2026-11-04",
    preferredSlot: "9:00 AM - 12:00 PM",
    isPrioritySlot: false,
    paymentMethod: "upi",
    paymentStatus: "paid",
    itemsTotal: 1840,
    deliveryFee: 20,
    totalAmount: 1860,
    rating: 5,
    timeline: [
      { status: "awaiting_shop", label: "List sent to shop", timestamp: "2026-11-04T08:00:00.000Z" },
      { status: "bill_ready", label: "Bill sent by shop", timestamp: "2026-11-04T08:20:00.000Z" },
      { status: "paid", label: "Paid via UPI", timestamp: "2026-11-04T08:25:00.000Z" },
      { status: "delivered", label: "Delivered", timestamp: "2026-11-04T10:40:00.000Z" },
    ],
    createdAt: "2026-11-04T08:00:00.000Z",
    updatedAt: "2026-11-04T10:40:00.000Z",
  },
  ...generate90DayOrders(),
];
