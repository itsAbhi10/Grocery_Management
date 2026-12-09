// HI: machine-translated, needs native review
import type { FaqItem, SupportTicket } from "@/lib/types";

export const MOCK_FAQS: FaqItem[] = [
  // Order status (4)
  {
    id: "faq-01",
    topic: "order_status",
    questionEn: "How do I check where my order is right now?",
    questionHi: "मेरा ऑर्डर अभी कहाँ है, यह कैसे देखें?",
    answerEn: "Open Order history and tap any active order to see live stages from List sent to Delivered.",
    answerHi: "ऑर्डर इतिहास खोलें और सक्रिय ऑर्डर पर टैप करके हर चरण की स्थिति देखें।",
  },
  {
    id: "faq-02",
    topic: "order_status",
    questionEn: "Why does my order still say Waiting for shop?",
    questionHi: "मेरे ऑर्डर पर अभी भी 'दुकान की प्रतीक्षा' क्यों दिख रहा है?",
    answerEn: "Your shopkeeper is checking shelf stock and preparing your itemised bill. Most shops reply within 15 minutes during open hours.",
    answerHi: "दुकानदार स्टॉक जांचकर आपका बिल बना रहा है। खुली दुकानें आम तौर पर 15 मिनट में जवाब देती हैं।",
  },
  {
    id: "faq-03",
    topic: "order_status",
    questionEn: "Can I cancel a list before the shop sends a bill?",
    questionHi: "क्या मैं बिल आने से पहले लिस्ट रद्द कर सकता हूँ?",
    answerEn: "Yes. If you have not paid yet, you can skip items on the bill or start a fresh list with another shop.",
    answerHi: "हाँ। जब तक आपने भुगतान नहीं किया है, आप बिल से सामान हटा सकते हैं या दूसरी दुकान चुन सकते हैं।",
  },
  {
    id: "faq-04",
    topic: "order_status",
    questionEn: "How do I repeat last month's grocery list?",
    questionHi: "पिछले महीने की राशन लिस्ट दोबारा कैसे भेजें?",
    answerEn: "Tap Repeat last month on the home screen or open any past order in Order history and tap Order again.",
    answerHi: "होम स्क्रीन पर 'पिछले महीने की लिस्ट दोहराएं' दबाएं या ऑर्डर इतिहास में 'फिर से ऑर्डर करें' चुनें।",
  },

  // Missing or wrong item (3)
  {
    id: "faq-05",
    topic: "missing_item",
    questionEn: "What if an item is missing or damaged when delivered?",
    questionHi: "डिलीवरी के बाद कोई सामान कम या खराब हो तो क्या करें?",
    answerEn: "Open the delivered order and tap Report a problem. Pick the affected item and submit a claim for credit.",
    answerHi: "डिलीवर हुआ ऑर्डर खोलें और 'समस्या रिपोर्ट करें' पर टैप करें। खराब या कम सामान चुनकर क्रेडिट का अनुरोध भेजें।",
  },
  {
    id: "faq-06",
    topic: "missing_item",
    questionEn: "How long does a missing-item credit take?",
    questionHi: "कम सामान का क्रेडिट मिलने में कितना समय लगता है?",
    answerEn: "Once your shopkeeper or Nitya admin approves the claim, the credit is recorded immediately on your account.",
    answerHi: "दुकानदार या नित्य एडमिन द्वारा स्वीकृत होते ही क्रेडिट तुरंत आपके खाते में दिखता है।",
  },
  {
    id: "faq-07",
    topic: "missing_item",
    questionEn: "What if the shop disputes my claim?",
    questionHi: "अगर दुकानदार मेरी शिकायत से असहमत हो तो क्या होगा?",
    answerEn: "Disputed claims automatically go to Super Admin review, who can issue a full credit, 50% credit, or close the claim.",
    answerHi: "विवादित शिकायतें सुपर एडमिन के पास जाती हैं, जो पूरा या 50% क्रेडिट दे सकते हैं।",
  },

  // Payment problem (4)
  {
    id: "faq-08",
    topic: "payment_problem",
    questionEn: "When do I pay for my kirana order?",
    questionHi: "मुझे अपने किराना ऑर्डर का भुगतान कब करना होता है?",
    answerEn: "Only after the shopkeeper sends your confirmed itemised bill and you approve any proposed swaps.",
    answerHi: "केवल तब जब दुकानदार पक्का बिल भेज दे और आप सभी बदलाव मंज़ूर कर लें।",
  },
  {
    id: "faq-09",
    topic: "payment_problem",
    questionEn: "What should I do if UPI payment failed or shows pending?",
    questionHi: "अगर UPI भुगतान विफल हो जाए या पेंडिंग दिखे तो क्या करें?",
    answerEn: "Wait a moment on the payment screen and tap Retry. You are never charged twice for a pending demo attempt.",
    answerHi: "भुगतान स्क्रीन पर रुकें और 'पुनः प्रयास करें' दबाएं। पेंडिंग प्रयास में आपसे दो बार पैसे नहीं काटे जाते।",
  },
  {
    id: "faq-10",
    topic: "payment_problem",
    questionEn: "Are there extra fees for UPI or card payments?",
    questionHi: "क्या UPI या कार्ड से भुगतान पर कोई अतिरिक्त शुल्क है?",
    answerEn: "You always pay the exact item total plus the shop's stated delivery fee shown on the bill.",
    answerHi: "आप हमेशा बिल पर दिखाया गया सामान का कुल मूल्य और डिलीवरी शुल्क ही देते हैं।",
  },
  {
    id: "faq-11",
    topic: "payment_problem",
    questionEn: "Where can I download my bill or invoice?",
    questionHi: "मैं अपना बिल या रसीद कहाँ से डाउनलोड कर सकता हूँ?",
    answerEn: "Open any order in Order history and tap Download invoice to save a copy of your itemised bill.",
    answerHi: "ऑर्डर इतिहास में कोई भी ऑर्डर खोलें और 'रसीद डाउनलोड करें' दबाएं।",
  },

  // Delivery and slots (3)
  {
    id: "faq-12",
    topic: "delivery_slots",
    questionEn: "How do delivery time slots work?",
    questionHi: "डिलीवरी टाइम स्लॉट कैसे काम करते हैं?",
    answerEn: "Each neighbourhood shop offers morning and evening windows. Choose your preferred slot when sending your list.",
    answerHi: "हर पड़ोसी दुकान सुबह और शाम के स्लॉट देती है। लिस्ट भेजते समय अपना पसंदीदा समय चुनें।",
  },
  {
    id: "faq-13",
    topic: "delivery_slots",
    questionEn: "How do I unlock Priority delivery slots?",
    questionHi: "प्राथमिकता डिलीवरी स्लॉट कैसे अनलॉक होते हैं?",
    answerEn: "Complete 3 consecutive monthly orders to unlock reserved morning and evening delivery windows at no extra fee.",
    answerHi: "लगातार 3 मासिक ऑर्डर पूरे करने पर बिना अतिरिक्त शुल्क के आरक्षित स्लॉट अनलॉक हो जाते हैं।",
  },
  {
    id: "faq-14",
    topic: "delivery_slots",
    questionEn: "Can I deliver to my parents' or office address?",
    questionHi: "क्या मैं माता-पिता या ऑफिस के पते पर डिलीवरी मंगा सकता हूँ?",
    answerEn: "Yes. Add multiple addresses in your Address book and switch your default or pick an address at checkout.",
    answerHi: "हाँ। पता पुस्तिका में कई पते जोड़ें और लिस्ट भेजते या चेकआउट करते समय कोई भी चुनें।",
  },

  // Bill and swaps (4)
  {
    id: "faq-15",
    topic: "bill_swaps",
    questionEn: "What is a swap and why do I approve it first?",
    questionHi: "बदलाव (स्वैप) क्या है और पहले मंज़ूरी क्यों ज़रूरी है?",
    answerEn: "If your requested brand or pack size is out of stock, your shop proposes a close substitute with its exact price so you decide before paying.",
    answerHi: "यदि चुना गया ब्रांड स्टॉक में न हो तो दुकानदार सही दाम के साथ विकल्प सुझाता है, जिसे आप भुगतान से पहले स्वीकार या अस्वीकार कर सकते हैं।",
  },
  {
    id: "faq-16",
    topic: "bill_swaps",
    questionEn: "What happens if I tap Skip on a proposed swap?",
    questionHi: "प्रस्तावित बदलाव पर 'छोड़ें' दबाने से क्या होगा?",
    answerEn: "That item is removed from your bill and your total to pay drops immediately before checkout.",
    answerHi: "वह सामान बिल से हट जाता है और भुगतान राशि तुरंत कम हो जाती है।",
  },
  {
    id: "faq-17",
    topic: "bill_swaps",
    questionEn: "Can I compare bills from more than one shop?",
    questionHi: "क्या मैं एक से ज़्यादा दुकानों के बिल की तुलना कर सकता हूँ?",
    answerEn: "Yes. When creating a list, select up to 3 shops for a quote. Once you pick one shop, the other quote requests close automatically.",
    answerHi: "हाँ। लिस्ट बनाते समय भाव तुलना के लिए 3 दुकानें चुनें। एक दुकान चुनने पर बाकी अनुरोध अपने आप बंद हो जाते हैं।",
  },
  {
    id: "faq-18",
    topic: "bill_swaps",
    questionEn: "Why do bill totals use exact shop prices?",
    questionHi: "बिल में दुकान के स्थानीय दाम क्यों दिखते हैं?",
    answerEn: "Each neighbourhood store keeps its own fresh shelf prices, confirmed line by line before payment.",
    answerHi: "हर स्थानीय दुकान अपने ताज़ा दाम रखती है और भुगतान से पहले हर आइटम की पुष्टि करती है।",
  },

  // My shop (3)
  {
    id: "faq-19",
    topic: "my_shop",
    questionEn: "Why are some shops not visible in my list?",
    questionHi: "कुछ दुकानें मेरी सूची में क्यों नहीं दिख रहीं?",
    answerEn: "Only active, admin-verified shops appear to customers. Pending or inactive stores are hidden until reactivated.",
    answerHi: "केवल सक्रिय और एडमिन-सत्यापित दुकानें ही ग्राहकों को दिखती हैं।",
  },
  {
    id: "faq-20",
    topic: "my_shop",
    questionEn: "How do I save a shop or product for later?",
    questionHi: "मैं किसी दुकान या सामान को बाद के लिए कैसे सहेजूँ?",
    answerEn: "Tap the heart button on any product or shop card to save it in Your wishlist.",
    answerHi: "किसी भी उत्पाद या दुकान कार्ड पर दिल का बटन दबाकर उसे 'आपकी पसंदीदा सूची' में सहेजें।",
  },
  {
    id: "faq-21",
    topic: "my_shop",
    questionEn: "Can I order via WhatsApp instead of the app?",
    questionHi: "क्या मैं ऐप के बजाय व्हाट्सएप से ऑर्डर कर सकता हूँ?",
    answerEn: "Yes. Open the WhatsApp simulator from Need help? or Customer support to send your list as text and receive your bill link.",
    answerHi: "हाँ। 'सहायता चाहिए?' से व्हाट्सएप सिम्युलेटर खोलें और टेक्स्ट में अपनी लिस्ट भेजें।",
  },

  // Account and privacy (3)
  {
    id: "faq-22",
    topic: "account_privacy",
    questionEn: "Who can see my name, phone number, and address?",
    questionHi: "मेरा नाम, फोन नंबर और पता कौन देख सकता है?",
    answerEn: "Only the neighbourhood shop you send an order to sees your delivery details and list.",
    answerHi: "केवल वही किराना दुकान जिसे आप ऑर्डर भेजते हैं, आपका पता और फोन नंबर देख सकती है।",
  },
  {
    id: "faq-23",
    topic: "account_privacy",
    questionEn: "How can I download a copy of my Nitya data?",
    questionHi: "मैं अपने नित्य डेटा की कॉपी कैसे डाउनलोड कर सकता हूँ?",
    answerEn: "Go to Account privacy and tap Download my data to export a JSON file of your profile, addresses, orders, and tickets.",
    answerHi: "'खाता गोपनीयता' में जाएं और 'मेरा डेटा डाउनलोड करें' दबाकर JSON फ़ाइल प्राप्त करें।",
  },
  {
    id: "faq-24",
    topic: "account_privacy",
    questionEn: "Can I delete my account if I have an active order?",
    questionHi: "क्या सक्रिय ऑर्डर रहते हुए मैं खाता हटा सकता हूँ?",
    answerEn: "For delivery and accounting safety, account deletion is enabled once all active orders are delivered or closed.",
    answerHi: "डिलीवरी और हिसाब की सुरक्षा के लिए सभी सक्रिय ऑर्डर पूरे होने के बाद ही खाता हटाया जा सकता है।",
  },
];

export const MOCK_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "tkt-101",
    ticketNumber: "SUP-1042",
    customerId: "cust-01",
    orderId: "ord-active-bill",
    category: "order_issue",
    subject: "Clarification on atta swap price difference",
    status: "in_progress",
    unreadByCustomer: true,
    unreadByAdmin: false,
    createdAt: "2026-12-04T10:15:00.000Z",
    updatedAt: "2026-12-05T08:30:00.000Z",
    messages: [
      {
        id: "tmsg-1",
        sender: "customer",
        text: "Hi, Sharma General Store proposed Fortune Atta 10kg instead of Aashirvaad. Will I only be charged the Fortune price?",
        timestamp: "2026-12-04T10:15:00.000Z",
      },
      {
        id: "tmsg-2",
        sender: "admin",
        text: "Hello Aarav! Yes, if you tap Accept on the swap, you pay ₹430 (₹25 less than Aashirvaad). Your bill updates immediately before payment.",
        timestamp: "2026-12-05T08:30:00.000Z",
      },
    ],
  },
  {
    id: "tkt-102",
    ticketNumber: "SUP-1019",
    customerId: "cust-01",
    category: "delivery",
    subject: "Evening delivery slot gate entry note",
    status: "resolved",
    unreadByCustomer: false,
    unreadByAdmin: false,
    createdAt: "2026-11-18T14:00:00.000Z",
    updatedAt: "2026-11-19T09:10:00.000Z",
    resolvedAt: "2026-11-19T09:10:00.000Z",
    messages: [
      {
        id: "tmsg-3",
        sender: "customer",
        text: "Please remind delivery rider to call intercom 302 at Gulmohar Heights gate.",
        timestamp: "2026-11-18T14:00:00.000Z",
      },
      {
        id: "tmsg-4",
        sender: "admin",
        text: "Noted! You can also save this in your Address book landmark field so every shop sees it automatically.",
        timestamp: "2026-11-19T09:10:00.000Z",
      },
    ],
  },
];
