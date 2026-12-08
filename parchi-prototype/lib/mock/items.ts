import type { Item } from "@/lib/types";

export const MOCK_ITEMS: Item[] = [
  // Atta & Rice (10)
  { id: "item-01", name: "Aashirvaad Shudh Chakki Atta", nameHi: "आशीर्वाद शुद्ध चक्की आटा", category: "Atta & Rice", brand: "Aashirvaad", packSize: "10 kg", mrp: 485, price: 455, imageSlug: "wheat-flour-atta" },
  { id: "item-02", name: "Aashirvaad Select Sharbati Atta", nameHi: "आशीर्वाद शरबती आटा", category: "Atta & Rice", brand: "Aashirvaad", packSize: "5 kg", mrp: 310, price: 290 },
  { id: "item-03", name: "Fortune Chakki Fresh Atta", nameHi: "फॉर्च्यून चक्की फ्रेश आटा", category: "Atta & Rice", brand: "Fortune", packSize: "10 kg", mrp: 460, price: 430 },
  { id: "item-04", name: "India Gate Basmati Rice Classic", nameHi: "इंडिया गेट बासमती चावल", category: "Atta & Rice", brand: "India Gate", packSize: "5 kg", mrp: 680, price: 625, imageSlug: "basmati-rice" },
  { id: "item-05", name: "Daawat Rozana Super Basmati", nameHi: "दावत रोज़ाना बासमती चावल", category: "Atta & Rice", brand: "Daawat", packSize: "5 kg", mrp: 495, price: 460 },
  { id: "item-06", name: "Sona Masoori Steam Rice", nameHi: "सोना मसूरी चावल", category: "Atta & Rice", brand: "Local Mill", packSize: "5 kg", mrp: 340, price: 320 },
  { id: "item-07", name: "Rajdhani Besan", nameHi: "राजधानी बेसन", category: "Atta & Rice", brand: "Rajdhani", packSize: "1 kg", mrp: 125, price: 112, imageSlug: "besan-flour" },
  { id: "item-08", name: "Suji / Rava Fine", nameHi: "सूजी / रवा", category: "Atta & Rice", brand: "Rajdhani", packSize: "500 g", mrp: 45, price: 40 },
  { id: "item-09", name: "Poha Thick (Chiwda)", nameHi: "मोटा पोहा", category: "Atta & Rice", brand: "Tata Sampann", packSize: "1 kg", mrp: 85, price: 78, imageSlug: "poha-flakes" },
  { id: "item-10", name: "Daliya Broken Wheat", nameHi: "दलिया", category: "Atta & Rice", brand: "Fortune", packSize: "500 g", mrp: 52, price: 46 },

  // Dal & Pulses (10)
  { id: "item-11", name: "Tata Sampann Toor Dal", nameHi: "टाटा अरहर / तूर दाल", category: "Dal & Pulses", brand: "Tata Sampann", packSize: "1 kg", mrp: 215, price: 195, imageSlug: "toor-dal" },
  { id: "item-12", name: "Unpolished Moong Dal Yellow", nameHi: "मूंग दाल धुली", category: "Dal & Pulses", brand: "Tata Sampann", packSize: "1 kg", mrp: 175, price: 162, imageSlug: "moong-dal" },
  { id: "item-13", name: "Chana Dal", nameHi: "चना दाल", category: "Dal & Pulses", brand: "Rajdhani", packSize: "1 kg", mrp: 120, price: 110, imageSlug: "chana-dal" },
  { id: "item-14", name: "Masoor Dal Lal", nameHi: "लाल मसूर दाल", category: "Dal & Pulses", brand: "Local Mill", packSize: "1 kg", mrp: 145, price: 132 },
  { id: "item-15", name: "Urad Dal Black Whole", nameHi: "साबुत काली उड़द", category: "Dal & Pulses", brand: "Tata Sampann", packSize: "1 kg", mrp: 185, price: 172 },
  { id: "item-16", name: "Rajma Chitra", nameHi: "राजमा चित्रा", category: "Dal & Pulses", brand: "Rajdhani", packSize: "1 kg", mrp: 190, price: 175 },
  { id: "item-17", name: "Kabuli Chana", nameHi: "काबुली चना", category: "Dal & Pulses", brand: "Rajdhani", packSize: "1 kg", mrp: 185, price: 168 },
  { id: "item-18", name: "Kala Chana", nameHi: "काला चना", category: "Dal & Pulses", brand: "Local Mill", packSize: "1 kg", mrp: 110, price: 98 },
  { id: "item-19", name: "Moong Sabut Green", nameHi: "साबुत हरी मूंग", category: "Dal & Pulses", brand: "Tata Sampann", packSize: "500 g", mrp: 95, price: 86 },
  { id: "item-20", name: "Raw Peanuts (Singdana)", nameHi: "कच्ची मूंगफली", category: "Dal & Pulses", brand: "Local Mill", packSize: "500 g", mrp: 98, price: 88 },

  // Oil & Ghee (8)
  { id: "item-21", name: "Fortune Sunlite Refined Sunflower Oil", nameHi: "फॉर्च्यून सूरजमुखी तेल", category: "Oil & Ghee", brand: "Fortune", packSize: "1 L", mrp: 155, price: 142, imageSlug: "cooking-oil" },
  { id: "item-22", name: "Dhara Kachchi Ghani Mustard Oil", nameHi: "धारा सरसों तेल", category: "Oil & Ghee", brand: "Dhara", packSize: "1 L", mrp: 175, price: 160 },
  { id: "item-23", name: "Saffola Gold Blended Oil", nameHi: "सफोला गोल्ड तेल", category: "Oil & Ghee", brand: "Saffola", packSize: "1 L", mrp: 205, price: 188, lowStock: true },
  { id: "item-24", name: "Amul Pure Cow Ghee", nameHi: "अमूल शुद्ध गाय घी", category: "Oil & Ghee", brand: "Amul", packSize: "500 ml", mrp: 350, price: 335 },
  { id: "item-25", name: "Patanjali Cow Ghee", nameHi: "पतंजलि गाय घी", category: "Oil & Ghee", brand: "Patanjali", packSize: "500 ml", mrp: 340, price: 325 },
  { id: "item-26", name: "Groundnut Filtered Oil", nameHi: "मूंगफली का तेल", category: "Oil & Ghee", brand: "Gulab", packSize: "1 L", mrp: 210, price: 195 },
  { id: "item-27", name: "Parachute Pure Coconut Oil", nameHi: "पैराशूट नारियल तेल", category: "Oil & Ghee", brand: "Parachute", packSize: "500 ml", mrp: 185, price: 170 },
  { id: "item-28", name: "Gowardhan Pure Ghee", nameHi: "गोवर्धन शुद्ध घी", category: "Oil & Ghee", brand: "Gowardhan", packSize: "1 L", mrp: 690, price: 655 },

  // Spices & Masala (10)
  { id: "item-29", name: "Tata Salt Iodised", nameHi: "टाटा नमक", category: "Spices & Masala", brand: "Tata", packSize: "1 kg", mrp: 28, price: 27, imageSlug: "salt" },
  { id: "item-30", name: "MDH Haldi Powder", nameHi: "एमडीएच हल्दी पाउडर", category: "Spices & Masala", brand: "MDH", packSize: "200 g", mrp: 76, price: 70, imageSlug: "turmeric-powder" },
  { id: "item-31", name: "Everest Tikhalal Chilli Powder", nameHi: "एवरेस्ट लाल मिर्च पाउडर", category: "Spices & Masala", brand: "Everest", packSize: "200 g", mrp: 98, price: 90, imageSlug: "red-chilli-powder" },
  { id: "item-32", name: "Catch Dhania Powder", nameHi: "कैच धनिया पाउडर", category: "Spices & Masala", brand: "Catch", packSize: "200 g", mrp: 72, price: 66 },
  { id: "item-33", name: "Everest Garam Masala", nameHi: "एवरेस्ट गरम मसाला", category: "Spices & Masala", brand: "Everest", packSize: "100 g", mrp: 88, price: 82 },
  { id: "item-34", name: "Jeera Whole (Cumin)", nameHi: "साबुत जीरा", category: "Spices & Masala", brand: "Catch", packSize: "200 g", mrp: 145, price: 132, imageSlug: "jeera-cumin" },
  { id: "item-35", name: "Mustard Seeds (Rai)", nameHi: "राई / सरसों दाना", category: "Spices & Masala", brand: "Local Spice", packSize: "200 g", mrp: 42, price: 38 },
  { id: "item-36", name: "Madhur Pure Sugar", nameHi: "मधुर चीनी", category: "Spices & Masala", brand: "Madhur", packSize: "1 kg", mrp: 62, price: 56, imageSlug: "sugar" },
  { id: "item-37", name: "Organic Jaggery Powder (Gud)", nameHi: "गुड़ पाउडर", category: "Spices & Masala", brand: "24 Mantra", packSize: "500 g", mrp: 80, price: 72 },
  { id: "item-38", name: "MDH Chana Masala", nameHi: "एमडीएच चना मसाला", category: "Spices & Masala", brand: "MDH", packSize: "100 g", mrp: 74, price: 68 },

  // Dairy & Bread (7)
  { id: "item-39", name: "Amul Taaza Toned Milk", nameHi: "अमूल ताज़ा दूध", category: "Dairy & Bread", brand: "Amul", packSize: "1 L", mrp: 56, price: 56, imageSlug: "milk" },
  { id: "item-40", name: "Amul Gold Full Cream Milk", nameHi: "अमूल गोल्ड दूध", category: "Dairy & Bread", brand: "Amul", packSize: "1 L", mrp: 68, price: 68 },
  { id: "item-41", name: "Amul Pasteurised Butter", nameHi: "अमूल मक्खन", category: "Dairy & Bread", brand: "Amul", packSize: "100 g", mrp: 60, price: 58 },
  { id: "item-42", name: "Amul Fresh Paneer", nameHi: "अमूल पनीर", category: "Dairy & Bread", brand: "Amul", packSize: "200 g", mrp: 95, price: 90, lowStock: true, imageSlug: "paneer" },
  { id: "item-43", name: "Mother Dairy Classic Curd", nameHi: "मदर डेयरी दही", category: "Dairy & Bread", brand: "Mother Dairy", packSize: "400 g", mrp: 45, price: 45, imageSlug: "curd-dahi" },
  { id: "item-44", name: "Harvest Gold Whole Wheat Bread", nameHi: "हार्वेस्ट गोल्ड आटा ब्रेड", category: "Dairy & Bread", brand: "Harvest Gold", packSize: "400 g", mrp: 55, price: 52 },
  { id: "item-45", name: "Farm Fresh Eggs", nameHi: "ताज़ा अंडे", category: "Dairy & Bread", brand: "Local Farm", packSize: "12 pcs", mrp: 96, price: 90 },

  // Tea, Coffee & Snacks (8)
  { id: "item-46", name: "Tata Tea Gold", nameHi: "टाटा टी गोल्ड", category: "Tea, Coffee & Snacks", brand: "Tata Tea", packSize: "500 g", mrp: 295, price: 275, imageSlug: "tea-leaves" },
  { id: "item-47", name: "Brooke Bond Red Label Tea", nameHi: "रेड लेबल चाय", category: "Tea, Coffee & Snacks", brand: "Red Label", packSize: "500 g", mrp: 270, price: 252 },
  { id: "item-48", name: "Nescafe Classic Instant Coffee", nameHi: "नेस्कैफे क्लासिक कॉफ़ी", category: "Tea, Coffee & Snacks", brand: "Nescafe", packSize: "100 g", mrp: 360, price: 340 },
  { id: "item-49", name: "Parle-G Gold Biscuits", nameHi: "पारले-जी गोल्ड बिस्कुट", category: "Tea, Coffee & Snacks", brand: "Parle", packSize: "250 g", mrp: 30, price: 28 },
  { id: "item-50", name: "Britannia Marie Gold", nameHi: "ब्रिटानिया मैरी गोल्ड", category: "Tea, Coffee & Snacks", brand: "Britannia", packSize: "250 g", mrp: 40, price: 38 },
  { id: "item-51", name: "Maggi 2-Minute Masala Noodles", nameHi: "मैगी मसाला नूडल्स", category: "Tea, Coffee & Snacks", brand: "Maggi", packSize: "420 g (6-pack)", mrp: 90, price: 84 },
  { id: "item-52", name: "Haldiram Aloo Bhujia", nameHi: "हल्दीराम आलू भुजिया", category: "Tea, Coffee & Snacks", brand: "Haldiram", packSize: "400 g", mrp: 110, price: 102 },
  { id: "item-53", name: "Kissan Fresh Tomato Ketchup", nameHi: "किसान टोमैटो केचप", category: "Tea, Coffee & Snacks", brand: "Kissan", packSize: "500 g", mrp: 115, price: 105 },

  // Home & Personal (7)
  { id: "item-54", name: "Surf Excel Easy Wash Detergent", nameHi: "सर्फ एक्सेल डिटर्जेंट", category: "Home & Personal", brand: "Surf Excel", packSize: "1 kg", mrp: 155, price: 142 },
  { id: "item-55", name: "Vim Dishwash Gel Lemon", nameHi: "विम डिशवॉश जेल", category: "Home & Personal", brand: "Vim", packSize: "500 ml", mrp: 125, price: 112 },
  { id: "item-56", name: "Lizol Disinfectant Floor Cleaner", nameHi: "लाइज़ॉल फ्लोर क्लीनर", category: "Home & Personal", brand: "Lizol", packSize: "1 L", mrp: 225, price: 205 },
  { id: "item-57", name: "Dettol Original Bathing Soap", nameHi: "डेटॉल साबुन (4 पैक)", category: "Home & Personal", brand: "Dettol", packSize: "4 x 125 g", mrp: 180, price: 165 },
  { id: "item-58", name: "Colgate Strong Teeth Toothpaste", nameHi: "कोलगेट टूथपेस्ट", category: "Home & Personal", brand: "Colgate", packSize: "200 g", mrp: 120, price: 108 },
  { id: "item-59", name: "Harpic Power Plus Toilet Cleaner", nameHi: "हार्पिक टॉयलेट क्लीनर", category: "Home & Personal", brand: "Harpic", packSize: "500 ml", mrp: 108, price: 98 },
  { id: "item-60", name: "Good Knight Gold Flash Refill", nameHi: "गुड नाइट रिफिल", category: "Home & Personal", brand: "Good Knight", packSize: "45 ml", mrp: 85, price: 78 },

  // Fresh Vegetables (9)
  { id: "item-61", name: "Red Onion (Pyaz)", nameHi: "लाल प्याज़", category: "Vegetables", brand: "Local Farm", packSize: "1 kg", mrp: 48, price: 42, imageSlug: "onion" },
  { id: "item-62", name: "Farm Fresh Potato (Aloo)", nameHi: "ताज़ा आलू", category: "Vegetables", brand: "Local Farm", packSize: "1 kg", mrp: 38, price: 34, imageSlug: "potato" },
  { id: "item-63", name: "Desi Red Tomato", nameHi: "देसी लाल टमाटर", category: "Vegetables", brand: "Local Farm", packSize: "1 kg", mrp: 55, price: 48, imageSlug: "tomato" },
  { id: "item-64", name: "Fresh Spinach (Palak)", nameHi: "ताज़ा पालक", category: "Vegetables", brand: "Local Farm", packSize: "250 g", mrp: 25, price: 20, imageSlug: "spinach" },
  { id: "item-65", name: "Cauliflower (Gobhi)", nameHi: "फूलगोभी", category: "Vegetables", brand: "Local Farm", packSize: "1 pc (~600 g)", mrp: 45, price: 38, imageSlug: "cauliflower" },
  { id: "item-66", name: "Tender Okra (Bhindi)", nameHi: "ताज़ा भिंडी", category: "Vegetables", brand: "Local Farm", packSize: "500 g", mrp: 40, price: 35, imageSlug: "okra-bhindi" },
  { id: "item-67", name: "Red Carrot (Gajar)", nameHi: "ताज़ा गाजर", category: "Vegetables", brand: "Local Farm", packSize: "500 g", mrp: 35, price: 30, imageSlug: "carrot" },
  { id: "item-68", name: "Green Chilli (Hari Mirch)", nameHi: "हरी मिर्च", category: "Vegetables", brand: "Local Farm", packSize: "100 g", mrp: 15, price: 12, imageSlug: "green-chilli" },
  { id: "item-69", name: "Fresh Coriander (Dhaniya)", nameHi: "ताज़ा हरा धनिया", category: "Vegetables", brand: "Local Farm", packSize: "1 bunch", mrp: 15, price: 12, imageSlug: "coriander" },

  // Fresh Fruits (6)
  { id: "item-70", name: "Robusta Banana (Kela)", nameHi: "ताज़ा केला", category: "Fruits", brand: "Local Orchard", packSize: "6 pcs", mrp: 48, price: 42, imageSlug: "banana" },
  { id: "item-71", name: "Shimla Red Apple (Seb)", nameHi: "शिमला लाल सेब", category: "Fruits", brand: "Local Orchard", packSize: "1 kg", mrp: 195, price: 180, imageSlug: "apple" },
  { id: "item-72", name: "Nagpur Orange (Santra)", nameHi: "नागपुर संतरा", category: "Fruits", brand: "Local Orchard", packSize: "1 kg", mrp: 110, price: 96, imageSlug: "orange" },
  { id: "item-73", name: "Bhagwa Pomegranate (Anaar)", nameHi: "ताज़ा अनार", category: "Fruits", brand: "Local Orchard", packSize: "1 kg", mrp: 185, price: 165, imageSlug: "pomegranate" },
  { id: "item-74", name: "Ripe Papaya (Papita)", nameHi: "पका पपीता", category: "Fruits", brand: "Local Orchard", packSize: "1 pc (~1 kg)", mrp: 75, price: 65, imageSlug: "papaya" },
  { id: "item-75", name: "Alphonso Mango (Aam)", nameHi: "हापुस आम", category: "Fruits", brand: "Local Orchard", packSize: "1 kg", mrp: 280, price: 250, imageSlug: "mango" },
];
