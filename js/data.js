// Sample data for Bahadurabad Food Street demo. All prices in PKR.
const CATEGORIES = ["All","BBQ","Desi","Fast Food","Chinese","Seafood","Sweets","Juice","Chai"];

const SHOPS = [
  {id:1, name:"Grill House BBQ", cat:"BBQ", rating:4.7, timing:"6 PM – 3 AM", price:"Rs. 400–1200", loc:"Near Char Minar Chowrangi"},
  {id:2, name:"Al Madina BBQ", cat:"BBQ", rating:4.5, timing:"5 PM – 2 AM", price:"Rs. 300–900", loc:"Street corner, Block 5"},
  {id:3, name:"Student Biryani Point", cat:"Desi", rating:4.6, timing:"12 PM – 2 AM", price:"Rs. 200–500", loc:"Main strip, shop 7"},
  {id:4, name:"Karachi Haleem House", cat:"Desi", rating:4.4, timing:"4 PM – 1 AM", price:"Rs. 150–400", loc:"Opposite family hall"},
  {id:5, name:"Burger Lab Style", cat:"Fast Food", rating:4.5, timing:"1 PM – 3 AM", price:"Rs. 350–800", loc:"Food street lane 2"},
  {id:6, name:"Pizza Point", cat:"Fast Food", rating:4.2, timing:"12 PM – 3 AM", price:"Rs. 400–1500", loc:"Lane 2, next to juice corner"},
  {id:7, name:"Chinese Wok", cat:"Chinese", rating:4.3, timing:"5 PM – 1 AM", price:"Rs. 350–900", loc:"Covered seating area"},
  {id:8, name:"Fish Fry Point", cat:"Seafood", rating:4.4, timing:"5 PM – 2 AM", price:"Rs. 400–1100", loc:"Street entrance"},
  {id:9, name:"Falooda & Ice Cream", cat:"Sweets", rating:4.6, timing:"2 PM – 3 AM", price:"Rs. 150–450", loc:"Corner shop, chowrangi view"},
  {id:10, name:"Fresh Juice Corner", cat:"Juice", rating:4.3, timing:"11 AM – 2 AM", price:"Rs. 100–350", loc:"Mid street"},
  {id:11, name:"Chai Dhaba", cat:"Chai", rating:4.5, timing:"4 PM – 3 AM", price:"Rs. 50–250", loc:"Open-air dhaba, street end"},
  {id:12, name:"Karachi Sweets", cat:"Sweets", rating:4.4, timing:"10 AM – 12 AM", price:"Rs. 100–600", loc:"Entrance plaza"}
];

// dishes: [shopId, name, price, veg, desc]
const MENU = [
  [1,"Chicken Tikka",450,false,"Charcoal-grilled marinated chicken leg piece"],
  [1,"Malai Boti",550,false,"Creamy melt-in-mouth BBQ cubes"],
  [1,"Seekh Kebab",400,false,"Minced beef kebabs, smoky and spicy"],
  [1,"Whole Chargha",1150,false,"Full steamed-then-fried chicken, Karachi style"],
  [2,"Beef Behari Boti",520,false,"Thin beef strips in raw paprika marinade"],
  [2,"Chicken Wings BBQ",380,false,"Six pieces, tangy BBQ glaze"],
  [2,"Gola Kebab",430,false,"Round juicy kebab with chutney"],
  [2,"BBQ Platter",980,false,"Mixed grill for two"],
  [3,"Chicken Biryani",280,false,"Single plate, masala-dar sindhi biryani"],
  [3,"Beef Biryani",350,false,"Slow-cooked beef with fragrant rice"],
  [3,"Biryani Family Pack",950,false,"1 kg pack with raita and salad"],
  [3,"Chicken Pulao",260,false,"Yakhni pulao with shorba"],
  [4,"Haleem Special",300,false,"Beef haleem with fried onion and lemon"],
  [4,"Chicken Haleem",280,false,"Lighter version, same garam masala"],
  [4,"Nihari Plate",450,false,"Slow-cooked overnight, with nihari masala"],
  [4,"Maghaz Nihari",520,false,"Nihari with brain masala, a Karachi classic"],
  [5,"Zinger Burger",480,false,"Crispy fried chicken, mayo and lettuce"],
  [5,"Beef Smash Burger",620,false,"Double smashed patty with cheese"],
  [5,"Loaded Fries",350,true,"Fries with cheese sauce and jalapeños"],
  [5,"Chicken Shawarma",300,false,"Wrap with garlic sauce and pickles"],
  [6,"Chicken Fajita Pizza (M)",750,false,"Medium 12-inch with capsicum and onion"],
  [6,"Cheese Pizza (M)",650,true,"Classic mozzarella overload"],
  [6,"Garlic Bread",250,true,"Baked with butter, garlic and herbs"],
  [6,"Chicken Tikka Pizza (L)",1150,false,"Large, desi-spiced tikka topping"],
  [7,"Chicken Chow Mein",480,false,"Stir-fried noodles with vegetables"],
  [7,"Egg Fried Rice",420,true,"Wok-tossed rice with egg and spring onion"],
  [7,"Chicken Manchurian",550,false,"Fried chicken balls in tangy gravy"],
  [7,"Veg Spring Rolls",320,true,"Crispy rolls with sweet chilli dip"],
  [8,"Fried Fish (Rahu)",600,false,"Battered and fried, served with chutney"],
  [8,"Fish Tikka",750,false,"Boneless cubes, char-grilled"],
  [8,"Prawns Masala",950,false,"Karachi-style spicy prawn masala"],
  [8,"Fish Fingers",450,false,"Crispy strips with tartar sauce"],
  [9,"Special Falooda",350,true,"Rose syrup, vermicelli, ice cream and nuts"],
  [9,"Kulfi Falooda",300,true,"Traditional kulfi over falooda"],
  [9,"Mango Ice Cream Cup",180,true,"Seasonal scoop, two scoops"],
  [9,"Mix Fruit Gola",220,true,"Ice gola with fruit syrup"],
  [10,"Fresh Orange Juice",200,true,"Hand-pressed, no sugar added"],
  [10,"Sugarcane Juice",150,true,"Ice-cold, with lemon and ginger"],
  [10,"Mango Shake",280,true,"Thick shake with fresh mango"],
  [10,"Fruit Chaat Plate",250,true,"Seasonal fruit with chaat masala"],
  [11,"Doodh Patti Chai",80,true,"Kadak chai, boiled in milk"],
  [11,"Karak Chai",60,true,"Strong masala chai cup"],
  [11,"Malai Chai",120,true,"Creamy chai with malai on top"],
  [11,"Paratha with Omelette",250,true,"Crispy paratha, desi omelette"],
  [12,"Gulab Jamun (4 pcs)",200,true,"Warm, syrup-soaked, khoya based"],
  [12,"Ras Malai (2 pcs)",250,true,"Soft patties in thickened milk"],
  [12,"Jalebi (half kg)",300,true,"Crisp, saffron syrup jalebi"],
  [12,"Barfi Box (500g)",550,true,"Mixed mithai box for family"]
];

const DEALS = [
  {code:"FOODSTREET10", pct:10, title:"10% off your order", valid:"Daily, 12 PM – 3 AM", min:0},
  {code:"CHAI20", pct:20, title:"20% off orders above Rs. 1000", valid:"Weekends, 9 PM – 1 AM", min:1000},
  {code:"BIRYANI15", pct:15, title:"15% off orders above Rs. 500", valid:"Monday to Thursday", min:500}
];

const SEED_REVIEWS = [
  {name:"Ahmed R.", stars:5, text:"Biryani and haleem level alag hai. Family ke saath raat 11 baje gaya, maza aa gaya."},
  {name:"Sana K.", stars:4, text:"BBQ smoke smell hi kaafi hai. Parking weekend pe thori mushkil hai."},
  {name:"Bilal A.", stars:5, text:"Chai dhaba pe raat 2 baje bhi bheed. Best late-night spot in Karachi."}
];

const TILE_COLORS = ["#d96a1a,#8a3a10","#e04434,#7a1f16","#c98a2a,#6e4a10","#b8542a,#5e2610","#8a5a2a,#3f2a10","#d9534f,#6e1f1c"];
function tileStyle(seed){
  const c = TILE_COLORS[seed % TILE_COLORS.length].split(",");
  return "background:linear-gradient(135deg,"+c[0]+","+c[1]+")";
}