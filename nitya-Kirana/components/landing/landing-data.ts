export interface LandingCategory {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  href: string;
  imageSlug: string;
}

export interface FeaturedProduct {
  id: string;
  itemId: string;
  imageSlug: string;
  name: string;
  nameHi: string;
  packSize: string;
  category: string;
  categoryHi: string;
  price: number;
  originalPrice: number;
  discountLabel: string;
  rating: number;
}

// HI: machine-translated, needs native review
export const LANDING_CATEGORIES: LandingCategory[] = [
  {
    id: "fruits",
    title: "Fresh Fruits",
    titleHi: "ताज़ा फल",
    description: "Orchard-picked apples, bananas, and seasonal mangoes.",
    descriptionHi: "बगीचे से चुने सेब, केले और मौसमी आम।",
    href: "/c/list/new",
    imageSlug: "cat-fruits",
  },
  {
    id: "vegetables",
    title: "Vegetables",
    titleHi: "सब्ज़ियाँ",
    description: "Crisp greens, farm tomatoes, and daily sabzi staples.",
    descriptionHi: "ताज़ा हरी पत्तेदार सब्ज़ियाँ, टमाटर और रोज़ की सब्ज़ी।",
    href: "/c/list/new",
    imageSlug: "cat-vegetables",
  },
  {
    id: "dairy",
    title: "Dairy Products",
    titleHi: "डेयरी उत्पाद",
    description: "Morning milk, fresh paneer, curd, and pure cow ghee.",
    descriptionHi: "सुबह का दूध, ताज़ा पनीर, दही और शुद्ध गाय का घी।",
    href: "/c/shops/shop-sharma",
    imageSlug: "cat-dairy",
  },
  {
    id: "bakery",
    title: "Bakery",
    titleHi: "बेकरी",
    description: "Warm whole-wheat loaves, pav, and morning rusks.",
    descriptionHi: "आटा ब्रेड, पाव और सुबह के रस्क।",
    href: "/c/shops/shop-sharma",
    imageSlug: "cat-atta-flour",
  },
  {
    id: "beverages",
    title: "Beverages",
    titleHi: "पेय पदार्थ",
    description: "Assam tea leaves, filter coffee, and refreshing drinks.",
    descriptionHi: "असम की चायपत्ती, कॉफ़ी और ताज़गी भरे पेय।",
    href: "/c/shops/shop-fatima",
    imageSlug: "cat-sugar-tea",
  },
  {
    id: "snacks",
    title: "Snacks",
    titleHi: "स्नैक्स",
    description: "Crispy namkeen, biscuits, noodles, and evening bites.",
    descriptionHi: "कुरकुरी नमकीन, बिस्कुट, नूडल्स और शाम का नाश्ता।",
    href: "/c/shops/shop-gupta",
    imageSlug: "cat-rice-grains",
  },
  {
    id: "household",
    title: "Household Essentials",
    titleHi: "घरेलू सामान",
    description: "Detergents, dishwash gels, and daily home care.",
    descriptionHi: "डिटर्जेंट, डिशवॉश जेल और घर की सफ़ाई का सामान।",
    href: "/c/shops/shop-reddy",
    imageSlug: "cat-oil-ghee",
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: "fp-1",
    itemId: "item-01",
    imageSlug: "wheat-flour-atta",
    name: "Aashirvaad Shudh Chakki Atta",
    nameHi: "आशीर्वाद शुद्ध चक्की आटा",
    packSize: "10 kg",
    category: "Bakery",
    categoryHi: "आटा व बेकरी",
    price: 455,
    originalPrice: 520,
    discountLabel: "13% OFF",
    rating: 4.9,
  },
  {
    id: "fp-2",
    itemId: "item-39",
    imageSlug: "milk",
    name: "Amul Taaza Fresh Toned Milk",
    nameHi: "अमूल ताज़ा टोंड दूध",
    packSize: "1 L",
    category: "Dairy Products",
    categoryHi: "डेयरी उत्पाद",
    price: 56,
    originalPrice: 64,
    discountLabel: "12% OFF",
    rating: 4.8,
  },
  {
    id: "fp-3",
    itemId: "item-24",
    imageSlug: "cooking-oil",
    name: "Amul Pure Cow Ghee",
    nameHi: "अमूल शुद्ध गाय घी",
    packSize: "500 ml",
    category: "Dairy Products",
    categoryHi: "डेयरी उत्पाद",
    price: 335,
    originalPrice: 390,
    discountLabel: "14% OFF",
    rating: 4.9,
  },
  {
    id: "fp-4",
    itemId: "item-11",
    imageSlug: "toor-dal",
    name: "Tata Sampann Unpolished Toor Dal",
    nameHi: "टाटा संपन्न तूर दाल",
    packSize: "1 kg",
    category: "Vegetables",
    categoryHi: "दाल व सब्ज़ियाँ",
    price: 195,
    originalPrice: 240,
    discountLabel: "19% OFF",
    rating: 4.7,
  },
  {
    id: "fp-5",
    itemId: "item-46",
    imageSlug: "tea-leaves",
    name: "Tata Tea Gold Assam Blend",
    nameHi: "टाटा टी गोल्ड असम चाय",
    packSize: "500 g",
    category: "Beverages",
    categoryHi: "पेय पदार्थ",
    price: 275,
    originalPrice: 340,
    discountLabel: "19% OFF",
    rating: 4.8,
  },
  {
    id: "fp-6",
    itemId: "item-44",
    imageSlug: "cat-atta-flour",
    name: "Harvest Gold Whole Wheat Bread",
    nameHi: "हार्वेस्ट गोल्ड आटा ब्रेड",
    packSize: "400 g",
    category: "Bakery",
    categoryHi: "बेकरी",
    price: 52,
    originalPrice: 60,
    discountLabel: "13% OFF",
    rating: 4.6,
  },
  {
    id: "fp-7",
    itemId: "item-52",
    imageSlug: "poha-flakes",
    name: "Haldiram's Crispy Aloo Bhujia",
    nameHi: "हल्दीराम आलू भुजिया",
    packSize: "400 g",
    category: "Snacks",
    categoryHi: "स्नैक्स",
    price: 102,
    originalPrice: 135,
    discountLabel: "24% OFF",
    rating: 4.8,
  },
  {
    id: "fp-8",
    itemId: "item-54",
    imageSlug: "salt",
    name: "Surf Excel Easy Wash Detergent",
    nameHi: "सर्फ एक्सेल ईज़ी वॉश डिटर्जेंट",
    packSize: "1 kg",
    category: "Household Essentials",
    categoryHi: "घरेलू सामान",
    price: 142,
    originalPrice: 210,
    discountLabel: "32% OFF",
    rating: 4.7,
  },
];
