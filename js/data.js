/* Bahadurabad Food Street — sample data (demo). All prices in PKR. */
"use strict";

const SHOPS = [
  { id: "s1", name: "Coal & Fire Grill House", cat: "BBQ", rating: 4.7, timing: "6 PM – 3 AM", priceRange: "Rs. 400–1500", spot: "Shop 3, main street", hue: 18,
    menu: [
      { id: "m1", name: "Chicken Tikka", desc: "Charcoal par senka hua juicy tikka", price: 350, veg: false },
      { id: "m2", name: "Malai Boti", desc: "Creamy marinade, melt-in-mouth boti", price: 450, veg: false },
      { id: "m3", name: "Seekh Kebab (4 pcs)", desc: "Masaledar beef seekh kebab", price: 480, veg: false },
      { id: "m4", name: "Full Chargha", desc: "Puri fried chargha, masala coating", price: 950, veg: false }
    ] },
  { id: "s2", name: "Al Madina BBQ", cat: "BBQ", rating: 4.5, timing: "5 PM – 2 AM", priceRange: "Rs. 300–1200", spot: "Shop 7, chowrangi side", hue: 12,
    menu: [
      { id: "m5", name: "Chicken Seekh Kebab", desc: "Reshedar chicken kebab", price: 380, veg: false },
      { id: "m6", name: "BBQ Platter (family)", desc: "Tikka, boti, kebab, naan ke saath", price: 1450, veg: false },
      { id: "m7", name: "Behari Boti", desc: "Patli behari cut, soft aur juicy", price: 420, veg: false }
    ] },
  { id: "s3", name: "Student Biryani Point", cat: "Desi", rating: 4.6, timing: "12 PM – 1 AM", priceRange: "Rs. 150–500", spot: "Shop 1, entrance", hue: 32,
    menu: [
      { id: "m8", name: "Chicken Biryani", desc: "Dum biryani, aloo ke saath", price: 250, veg: false },
      { id: "m9", name: "Beef Biryani", desc: "Goshtedar beef biryani", price: 320, veg: false },
      { id: "m10", name: "Zarda", desc: "Meethi zarda, ghee aur dry fruits", price: 120, veg: true }
    ] },
  { id: "s4", name: "Karachi Haleem House", cat: "Desi", rating: 4.4, timing: "4 PM – 1 AM", priceRange: "Rs. 200–600", spot: "Shop 9, mid street", hue: 26,
    menu: [
      { id: "m11", name: "Haleem (single)", desc: "Garma garam haleem, lemon aur pyaz", price: 280, veg: false },
      { id: "m12", name: "Nihari (2 pcs)", desc: "Nihari with nihari masala aur naan", price: 550, veg: false },
      { id: "m13", name: "Chicken Karahi (half)", desc: "Desi ghee karahi, adrak garnish", price: 850, veg: false }
    ] },
  { id: "s5", name: "Bun Factory", cat: "Fast Food", rating: 4.3, timing: "1 PM – 2 AM", priceRange: "Rs. 200–700", spot: "Shop 12, corner", hue: 42,
    menu: [
      { id: "m14", name: "Zinger Burger", desc: "Crispy fillet, mayo aur salad", price: 450, veg: false },
      { id: "m15", name: "Beef Cheese Burger", desc: "Juicy patty, double cheese", price: 520, veg: false },
      { id: "m16", name: "Loaded Fries", desc: "Cheese sauce aur chicken chunks", price: 300, veg: false },
      { id: "m17", name: "Veg Burger", desc: "Crispy veg patty, imli sauce", price: 220, veg: true }
    ] },
  { id: "s6", name: "Pizza Point", cat: "Fast Food", rating: 4.2, timing: "1 PM – 2 AM", priceRange: "Rs. 350–1200", spot: "Shop 14, chowrangi view", hue: 8,
    menu: [
      { id: "m18", name: "Chicken Tikka Pizza (M)", desc: "Hand-tossed, tikka topping", price: 750, veg: false },
      { id: "m19", name: "Veggie Pizza (M)", desc: "Capsicum, onion, mushroom, olives", price: 650, veg: true },
      { id: "m20", name: "Shawarma", desc: "Chicken shawarma, garlic sauce", price: 280, veg: false }
    ] },
  { id: "s7", name: "Wok Express Chinese", cat: "Chinese", rating: 4.1, timing: "2 PM – 12 AM", priceRange: "Rs. 300–900", spot: "Shop 16", hue: 0,
    menu: [
      { id: "m21", name: "Chicken Chow Mein", desc: "Wok-tossed noodles, vegetables", price: 450, veg: false },
      { id: "m22", name: "Veg Fried Rice", desc: "Soy-tossed rice with greens", price: 350, veg: true },
      { id: "m23", name: "Chicken Manchurian", desc: "Sweet-spicy gravy with fried chicken", price: 550, veg: false }
    ] },
  { id: "s8", name: "Fish Fry Point", cat: "Seafood", rating: 4.4, timing: "5 PM – 1 AM", priceRange: "Rs. 300–1000", spot: "Shop 5, near parking", hue: 190,
    menu: [
      { id: "m24", name: "Fried Fish (half kg)", desc: "Besan-coated, imli chutney", price: 700, veg: false },
      { id: "m25", name: "Prawns Masala (half kg)", desc: "Desi masala prawns", price: 950, veg: false },
      { id: "m26", name: "Fish Fingers (6 pcs)", desc: "Crispy strips, tartar sauce", price: 380, veg: false }
    ] },
  { id: "s9", name: "Falooda & Ice Cream Corner", cat: "Sweets", rating: 4.6, timing: "12 PM – 3 AM", priceRange: "Rs. 150–450", spot: "Shop 20, end of street", hue: 300,
    menu: [
      { id: "m27", name: "Special Falooda", desc: "Kulfi, rabri, jelly, sev", price: 350, veg: true },
      { id: "m28", name: "Kashmiri Chai", desc: "Pink chai, pistachio topping", price: 150, veg: true },
      { id: "m29", name: "Ice Cream Scoops (3)", desc: "Kulfi falooda flavour options", price: 220, veg: true }
    ] },
  { id: "s10", name: "Fresh Juice Corner", cat: "Juice", rating: 4.3, timing: "11 AM – 1 AM", priceRange: "Rs. 100–350", spot: "Shop 2, entrance side", hue: 100,
    menu: [
      { id: "m30", name: "Fresh Orange Juice", desc: "Spot fresh squeezed", price: 180, veg: true },
      { id: "m31", name: "Sugar Cane Juice", desc: "Adrak aur lemon ke saath", price: 150, veg: true },
      { id: "m32", name: "Mango Shake (seasonal)", desc: "Thick mango shake", price: 300, veg: true }
    ] },
  { id: "s11", name: "Chai Dhaba No. 1", cat: "Tea/Chai", rating: 4.5, timing: "4 PM – 3 AM", priceRange: "Rs. 80–300", spot: "Shop 22, street end", hue: 28,
    menu: [
      { id: "m33", name: "Doodh Patti Chai", desc: "Kadak doodh patti, cut chai", price: 100, veg: true },
      { id: "m34", name: "Paratha Roll (veg)", desc: "Aloo aur anday-free veg roll", price: 220, veg: true },
      { id: "m35", name: "Chicken Paratha Roll", desc: "Grilled chicken roll, chutney", price: 300, veg: false }
    ] },
  { id: "s12", name: "Madina Sweets & Mithai", cat: "Sweets", rating: 4.2, timing: "10 AM – 12 AM", priceRange: "Rs. 100–600", spot: "Shop 25, chowrangi corner", hue: 48,
    menu: [
      { id: "m36", name: "Gulab Jamun (per dozen)", desc: "Garam syrup-soaked jamun", price: 350, veg: true },
      { id: "m37", name: "Ras Malai (4 pcs)", desc: "Chilled rasmalai, pista topping", price: 400, veg: true },
      { id: "m38", name: "Jalebi (half kg)", desc: "Crispy jalebi, fresh fried", price: 300, veg: true }
    ] }
];

const DEALS = [
  { code: "FOODSTREET10", off: 10, label: "10% off poori order par", valid: "Rozana 12 PM – 3 AM", min: 0 },
  { code: "BIRYANI15", off: 15, label: "15% off Rs. 500+ ke order par", valid: "Daily, lunch hours", min: 500 },
  { code: "CHAI20", off: 20, label: "20% off Rs. 1000+ family order par", valid: "Weekend raat 8 PM ke baad", min: 1000 }
];

const SEED_REVIEWS = [
  { name: "Ahmed R.", rating: 5, text: "BBQ Tonight style grill house ki malai boti lajawab hai. Family ke saath aaya, seating bhi achi thi.", date: "2026-01-10" },
  { name: "Sana K.", rating: 4, text: "Biryani point ka chicken biryani best hai, rush weekend par zyada hota hai thora wait karna parta hai.", date: "2026-01-14" },
  { name: "Bilal M.", rating: 5, text: "Raat 1 baje falooda khaya, fresh aur tasty. Parking thori mushkil thi lekin worth it.", date: "2026-01-18" }
];

const ORDER_STATUSES = ["Received", "Preparing", "On the Way", "Delivered"];