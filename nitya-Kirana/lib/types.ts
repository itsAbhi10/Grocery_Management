export type ShopStatus =
  | "approved"
  | "pending"
  | "needs_more_info"
  | "rejected"
  | "suspended";

export type DeliverySlot =
  | "7:00 AM - 9:00 AM"
  | "9:00 AM - 12:00 PM"
  | "4:00 PM - 7:00 PM"
  | "7:00 PM - 9:30 PM";

export interface Shop {
  id: string;
  name: string;
  nameHi?: string;
  ownerName: string;
  phone: string;
  address: string;
  area: string;
  distanceKm: number;
  rating: number;
  ratingCount: number;
  isOpen: boolean;
  openingHours: string;
  deliverySlots: DeliverySlot[];
  minOrder: number;
  deliveryFee: number;
  status: ShopStatus;
  usualStockIds: string[];
  outOfStockIds: string[];
  priceOverrides?: Record<string, number>;
  imageSlug?: string;
  createdAt: string;
}

export type ItemCategory =
  | "Atta & Rice"
  | "Dal & Pulses"
  | "Oil & Ghee"
  | "Spices & Masala"
  | "Dairy & Bread"
  | "Vegetables"
  | "Fruits"
  | "Tea, Coffee & Snacks"
  | "Home & Personal"
  | "Frozen Foods";

export interface Item {
  id: string;
  name: string;
  nameHi: string;
  category: ItemCategory;
  brand: string;
  packSize: string;
  mrp: number;
  price: number;
  imageSlug?: string;
  lowStock?: boolean;
}

export type ListSource = "typed" | "catalogue" | "photo" | "voice" | "whatsapp";
export type MatchConfidence = "exact" | "likely" | "unmatched";

export interface ListLine {
  id: string;
  rawText: string;
  matchedItemId?: string;
  quantity: number;
  unit: string;
  confidence: MatchConfidence;
  note?: string;
}

export interface List {
  id: string;
  customerId: string;
  title: string;
  source: ListSource;
  lines: ListLine[];
  isSavedMonthly: boolean;
  reminderDayOfMonth?: number;
  lastOrderedAt?: string;
  createdAt: string;
}

export interface Swap {
  id: string;
  proposedItemId: string;
  proposedItemName: string;
  proposedPackSize: string;
  proposedPrice: number;
  reason: string;
  decision: "pending" | "accepted" | "skipped";
}

export type BillLineStatus = "available" | "swap_proposed" | "not_available";

export interface BillLine {
  id: string;
  listLineId: string;
  itemId?: string;
  name: string;
  packSize: string;
  quantity: number;
  unitPrice: number;
  status: BillLineStatus;
  swap?: Swap;
}

export type BillStatus = "sent" | "approved" | "declined" | "superseded";

export interface Bill {
  id: string;
  requestId: string;
  shopId: string;
  lines: BillLine[];
  itemsSubtotal: number;
  deliveryFee: number;
  total: number;
  estimatedDate: string;
  estimatedSlot: DeliverySlot;
  shopNote?: string;
  status: BillStatus;
  createdAt: string;
}

export type OrderStatus =
  | "awaiting_shop"
  | "bill_ready"
  | "approved_unpaid"
  | "paid"
  | "packing"
  | "out_for_delivery"
  | "delivered"
  | "declined"
  | "cancelled";

export type PaymentMethod = "upi" | "card";

export interface Order {
  id: string;
  orderNumber: string;
  requestGroupId?: string;
  isQuoteRequest: boolean;
  customerId: string;
  shopId: string;
  listId: string;
  billId?: string;
  status: OrderStatus;
  preferredDate: string;
  preferredSlot: DeliverySlot;
  isPrioritySlot: boolean;
  customerNote?: string;
  paymentMethod?: PaymentMethod;
  paymentStatus: "unpaid" | "pending" | "paid" | "failed";
  itemsTotal: number;
  deliveryFee: number;
  totalAmount: number;
  rating?: number;
  ratingNote?: string;
  timeline: { status: string; label: string; timestamp: string }[];
  createdAt: string;
  updatedAt: string;
}

export type ClaimStatus =
  | "open"
  | "credited"
  | "partial_credit"
  | "disputed"
  | "resolved_shop";

export interface Claim {
  id: string;
  orderId: string;
  customerId: string;
  shopId: string;
  affectedItemName: string;
  reason: "missing" | "damaged" | "wrong_item" | "expired";
  description: string;
  hasPhotoMock: boolean;
  requestedAmount: number;
  creditedAmount: number;
  status: ClaimStatus;
  resolutionNote?: string;
  createdAt: string;
}

export interface CustomerAddress {
  id: string;
  label: string;
  recipientName?: string;
  phone?: string;
  line1: string;
  flat?: string;
  street?: string;
  landmark?: string;
  society: string;
  area: string;
  pincode?: string;
  distanceShiftKm?: number;
  isDefault: boolean;
}

export interface PrivacySettings {
  orderUpdates: boolean;
  whatsappOffers: boolean;
  personalisedSuggestions: boolean;
  shareContactOnlyOnOrder: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  addresses: CustomerAddress[];
  language: "en" | "hi";
  consecutiveMonthlyOrders: number;
  hasPrioritySlotPerk: boolean;
  isBlocked: boolean;
  notificationsEnabled: boolean;
  privacy?: PrivacySettings;
  createdAt: string;
}

export interface ShopApprovalDoc {
  type: "shop_licence" | "shop_act" | "fssai" | "gst" | "id_proof";
  label: string;
  fileName: string;
  uploadedAt: string;
  verified: boolean;
}

export interface ShopApproval {
  id: string;
  shopId: string;
  submittedAt: string;
  docs: ShopApprovalDoc[];
  checklist: {
    licenceValid: boolean;
    shopActValid: boolean;
    fssaiValid: boolean;
    idProofValid: boolean;
  };
  decision: "pending" | "approved" | "needs_more_info" | "rejected";
  adminRemarks?: string;
  reviewedAt?: string;
}

export interface AdminSettings {
  commissionRatePct: number;
  upiFeePct: number;
  cardFeePct: number;
  deliveryModel: "shop_delivers" | "platform_assisted";
  prioritySlotThreshold: number;
}

export interface WhatsAppMessage {
  id: string;
  sender: "user" | "bot" | "shop";
  text: string;
  timestamp: string;
  buttons?: { label: string; action: string; value?: string }[];
  billLinkOrderId?: string;
}

export interface WhatsAppHandoff {
  id: string;
  customerName: string;
  phone: string;
  topic: string;
  status: "open" | "resolved";
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
  timestamp: string;
}

export type FaqTopic =
  | "order_status"
  | "missing_item"
  | "payment_problem"
  | "delivery_slots"
  | "bill_swaps"
  | "my_shop"
  | "account_privacy";

export interface FaqItem {
  id: string;
  topic: FaqTopic;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export type TicketCategory =
  | "order_issue"
  | "payment"
  | "delivery"
  | "shop"
  | "account"
  | "other";

export type TicketStatus = "open" | "in_progress" | "resolved";

export interface TicketMessage {
  id: string;
  sender: "customer" | "admin";
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  customerId: string;
  orderId?: string;
  category: TicketCategory;
  subject: string;
  status: TicketStatus;
  hasPhotoMock?: boolean;
  unreadByCustomer: boolean;
  unreadByAdmin: boolean;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  messages: TicketMessage[];
}
