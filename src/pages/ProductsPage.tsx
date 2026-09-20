import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Search, CheckCircle2, ShoppingCart, Filter, Sparkles, X } from "lucide-react";
import smartMachineryImg from "@/assets/smart_farm_machinery.jpg";
import heroFarmersTechImg from "@/assets/hero_farmers_tech.jpg";
import blogAerialFarmImg from "@/assets/blog_aerial_farm.jpg";
import heroExactEcofarmBg from "@/assets/hero_exact_ecofarm_bg.jpg";

const productCategories = [
  "All Products",
  "Regular Vegetables",
  "Exotic Vegetables",
  "Fresh Fruits",
  "Frozen Products",
  "Leafy Greens",
  "Herbs & Spices",
];

const productsList = [
  {
    id: 1,
    name: "Asparagus Fresh",
    marathi: "ताजी अस्पॅरागस",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Tender green spears for fine dining",
  },
  {
    id: 2,
    name: "Baby Corn Fresh",
    marathi: "ताजे बेबी कॉर्न",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Young corn cobs, sweet and tender",
  },
  {
    id: 3,
    name: "Basil",
    marathi: "बेसिल पाने",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Aromatic herb for Italian cuisine",
  },
  {
    id: 4,
    name: "Bathua Leaves",
    marathi: "चकवत पाने",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Nutritious leafy green",
  },
  {
    id: 5,
    name: "Broccoli Fresh",
    marathi: "ताजी ब्रोकोली",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green flowering head, rich in nutrients",
  },
  {
    id: 6,
    name: "Cabbage Chinese",
    marathi: "चायनीज कोबी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Napa cabbage, mild flavor",
  },
  {
    id: 7,
    name: "Cabbage Red",
    marathi: "लाल कोबी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Purple-red cabbage, crunchy",
  },
  {
    id: 8,
    name: "Capsicum Fresh Red",
    marathi: "लाल शिमला मिरची",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet red bell pepper",
  },
  {
    id: 9,
    name: "Capsicum Fresh Yellow",
    marathi: "पिवळी शिमला मिरची",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet yellow bell pepper",
  },
  {
    id: 10,
    name: "Celery Fresh",
    marathi: "ताजी सेलरी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Crunchy stalks, aromatic",
  },
  {
    id: 11,
    name: "Baby Spinach Fresh",
    marathi: "ताजे बेबी पालक",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Tender young spinach leaves",
  },
  {
    id: 12,
    name: "English Cucumber Fresh",
    marathi: "ताजी इंग्लिश काकडी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Long, seedless cucumber",
  },
  {
    id: 13,
    name: "Kale Fresh",
    marathi: "ताजे केल",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Dark green, nutrient-dense leaf",
  },
  {
    id: 14,
    name: "Rocket Leaves",
    marathi: "रॉकेट पाने",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Peppery salad green",
  },
  {
    id: 15,
    name: "Rosemary Fresh",
    marathi: "ताजे रोझमेरी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Aromatic woody herb",
  },
  {
    id: 16,
    name: "Galangal (Thai Ginger)",
    marathi: "थाई आले",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Asian ginger variant, spicy",
  },
  {
    id: 17,
    name: "Knol Khol (Nol Kol)",
    marathi: "कोलकोबी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Bulbous stem vegetable",
  },
  {
    id: 18,
    name: "Leek",
    marathi: "लीक",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Mild onion-like vegetable",
  },
  {
    id: 19,
    name: "Lettuce Iceberg",
    marathi: "आइसबर्ग लेट्यूस",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Crisp, mild salad green",
  },
  {
    id: 20,
    name: "Lettuce Lollo Rosso",
    marathi: "लोलो रॉसो लेट्यूस",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red-frilled lettuce",
  },
  {
    id: 21,
    name: "Lettuce Romaine",
    marathi: "रोमेन लेट्यूस",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Crunchy Caesar salad lettuce",
  },
  {
    id: 22,
    name: "Oregano",
    marathi: "ओरेगानो",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Mediterranean herb",
  },
  {
    id: 23,
    name: "Parsley",
    marathi: "पार्सले",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh green herb",
  },
  {
    id: 24,
    name: "Pak Choi",
    marathi: "पाक चॉय",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Chinese cabbage variant",
  },
  {
    id: 25,
    name: "Romanesco Broccoli",
    marathi: "रोमनेस्को ब्रोकोली",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fractal-patterned green vegetable",
  },
  {
    id: 26,
    name: "Tapioca",
    marathi: "टॅपिओका",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Root vegetable",
  },
  {
    id: 27,
    name: "Thyme Fresh",
    marathi: "ताजे थाइम",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Aromatic small-leaf herb",
  },
  {
    id: 28,
    name: "Tinda",
    marathi: "टिंडा",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Round gourd, mild flavor",
  },
  {
    id: 29,
    name: "Tomato Cherry",
    marathi: "चेरी टोमॅटो",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Small, sweet tomatoes",
  },
  {
    id: 30,
    name: "Zucchini Fresh Green",
    marathi: "हिरवी झुकीनी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green squash, tender",
  },
  {
    id: 31,
    name: "Zucchini Fresh Yellow",
    marathi: "पिवळी झुकीनी",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Yellow squash variant",
  },
  {
    id: 32,
    name: "Brussels Sprouts",
    marathi: "ब्रसेल्स स्प्राउट्स",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Mini cabbage-like vegetables",
  },
  {
    id: 33,
    name: "Mushroom Button Fresh Premium",
    marathi: "प्रीमियम मशरूम",
    category: "Exotic",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "White button mushrooms",
  },
  {
    id: 34,
    name: "Green Peas Frozen - Safal",
    marathi: "गोठवलेले हिरवे वाटाणे",
    category: "Frozen Products",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Premium frozen peas",
  },
  {
    id: 35,
    name: "Green Peas Frozen 1 Kg",
    marathi: "गोठवलेले हिरवे वाटाणे",
    category: "Frozen Products",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Standard frozen peas",
  },
  {
    id: 36,
    name: "Onion Flakes Pink",
    marathi: "गुलाबी कांदा फ्लेक्स",
    category: "Frozen Products",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Dried onion flakes",
  },
  {
    id: 37,
    name: "Apple Granny Smith",
    marathi: "ग्रेनी स्मिथ सफरचंद",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green, tart apples",
  },
  {
    id: 38,
    name: "Apple Imported Red Delicious",
    marathi: "लाल डेलिशियस सफरचंद",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet red imported apples",
  },
  {
    id: 39,
    name: "Apple Imported Royal Gala",
    marathi: "रॉयल गाला सफरचंद",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Crisp, sweet apples",
  },
  {
    id: 40,
    name: "Apple Shimla",
    marathi: "शिमला सफरचंद",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Indian hill apples",
  },
  {
    id: 41,
    name: "Avocado",
    marathi: "अवोकाडो",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Creamy green fruit",
  },
  {
    id: 42,
    name: "Avocado Imported",
    marathi: "आयात अवोकाडो",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Premium imported variety",
  },
  {
    id: 43,
    name: "Banana Karpura",
    marathi: "कर्पूर केळं",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Small, sweet bananas",
  },
  {
    id: 44,
    name: "Banana Ripe (Robusta)",
    marathi: "पिकलेली रोबस्टा केळं",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "PCS/KG",
    image: smartMachineryImg,
    description: "Ripe table bananas",
  },
  {
    id: 45,
    name: "Banana Yelakki (Madras)",
    marathi: "येळक्की केळं",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Small, fragrant bananas",
  },
  {
    id: 46,
    name: "Blueberry Fruits Imported",
    marathi: "आयात ब्लूबेरी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Antioxidant-rich berries",
  },
  {
    id: 47,
    name: "Coconut Fresh 450Gms+",
    marathi: "ताजा नारळ (४५०ग्रॅम+)",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "PCS",
    image: smartMachineryImg,
    description: "Mature coconuts",
  },
  {
    id: 48,
    name: "Coconut Tender",
    marathi: "कोवळा नारळ",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "PCS",
    image: smartMachineryImg,
    description: "Young tender coconuts",
  },
  {
    id: 49,
    name: "Fig Anjeer",
    marathi: "अंजीर",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Dried figs",
  },
  {
    id: 50,
    name: "Frozen Raspberry 1KG",
    marathi: "गोठवलेले रस्पबेरी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Frozen red berries",
  },
  {
    id: 51,
    name: "Grape Black",
    marathi: "काळे द्राक्ष",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet black grapes",
  },
  {
    id: 52,
    name: "Grape Black Seedless",
    marathi: "निर्बीज काळे द्राक्ष",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Seedless black grapes",
  },
  {
    id: 53,
    name: "Grape Green Imported",
    marathi: "आयात हिरवे द्राक्ष",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported green grapes",
  },
  {
    id: 54,
    name: "Grape Green Seedless",
    marathi: "निर्बीज हिरवे द्राक्ष",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Seedless green grapes",
  },
  {
    id: 55,
    name: "Grape Imported",
    marathi: "आयात द्राक्ष",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Premium imported grapes",
  },
  {
    id: 56,
    name: "Guava Fresh",
    marathi: "ताजे पेरू",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh Indian guava",
  },
  {
    id: 57,
    name: "Honeydew Melon",
    marathi: "हनीड्यू मेलन",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet pale green melon",
  },
  {
    id: 58,
    name: "Imported Fruit Dragon",
    marathi: "आयात ड्रॅगन फ्रूट",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Exotic pink dragon fruit",
  },
  {
    id: 59,
    name: "Imported Fruit Guava",
    marathi: "आयात पेरू",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported guava variety",
  },
  {
    id: 60,
    name: "Kiwi Imported",
    marathi: "आयात किवी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fuzzy brown kiwi fruit",
  },
  {
    id: 61,
    name: "Litchi Fruits Imported",
    marathi: "आयात लिची",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported lychee fruit",
  },
  {
    id: 62,
    name: "Mulberry",
    marathi: "शहतूत",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Dark purple berries",
  },
  {
    id: 63,
    name: "Musk Melon",
    marathi: "मस्क मेलन",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Aromatic orange melon",
  },
  {
    id: 64,
    name: "Orange Imported",
    marathi: "आयात संत्रे",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported oranges",
  },
  {
    id: 65,
    name: "Orange Kinnow Malta",
    marathi: "किन्नू माल्टा संत्रे",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet kinnow oranges",
  },
  {
    id: 66,
    name: "Orange Nagpur",
    marathi: "नागपूर संत्रे",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Nagpur mandarin oranges",
  },
  {
    id: 67,
    name: "Papaya Disco",
    marathi: "डिस्को पपई",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet ripe papaya",
  },
  {
    id: 68,
    name: "Pear Imported Packham",
    marathi: "आयात पॅकहम नाशपाती",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported green pears",
  },
  {
    id: 69,
    name: "Pear Indian",
    marathi: "भारतीय नाशपाती",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Indian variety pears",
  },
  {
    id: 70,
    name: "Pineapple Fresh Whole",
    marathi: "ताजा संपूर्ण अननस",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh whole pineapple",
  },
  {
    id: 71,
    name: "Plum Imported",
    marathi: "आयात प्लम",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Imported plums",
  },
  {
    id: 72,
    name: "Pomegranate Red Kabuli",
    marathi: "लाल काबुली डाळिंब",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Juicy red pomegranate",
  },
  {
    id: 73,
    name: "Raspberry",
    marathi: "रस्पबेरी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red tart berries",
  },
  {
    id: 74,
    name: "Sapota",
    marathi: "चीकू",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet brown sapota",
  },
  {
    id: 75,
    name: "Strawberry Fresh Kg",
    marathi: "ताजे स्ट्रॉबेरी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh red strawberries",
  },
  {
    id: 76,
    name: "Sweet Lime (Mosambi)",
    marathi: "मोसंबी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet lime variety",
  },
  {
    id: 77,
    name: "Watermelon Kiran",
    marathi: "किरण कलिंगड",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet watermelon",
  },
  {
    id: 78,
    name: "Rambutan Fruits Imported",
    marathi: "आयात रामबुतान",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Hairy red tropical fruit",
  },
  {
    id: 79,
    name: "Cherry Red Kg",
    marathi: "लाल चेरी",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red cherries",
  },
  {
    id: 80,
    name: "Custard Apple",
    marathi: "सीताफळ",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Creamy custard apple",
  },
  {
    id: 81,
    name: "Litchi Fresh",
    marathi: "ताजी लिची",
    category: "Fruits",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh lychee fruit",
  },
  {
    id: 82,
    name: "Amaranthus Green",
    marathi: "हिरवी माठ",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green leafy amaranth",
  },
  {
    id: 83,
    name: "Amaranthus Red - 1 Kg",
    marathi: "लाल माठ",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red leafy amaranth",
  },
  {
    id: 84,
    name: "American Corn Fresh",
    marathi: "ताजे अमेरिकन कॉर्न",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet corn cobs",
  },
  {
    id: 85,
    name: "Arvi",
    marathi: "अळवी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Taro root vegetable",
  },
  {
    id: 86,
    name: "Banana Leaves",
    marathi: "केळीची पाने",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "PCS",
    image: smartMachineryImg,
    description: "Fresh banana leaves",
  },
  {
    id: 87,
    name: "Banana Raw",
    marathi: "कच्ची केळं",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Raw cooking bananas",
  },
  {
    id: 88,
    name: "Beans Cluster (Gawar)",
    marathi: "गवार",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Cluster beans",
  },
  {
    id: 89,
    name: "Beans Double",
    marathi: "दुहेरी बीन्स",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "French beans variety",
  },
  {
    id: 90,
    name: "Beet Root Fresh",
    marathi: "ताजे बीटरूट",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red beetroot",
  },
  {
    id: 91,
    name: "Bitter Gourd Fresh",
    marathi: "ताजे कारले",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Bitter gourd",
  },
  {
    id: 92,
    name: "Bottle Gourd Fresh",
    marathi: "ताजा दुधी भोपळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Bottle gourd",
  },
  {
    id: 93,
    name: "Brinjal Black Big Bharta",
    marathi: "मोठे भरता वांगे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large brinjal for bharta",
  },
  {
    id: 94,
    name: "Brinjal Green Round",
    marathi: "हिरवे वांगे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Round green eggplant",
  },
  {
    id: 95,
    name: "Brinjal Kateri",
    marathi: "काटेरी वांगे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Thorny brinjal variety",
  },
  {
    id: 96,
    name: "Brinjal Purple Round",
    marathi: "जांभळे वांगे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Purple round eggplant",
  },
  {
    id: 97,
    name: "Broad Beans (Avarekai)",
    marathi: "अवरेकाई",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Broad beans",
  },
  {
    id: 98,
    name: "Cabbage Fresh",
    marathi: "ताजी कोबी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh green cabbage",
  },
  {
    id: 99,
    name: "Capsicum Fresh Green",
    marathi: "हिरवी शिमला मिरची",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green bell pepper",
  },
  {
    id: 100,
    name: "Carrot Delhi (Red)",
    marathi: "दिल्ली गाजर",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red carrots",
  },
  {
    id: 101,
    name: "Carrot Ooty (English/Pink)",
    marathi: "ऊटी गाजर",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Pink/English carrots",
  },
  {
    id: 102,
    name: "Cauliflower Fresh Medium",
    marathi: "मध्यम फुलकोबी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Medium cauliflower",
  },
  {
    id: 103,
    name: "Cauliflower Without Leaves",
    marathi: "पाने विरहित फुलकोबी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Trimmed cauliflower",
  },
  {
    id: 104,
    name: "Chavli Beans / Karamani",
    marathi: "चवळी / करामणी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Field beans",
  },
  {
    id: 105,
    name: "Chilli Fresh Bhavnagari",
    marathi: "भावनगरी मिरची",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Spicy Bhavnagar chilli",
  },
  {
    id: 106,
    name: "Chilli Fresh Green",
    marathi: "हिरवी मिरची",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green chillies",
  },
  {
    id: 107,
    name: "Chilli Fresh Red",
    marathi: "लाल मिरची",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red chillies",
  },
  {
    id: 108,
    name: "Chilli Green - G4",
    marathi: "G4 हिरवी मिरची",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "G4 variety green chilli",
  },
  {
    id: 109,
    name: "Coccinia Tendli Fresh",
    marathi: "ताजी तोंडली",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Ivy gourd",
  },
  {
    id: 110,
    name: "Colocasia Leaves Fresh",
    marathi: "ताजी कोलोकॅसिया पाने",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "PCS",
    image: smartMachineryImg,
    description: "Taro leaves",
  },
  {
    id: 111,
    name: "Coriander Leaves Fresh",
    marathi: "ताजी कोथिंबीर",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "BUNCH",
    image: smartMachineryImg,
    description: "Fresh coriander",
  },
  {
    id: 112,
    name: "Coriander Leaves Fresh Cut",
    marathi: "ताजी कापलेली कोथिंबीर",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Cut coriander",
  },
  {
    id: 113,
    name: "Cucumber Green",
    marathi: "हिरवी काकडी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Green cucumber",
  },
  {
    id: 114,
    name: "Cucumber Madras",
    marathi: "मद्रास काकडी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Madras variety cucumber",
  },
  {
    id: 115,
    name: "Cucumber White",
    marathi: "पांढरी काकडी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "White cucumber",
  },
  {
    id: 116,
    name: "Curry Leaves Fresh",
    marathi: "ताजे कढीपत्ता",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh curry leaves",
  },
  {
    id: 117,
    name: "Dill Leaves Fresh",
    marathi: "ताजे सुवा पाने",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh dill leaves",
  },
  {
    id: 118,
    name: "Drumstick Fresh",
    marathi: "ताजे शेवगे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh drumsticks",
  },
  {
    id: 119,
    name: "French Bean Fresh",
    marathi: "ताज्या फ्रेंच बीन्स",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "French beans",
  },
  {
    id: 120,
    name: "Garlic Fresh",
    marathi: "ताजे लसूण",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Whole garlic",
  },
  {
    id: 121,
    name: "Garlic Fresh Peeled",
    marathi: "सोललेले लसूण",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Peeled garlic cloves",
  },
  {
    id: 122,
    name: "Ginger Fresh",
    marathi: "ताजे आले",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh ginger root",
  },
  {
    id: 123,
    name: "Jack Fruits",
    marathi: "फणस",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Jackfruit",
  },
  {
    id: 124,
    name: "Kardi",
    marathi: "कारडी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Thistle vegetable",
  },
  {
    id: 125,
    name: "Lemon Grass",
    marathi: "लिंबू ग्रास",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Lemongrass stalks",
  },
  {
    id: 126,
    name: "Lemon Large 25-30/Kg",
    marathi: "मोठी लिंबू",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large lemons",
  },
  {
    id: 127,
    name: "Lemon Leaves Fresh",
    marathi: "ताजी लिंबू पाने",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh lemon leaves",
  },
  {
    id: 128,
    name: "Local Fruit Amla (Indian Gooseberry)",
    marathi: "आवळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Indian gooseberry",
  },
  {
    id: 129,
    name: "Local Vegetable Corn On Cob Whole",
    marathi: "कणीस (दाण्यासह)",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Whole corn on cob",
  },
  {
    id: 130,
    name: "Lotus Stem - Kg",
    marathi: "कमळाचा देठ",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Lotus root/stem",
  },
  {
    id: 131,
    name: "Mango Raw",
    marathi: "कच्चा आंबा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Raw mangoes",
  },
  {
    id: 132,
    name: "Methi Leaves Fresh",
    marathi: "ताजी मेथी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh fenugreek leaves",
  },
  {
    id: 133,
    name: "Methi Leaves Fresh Cut",
    marathi: "ताजी कापलेली मेथी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Cut fenugreek leaves",
  },
  {
    id: 134,
    name: "Mint Leaves Fresh",
    marathi: "ताजे पुदिना",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh mint leaves",
  },
  {
    id: 135,
    name: "Mushroom Button Fresh",
    marathi: "ताजे मशरूम",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh button mushrooms",
  },
  {
    id: 136,
    name: "Okra-Ladyfinger Fresh",
    marathi: "ताजी भेंडी",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh ladyfinger",
  },
  {
    id: 137,
    name: "Onion Red Fresh Large 8-12/Kg",
    marathi: "मोठे लाल कांदा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large red onions",
  },
  {
    id: 138,
    name: "Onion Red Fresh Medium 12-18/Kg",
    marathi: "मध्यम लाल कांदा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Medium red onions",
  },
  {
    id: 139,
    name: "Onion Sambhar",
    marathi: "सांभार कांदा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Small pearl onions",
  },
  {
    id: 140,
    name: "Onion White Fresh Large 8-12/Kg",
    marathi: "मोठे पांढरे कांदा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large white onions",
  },
  {
    id: 141,
    name: "Papaya Raw",
    marathi: "कच्ची पपई",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Raw papaya",
  },
  {
    id: 142,
    name: "Parwal Fresh",
    marathi: "ताजे पडवळ",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Pointed gourd",
  },
  {
    id: 143,
    name: "Potato Dum",
    marathi: "डम बटाटा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Small potatoes",
  },
  {
    id: 144,
    name: "Potato Fresh Large 6-10/Kg",
    marathi: "मोठे बटाटा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large potatoes",
  },
  {
    id: 145,
    name: "Potato Fresh Medium 10-15/Kg",
    marathi: "मध्यम बटाटा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Medium potatoes",
  },
  {
    id: 146,
    name: "Pumpkin Ash",
    marathi: "राख भोपळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Ash pumpkin variety",
  },
  {
    id: 147,
    name: "Pumpkin Red Fresh",
    marathi: "ताजा लाल भोपळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red pumpkin",
  },
  {
    id: 148,
    name: "Reddish Red Without Leaves",
    marathi: "पाने विरहित मुळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Red radish (trimmed)",
  },
  {
    id: 149,
    name: "Reddish White Without Leaves",
    marathi: "पाने विरहित पांढरे मुळा",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "White radish (trimmed)",
  },
  {
    id: 150,
    name: "Ridge Gourd Fresh",
    marathi: "ताजा दोडका",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Ridge gourd",
  },
  {
    id: 151,
    name: "Sarson Ka Sag Fresh",
    marathi: "ताजे सरसों साग",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Mustard greens",
  },
  {
    id: 152,
    name: "Snake Gourd Fresh",
    marathi: "ताजा पडवळ",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Snake gourd",
  },
  {
    id: 153,
    name: "Spinach Palak Fresh",
    marathi: "ताजा पालक",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh spinach",
  },
  {
    id: 154,
    name: "Sponge Gourd",
    marathi: "स्पॉंज दोडका",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sponge gourd",
  },
  {
    id: 155,
    name: "Spring Onion",
    marathi: "कांदापात",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "BUNCH",
    image: smartMachineryImg,
    description: "Spring onions",
  },
  {
    id: 156,
    name: "Sprout Beans",
    marathi: "अंकुरित बीन्स",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sprouted beans",
  },
  {
    id: 157,
    name: "Sweet Potato",
    marathi: "रताळे",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Sweet potato",
  },
  {
    id: 158,
    name: "Tomato Hybrid Fresh Large 8-12/Kg",
    marathi: "मोठे टोमॅटो",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Large hybrid tomatoes",
  },
  {
    id: 159,
    name: "Tomato Hybrid Fresh Medium 12-18/Kg",
    marathi: "मध्यम टोमॅटो",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Medium hybrid tomatoes",
  },
  {
    id: 160,
    name: "Tomato Raw",
    marathi: "कच्चे टोमॅटो",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Raw tomatoes",
  },
  {
    id: 161,
    name: "Yam Suran Fresh",
    marathi: "ताजे सुरण",
    category: "Vegetables",
    grade: "Commercial Grade",
    packaging: "KG",
    image: smartMachineryImg,
    description: "Fresh yam",
  },
  {
    id: 162,
    name: "Green Peas Frozen - Safal",
    marathi: "गोठवलेला मटार",
    category: "Frozen Products",
    grade: "Commercial Grade A",
    packaging: "KG / Bag",
    image: smartMachineryImg,
    description: "Grade-A IQF deep frozen green peas in 10kg & 30kg commercial sacks.",
  },
  {
    id: 163,
    name: "Green Peas Frozen (1 kg)",
    marathi: "गोठवलेला मटार (१ किलो)",
    category: "Frozen Products",
    grade: "Commercial Grade A",
    packaging: "Pkt",
    image: smartMachineryImg,
    description: "Quick frozen sweet green peas in 1kg retail and kitchen packs.",
  },
  {
    id: 164,
    name: "Sweet Corn Kernels Frozen",
    marathi: "गोठवलेला मका",
    category: "Frozen Products",
    grade: "Commercial Grade A",
    packaging: "KG / Bag",
    image: smartMachineryImg,
    description: "IQF sweet corn kernels for hotels, cloud kitchens, and catering.",
  },
  {
    id: 165,
    name: "French Fries Frozen Commercial",
    marathi: "गोठवलेले फ्रेंच फ्राईज",
    category: "Frozen Products",
    grade: "Commercial Grade A",
    packaging: "KG / Bag",
    image: smartMachineryImg,
    description: "Crispy 9mm straight-cut frozen french fries for restaurants.",
  },
  {
    id: 166,
    name: "Onion Flakes Pink",
    marathi: "गुलाबी कांदा फ्लेक्स",
    category: "Frozen Products",
    grade: "Commercial Grade A",
    packaging: "KG / Sack",
    image: smartMachineryImg,
    description: "Dehydrated pink onion flakes for high volume cloud kitchen cooking.",
  },
];

const produceUnsplashMap: Record<string, string> = {
  // Exotic Vegetables & Herbs
  "asparagus fresh": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800",
  "baby corn fresh": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800",
  "basil fresh": "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=800",
  "bathua leaves": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
  "broccoli fresh": "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=800",
  "cabbage chinese": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=800",
  "cabbage red": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=800",
  "capsicum fresh red": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800",
  "capsicum fresh yellow": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800",
  "celery fresh": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable baby spinach fresh 1 kg": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable english cucumber fresh 1 kg": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable kale fresh 1 kg": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable rocket leaves": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable rosemary fresh - kg": "https://images.unsplash.com/photo-1608683273577-742617a228fa?auto=format&fit=crop&q=80&w=800",
  "galangal (thai ginger)": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=800",
  "thai chilli fresh (spicy)": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&q=80&w=800",
  "knol khol (nol kol)": "https://images.unsplash.com/photo-1598170845058-128a2b835153?auto=format&fit=crop&q=80&w=800",
  "leek fresh": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800",
  "lettuce iceberg": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800",
  "lettuce lollo rossa": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800",
  "lettuce romaine": "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800",
  "oregano fresh": "https://images.unsplash.com/photo-1608683273577-742617a228fa?auto=format&fit=crop&q=80&w=800",
  "parsley fresh (flat & curly)": "https://images.unsplash.com/photo-1608683273577-742617a228fa?auto=format&fit=crop&q=80&w=800",
  "pok choy kg (bok choy)": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
  "romanesco broccoli": "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=800",
  "tapioca fresh": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=800",
  "thyme fresh": "https://images.unsplash.com/photo-1608683273577-742617a228fa?auto=format&fit=crop&q=80&w=800",
  "tinda fresh": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800",
  "tomato cherry": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800",
  "zucchini fresh green": "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800",
  "zucchini fresh yellow": "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800",
  "exotic vegetable brussels sprouts": "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=800",
  "mushroom button fresh premium": "https://images.unsplash.com/photo-1504470695779-75300268aa0e?auto=format&fit=crop&q=80&w=800",

  // Staples & Regular Vegetables
  "beet root fresh": "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?auto=format&fit=crop&q=80&w=800",
  "bitter gourd fresh": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800",
  "bottle gourd fresh": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800",
  "brinjal black big bharta": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "brinjal green round": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "brinjal kateri": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "brinjal purple round": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "cabbage fresh": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=800",
  "capsicum fresh green": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800",
  "carrot delhi (red)": "https://images.unsplash.com/photo-1598170845058-128a2b835153?auto=format&fit=crop&q=80&w=800",
  "carrot ooty (english/pink)": "https://images.unsplash.com/photo-1598170845058-128a2b835153?auto=format&fit=crop&q=80&w=800",
  "cauliflower fresh medium": "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=800",
  "cauliflower without leaves": "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=800",
  "chilli fresh green": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&q=80&w=800",
  "chilli fresh red": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&q=80&w=800",
  "coriander leaves fresh": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
  "cucumber green": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=800",
  "french bean fresh": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&q=80&w=800",
  "garlic fresh": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=800",
  "ginger fresh (आले)": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=800",

  // Fresh Fruits
  "pineapple fresh whole": "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&q=80&w=800",
  "pomegranate red kabuli": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
  "strawberry fresh kg": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=800",
  "watermelon kiran": "https://images.unsplash.com/photo-1587049352847-81a56d773cae?auto=format&fit=crop&q=80&w=800",
  "cherry red kg": "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800",

  // Pulses & Frozen
  "toor dal, moong dal & chana dal": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
  "whole pulses (rajma, chole & matki)": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
  "green peas frozen - safal": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
  "green peas frozen (1 kg)": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
  "onion flakes pink": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=800"
};

const getProduceImage = (product: { name: string; category: string; image: string }) => {
  const key = product.name.toLowerCase().trim();
  if (produceUnsplashMap[key]) {
    return produceUnsplashMap[key];
  }
  
  const n = key;
  if (n.includes("asparagus")) return "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800"; // Fresh Asparagus
  if (n.includes("corn")) return "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800";
  if (n.includes("broccoli")) return "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=800"; // Organic Broccoli
  if (n.includes("basil") || n.includes("rosemary") || n.includes("thyme") || n.includes("parsley") || n.includes("herb") || n.includes("oregano")) return "https://images.unsplash.com/photo-1608683273577-742617a228fa?auto=format&fit=crop&q=80&w=800";
  if (n.includes("cabbage")) return "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=800";
  if (n.includes("capsicum") || n.includes("pepper")) return "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800";
  if (n.includes("lettuce") || n.includes("spinach") || n.includes("kale") || n.includes("arugula") || n.includes("leaf") || n.includes("leaves") || n.includes("choy")) return "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=800";
  if (n.includes("mushroom")) return "https://images.unsplash.com/photo-1504470695779-75300268aa0e?auto=format&fit=crop&q=80&w=800";
  if (n.includes("zucchini")) return "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800";
  if (n.includes("tomato")) return "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800";
  if (n.includes("carrot")) return "https://images.unsplash.com/photo-1598170845058-128a2b835153?auto=format&fit=crop&q=80&w=800";
  if (n.includes("cauliflower")) return "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&q=80&w=800";
  if (n.includes("chilli") || n.includes("chili")) return "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&q=80&w=800";
  if (n.includes("cucumber")) return "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=800";
  if (n.includes("brinjal") || n.includes("eggplant")) return "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800";
  if (n.includes("garlic") || n.includes("ginger") || n.includes("onion")) return "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=800";
  if (n.includes("beet")) return "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?auto=format&fit=crop&q=80&w=800";
  if (n.includes("gourd") || n.includes("tendli") || n.includes("tinda") || n.includes("arvi") || n.includes("kohlrabi") || n.includes("knol")) return "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800";
  if (n.includes("bean") || n.includes("beans") || n.includes("gawar")) return "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&q=80&w=800";

  if (product.category === "Fruits") return "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=800"; // Fresh Fruits Market
  if (product.category === "Pulses & Grains") return "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800";
  if (product.category === "Frozen Products") return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800";
  if (product.category === "Vegetables") return "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=800"; // Indian Produce / भाजीपाला

  return "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800"; // Exotic Vegetables
};

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (categoryParam) {
      const paramDecoded = decodeURIComponent(categoryParam);
      if (paramDecoded === "Exotic" || paramDecoded === "Exotic Vegetables") setSelectedCategory("Exotic Vegetables");
      else if (paramDecoded === "Vegetables" || paramDecoded === "Regular Vegetables") setSelectedCategory("Regular Vegetables");
      else if (paramDecoded === "Fruits" || paramDecoded === "Fresh Fruits") setSelectedCategory("Fresh Fruits");
      else if (paramDecoded === "Frozen Products" || paramDecoded === "Frozen") setSelectedCategory("Frozen Products");
      else if (paramDecoded === "Leafy Greens") setSelectedCategory("Leafy Greens");
      else if (paramDecoded === "Herbs & Spices") setSelectedCategory("Herbs & Spices");
      else if (productCategories.includes(paramDecoded)) {
        setSelectedCategory(paramDecoded);
      }
    }
  }, [categoryParam]);

  const isLeafy = (product: { name: string; marathi: string }) => {
    const n = (product.name + " " + product.marathi).toLowerCase();
    return (
      n.includes("leaf") ||
      n.includes("leaves") ||
      n.includes("spinach") ||
      n.includes("पालक") ||
      n.includes("methi") ||
      n.includes("मेथी") ||
      n.includes("amaranthus") ||
      n.includes("माठ") ||
      n.includes("लेट्यूस") ||
      n.includes("lettuce") ||
      n.includes("kale") ||
      n.includes("bathua") ||
      n.includes("sarson") ||
      n.includes("साग") ||
      n.includes("शेपू") ||
      n.includes("shepu") ||
      n.includes("पात") ||
      n.includes("rocket")
    );
  };

  const isHerbOrSpice = (product: { name: string; marathi: string }) => {
    const n = (product.name + " " + product.marathi).toLowerCase();
    return (
      n.includes("basil") ||
      n.includes("rosemary") ||
      n.includes("thyme") ||
      n.includes("oregano") ||
      n.includes("parsley") ||
      n.includes("celery") ||
      n.includes("ginger") ||
      n.includes("garlic") ||
      n.includes("आले") ||
      n.includes("लसूण") ||
      n.includes("galangal") ||
      n.includes("chilli") ||
      n.includes("chili") ||
      n.includes("मिरची") ||
      n.includes("coriander") ||
      n.includes("कोथिंबीर") ||
      n.includes("pudina") ||
      n.includes("पुदिना") ||
      n.includes("mint") ||
      n.includes("lemon grass") ||
      n.includes("curry leaves") ||
      n.includes("कढीपत्ता")
    );
  };

  const filteredProducts = productsList.filter((product) => {
    const query = searchQuery.trim().toLowerCase();

    let matchesCategory = true;
    if (selectedCategory === "Regular Vegetables") {
      matchesCategory = product.category === "Vegetables";
    } else if (selectedCategory === "Exotic Vegetables") {
      matchesCategory = product.category === "Exotic";
    } else if (selectedCategory === "Fresh Fruits") {
      matchesCategory = product.category === "Fruits";
    } else if (selectedCategory === "Frozen Products") {
      matchesCategory = product.category === "Frozen Products";
    } else if (selectedCategory === "Leafy Greens") {
      matchesCategory = isLeafy(product);
    } else if (selectedCategory === "Herbs & Spices") {
      matchesCategory = isHerbOrSpice(product);
    }

    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.marathi.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.grade.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Compact Dynamic Hero Banner with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-8 sm:pb-10 overflow-hidden">
        {/* Background Image with Dark Emerald Blend */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={heroExactEcofarmBg}
            alt="Yashodeep Agro fresh B2B produce supply"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Compact Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
            Wholesale Vegetables, Fruits &amp; <span className="text-[#d4f268]">Exotic Produce</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-normal leading-relaxed">
            Directly sourced from our Junnar farm belt &amp; APMC Market Yard Gultekadi Pune. Graded, packed, and delivered daily before 8:00 AM.
          </p>

          {/* Compact Dynamic Search Bar Container */}
          <div className="mt-4 sm:mt-5 max-w-lg mx-auto px-1 sm:px-0">
            <div className="relative flex items-center bg-white rounded-full p-1 shadow-lg border-2 border-transparent focus-within:border-[#d4f268] transition-all">
              <Search className="w-4 h-4 text-[#0e382c] ml-2.5 sm:ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search 165+ items (Avocado, कांदा)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-2 pr-1 py-1.5 sm:py-2 bg-transparent text-gray-900 placeholder:text-gray-400 focus:outline-none text-xs sm:text-sm font-semibold truncate"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 mr-1 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                className="bg-[#0e382c] text-[#d4f268] hover:bg-[#154d3d] px-3.5 sm:px-4 py-1.5 rounded-full font-extrabold text-xs shrink-0 transition-all cursor-pointer shadow-xs mr-0.5"
              >
                Search
              </button>
            </div>

            {/* Popular Searches Quick Action Pills */}
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 text-xs">
              <span className="text-gray-400 font-semibold text-[10px] sm:text-[11px] mr-0.5">Popular:</span>
              {["Avocado", "Zucchini", "Broccoli", "कांदा", "Sweet Corn", "Baby Spinach"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSearchQuery(tag)}
                  className="px-2 sm:px-2.5 py-0.5 bg-white/10 hover:bg-[#d4f268] hover:text-[#0e382c] border border-white/15 text-gray-200 rounded-full text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Main Catalog Content */}
      <section className="py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Categories Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 sm:pb-3 scrollbar-none mb-4 sm:mb-5 pr-2">
            <div className="flex items-center gap-1 text-[#0e382c] shrink-0 mr-1 bg-emerald-100/60 px-2.5 py-1 rounded-full border border-emerald-200/60">
              <Filter className="w-3.5 h-3.5 text-[#0e382c]" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider hidden sm:inline">Filter</span>
            </div>
            {productCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[#0e382c] text-[#d4f268] shadow-xs"
                      : "bg-white border border-gray-200/90 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Active Search Results Mode Header */}
          {searchQuery ? (
            <div className="mb-6 p-4 bg-[#0e382c] text-white rounded-none flex flex-wrap items-center justify-between gap-3 shadow-md border-l-4 border-l-[#d4f268]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#d4f268] text-[#0e382c] rounded-full shrink-0">
                  <Search className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold text-[#d4f268] uppercase tracking-wider">
                    Search Results Mode
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Showing {filteredProducts.length} items matching "<span className="text-[#d4f268]">{searchQuery}</span>"
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-300 font-normal hidden sm:inline">
                  {selectedCategory !== "All Products" ? `Filtered in ${selectedCategory}` : "All Categories"}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#d4f268] hover:text-[#0e382c] text-xs font-extrabold transition-all flex items-center gap-1.5 border border-white/20 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Search</span>
                </button>
              </div>
            </div>
          ) : null}

          {/* Results Count Bar */}
          <div className="mb-6 flex items-center justify-between text-xs text-gray-600 font-semibold px-1">
            <span>
              {searchQuery ? `Found ${filteredProducts.length} results` : `Showing ${filteredProducts.length} commercial items`}
            </span>
          </div>

          {/* Empty Search Results State */}
          {filteredProducts.length === 0 && (
            <div className="bg-white border border-gray-200 p-8 sm:p-12 text-center rounded-none my-6 space-y-4 shadow-sm">
              <div className="w-14 h-14 bg-emerald-50 text-[#0e382c] rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
                No items found for "{searchQuery}"
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed font-normal">
                We supply 165+ farm produce items including custom exotic varieties directly from Junnar &amp; Gultekadi APMC.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All Products");
                  }}
                  className="px-5 py-2.5 bg-[#0e382c] text-[#d4f268] hover:bg-[#154d3d] text-xs font-extrabold rounded-full transition-all cursor-pointer shadow-xs"
                >
                  Reset All Filters &amp; View 165+ Items
                </button>
                <a
                  href={`https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro%2C%20I%20am%20looking%20for%20a%20wholesale%20quote%20for%20'${encodeURIComponent(searchQuery)}'.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#25D366] text-white hover:bg-[#20ba59] text-xs font-extrabold rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Request "{searchQuery}" on WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Products Grid (2 Cards per row on Mobile, 5 Cards on Desktop) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-none border border-gray-200/80 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-24 sm:h-28 overflow-hidden bg-gray-100 rounded-none">
                    <img
                      src={getProduceImage(product)}
                      alt={`Fresh wholesale ${product.name} (${product.marathi || ''}) for commercial kitchens in Pune`}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.fallback) {
                          target.dataset.fallback = "true";
                          target.src = smartMachineryImg;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-none"
                    />
                  </div>

                  <div className="p-2.5 sm:p-4">
                    <div className="flex items-start justify-between gap-1 mb-1 sm:mb-1.5">
                      <div>
                        <h3 className="font-bold text-xs sm:text-sm md:text-base text-[#111827] leading-snug line-clamp-1">
                          {product.name}
                        </h3>
                      </div>
                      <span className="text-[9px] font-semibold text-[#0e382c] bg-emerald-50 border border-emerald-100 px-1.5 sm:px-2.5 py-0.5 rounded-full shrink-0">
                        {product.packaging}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed font-normal mt-1 sm:mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-4 pt-2 border-t border-gray-100 mt-2 sm:mt-3 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-emerald-700 font-semibold shrink-0">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                    <span>In Stock</span>
                  </div>

                  <a
                    href={`https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro%2C%20I%20want%20a%20wholesale%20quote%20for%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-[#0e382c] text-[#d4f268] hover:bg-[#154d3d] px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all shadow-2xs shrink-0"
                  >
                    <ShoppingCart className="w-3 h-3" />
                    <span>Get Rate</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 bg-white rounded-none border border-gray-200">
              <p className="text-base font-bold text-gray-700">
                No produce matching "{searchQuery}" in this category.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Contact us at +91 7559232799 for custom farm sourcing of any specific vegetable or fruit.
              </p>
            </div>
          )}

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default ProductsPage;
