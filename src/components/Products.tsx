import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carrot, Leaf, Bean, Sprout, Star, Apple } from "lucide-react";

import babyPotatoImg from "../assets/baby-potato.png";
import beetRootImg from "../assets/beet-root.png";
import brinjalImg from "../assets/brinjal.png";
import cabbageImg from "../assets/cabbage.png";
import capsicumImg from "../assets/capsicum.png";
import carrotImg from "../assets/carrot.png";
import cauliflowerImg from "../assets/cauliflower.png";

const Products = () => {
  const getPlaceholderImage = (name: string) =>
    `https://placehold.co/600x400/e2e8f0/1e293b?text=${encodeURIComponent(name)}`;

  const vegetables = [
    { name: "Baby Potato", marathi: "छोटा बटाटा", unit: "KG", image: babyPotatoImg },
    { name: "Beet Root", marathi: "बीट", unit: "KG", image: beetRootImg },
    { name: "Brinjal (Bharta)", marathi: "भरता वांगी", unit: "KG", image: brinjalImg },
    { name: "Brinjal Small", marathi: "वांगी", unit: "KG", image: brinjalImg },
    { name: "Cabbage", marathi: "कोबी", unit: "KG", image: cabbageImg },
    { name: "Capsicum", marathi: "ढोबळी मिरची", unit: "KG", image: capsicumImg },
    { name: "Carrot", marathi: "गाजर", unit: "KG", image: carrotImg },
    { name: "Cauliflower", marathi: "कॉलीफ्लॉवर", unit: "KG", image: cauliflowerImg },
    { name: "Cucumber Green", marathi: "हरवी काकडी", unit: "KG", image: getPlaceholderImage("Cucumber Green") },
    { name: "Cucumber White", marathi: "सफेद काकडी", unit: "KG", image: getPlaceholderImage("Cucumber White") },
    { name: "Garlic (Machine Peeled)", marathi: "लसूण", unit: "KG", image: getPlaceholderImage("Garlic") },
    { name: "Garlic (Hand Peeled)", marathi: "लसूण", unit: "KG", image: getPlaceholderImage("Garlic Hand") },
    { name: "Ginger", marathi: "आले", unit: "KG", image: getPlaceholderImage("Ginger") },
    { name: "Green Chilli", marathi: "हरवी मिरची", unit: "KG", image: getPlaceholderImage("Green Chilli") },
    { name: "Bitter Gourd", marathi: "कारले", unit: "KG", image: getPlaceholderImage("Bitter Gourd") },
    { name: "Lady Finger", marathi: "भेंडी", unit: "KG", image: getPlaceholderImage("Lady Finger") },
    { name: "Lemon Green", marathi: "हरवे लिंबू", unit: "KG", image: getPlaceholderImage("Lemon Green") },
    { name: "Lemon Yellow", marathi: "पिवळे लिंबू", unit: "KG", image: getPlaceholderImage("Lemon Yellow") },
    { name: "Onion", marathi: "कांदा", unit: "KG", image: getPlaceholderImage("Onion") },
    { name: "Potato", marathi: "बटाटा", unit: "KG", image: getPlaceholderImage("Potato") },
    { name: "Red Pumpkin", marathi: "डागर भोपळा", unit: "KG", image: getPlaceholderImage("Red Pumpkin") },
    { name: "Tomato", marathi: "टोमॅटो", unit: "KG", image: getPlaceholderImage("Tomato") },
    { name: "Bottle Gourd", marathi: "दुधी भोपळा", unit: "KG", image: getPlaceholderImage("Bottle Gourd") },
    { name: "Snake Gourd", marathi: "पडवळ", unit: "KG", image: getPlaceholderImage("Snake Gourd") },
    { name: "Sweet Corn (Whole)", marathi: "कणीस", unit: "KG", image: getPlaceholderImage("Sweet Corn") },
    { name: "Sweet Corn Kernels", marathi: "दाणे", unit: "KG", image: getPlaceholderImage("Corn Kernels") },
    { name: "Sweet Potato", marathi: "रताळे", unit: "KG", image: getPlaceholderImage("Sweet Potato") },
    { name: "Tondli", marathi: "तोंडली", unit: "KG", image: getPlaceholderImage("Tondli") },
    { name: "Coconut Fresh", marathi: "नारळ", unit: "KG", image: getPlaceholderImage("Coconut") },
    { name: "Fresh Red Chilli", marathi: "लाल मिरची", unit: "KG", image: getPlaceholderImage("Red Chilli") },
  ];

  const beans = [
    { name: "French Beans", marathi: "चवळी", unit: "KG", image: getPlaceholderImage("French Beans") },
    { name: "Indian Beans", marathi: "घेवडा", unit: "KG", image: getPlaceholderImage("Indian Beans") },
    { name: "Green Beans", marathi: "फरसबी", unit: "KG", image: getPlaceholderImage("Green Beans") },
    { name: "Papadi Val", marathi: "पापडी वाल", unit: "KG", image: getPlaceholderImage("Papadi Val") },
    { name: "Green Peas", marathi: "हरबे वाटाणा", unit: "KG", image: getPlaceholderImage("Green Peas") },
    { name: "Pavata Beans", marathi: "पावटा", unit: "KG", image: getPlaceholderImage("Pavata Beans") },
    { name: "White Beans", marathi: "पांढरा राजमा", unit: "KG", image: getPlaceholderImage("White Beans") },
    { name: "Black Beans", marathi: "काळा राजमा", unit: "KG", image: getPlaceholderImage("Black Beans") },
  ];

  const leafy = [
    { name: "Coriander Leaves", marathi: "कोथिंबीर", unit: "Gaddi", image: getPlaceholderImage("Coriander") },
    { name: "Mint Leaves", marathi: "पुदीना", unit: "KG", image: getPlaceholderImage("Mint") },
    { name: "White Radish", marathi: "मुळा", unit: "KG", image: getPlaceholderImage("Radish") },
    { name: "Spinach", marathi: "पालक", unit: "KG", image: getPlaceholderImage("Spinach") },
    { name: "Spring Onion", marathi: "कांदा पात", unit: "KG", image: getPlaceholderImage("Spring Onion") },
    { name: "Methi", marathi: "मेथी", unit: "Gaddi", image: getPlaceholderImage("Methi") },
    { name: "Dill Leaves", marathi: "शेपू", unit: "KG", image: getPlaceholderImage("Dill") },
    { name: "Amaranthus", marathi: "लाल भाजी", unit: "KG", image: getPlaceholderImage("Amaranthus") },
    { name: "Curry Leaves", marathi: "कढीपत्ता", unit: "KG", image: getPlaceholderImage("Curry Leaves") },
    { name: "Lemongrass", marathi: "गवती चहा", unit: "KG", image: getPlaceholderImage("Lemongrass") },
  ];

  const sprouts = [
    { name: "Moong Sprouts", marathi: "मोड मूग", unit: "KG", image: getPlaceholderImage("Moong Sprouts") },
    { name: "Mataki Sprouts", marathi: "मोड मटकी", unit: "KG", image: getPlaceholderImage("Mataki Sprouts") },
    { name: "Chana Sprouts", marathi: "मोड चणा", unit: "KG", image: getPlaceholderImage("Chana Sprouts") },
    { name: "Sweet Corn", marathi: "दाणे", unit: "KG", image: getPlaceholderImage("Sweet Corn") },
  ];

  const exotic = [
    { name: "Red Capsicum", marathi: "लाल ढोबळी", unit: "KG", image: getPlaceholderImage("Red Capsicum") },
    { name: "Zucchini Green", marathi: "हिरवी झुकीनी", unit: "KG", image: getPlaceholderImage("Zucchini Green") },
    { name: "Zucchini Yellow", marathi: "पिवळी झुकीनी", unit: "KG", image: getPlaceholderImage("Zucchini Yellow") },
    { name: "Broccoli", marathi: "ब्रोकली", unit: "KG", image: getPlaceholderImage("Broccoli") },
    { name: "Cherry Tomato", marathi: "चेरी टोमॅटो", unit: "KG", image: getPlaceholderImage("Cherry Tomato") },
    { name: "Chinese Cabbage", marathi: "चायनीज कोबी", unit: "KG", image: getPlaceholderImage("Chinese Cabbage") },
    { name: "Mushroom", marathi: "मशरूम", unit: "KG", image: getPlaceholderImage("Mushroom") },
    { name: "Baby Corn", marathi: "बेबी कॉर्न", unit: "KG", image: getPlaceholderImage("Baby Corn") },
    { name: "Iceberg Lettuce", marathi: "लेट्यूस", unit: "KG", image: getPlaceholderImage("Iceberg Lettuce") },
    { name: "Romaine Lettuce", marathi: "लेट्यूस", unit: "KG", image: getPlaceholderImage("Romaine Lettuce") },
    { name: "Celery", marathi: "ओवा पान", unit: "KG", image: getPlaceholderImage("Celery") },
    { name: "Red Cabbage", marathi: "लाल कोबी", unit: "KG", image: getPlaceholderImage("Red Cabbage") },
    { name: "Avocado", marathi: "अवोकाडो", unit: "KG", image: getPlaceholderImage("Avocado") },
  ];

  const fruits = [
    { name: "Lemon", marathi: "लिंबू", unit: "KG", image: getPlaceholderImage("Lemon") },
    { name: "Guava", marathi: "पेरू", unit: "KG", image: getPlaceholderImage("Guava") },
    { name: "Watermelon", marathi: "टरबूज", unit: "KG", image: getPlaceholderImage("Watermelon") },
    { name: "Jackfruit", marathi: "फणस", unit: "KG", image: getPlaceholderImage("Jackfruit") },
    { name: "Pear", marathi: "पीअर", unit: "KG", image: getPlaceholderImage("Pear") },
    { name: "Peach", marathi: "पिच", unit: "KG", image: getPlaceholderImage("Peach") },
    { name: "Plum", marathi: "प्लम", unit: "KG", image: getPlaceholderImage("Plum") },
    { name: "Custard Apple", marathi: "सीताफळ", unit: "KG", image: getPlaceholderImage("Custard Apple") },
    { name: "Bullock Heart", marathi: "रामफळ", unit: "KG", image: getPlaceholderImage("Bullock Heart") },
    { name: "Apple", marathi: "सफरचंद", unit: "KG", image: getPlaceholderImage("Apple") },
    { name: "Orange", marathi: "संत्री", unit: "KG", image: getPlaceholderImage("Orange") },
    { name: "Sweet Lime", marathi: "मोसंबी", unit: "KG", image: getPlaceholderImage("Sweet Lime") },
    { name: "Pineapple", marathi: "अननस", unit: "KG", image: getPlaceholderImage("Pineapple") },
    { name: "Fig", marathi: "अंजीर", unit: "KG", image: getPlaceholderImage("Fig") },
    { name: "Strawberry", marathi: "स्ट्रॉबेरी", unit: "KG", image: getPlaceholderImage("Strawberry") },
    { name: "Ber", marathi: "बोर", unit: "KG", image: getPlaceholderImage("Ber") },
    { name: "Cherry", marathi: "चेरी", unit: "KG", image: getPlaceholderImage("Cherry") },
    { name: "Sapota", marathi: "चिक्कू", unit: "KG", image: getPlaceholderImage("Sapota") },
    { name: "Pomegranate", marathi: "डाळींब", unit: "KG", image: getPlaceholderImage("Pomegranate") },
    { name: "Arakta", marathi: "आरक्ता", unit: "KG", image: getPlaceholderImage("Arakta") },
    { name: "Jamun", marathi: "जांभूळ", unit: "KG", image: getPlaceholderImage("Jamun") },
    { name: "Litchi", marathi: "लीची", unit: "KG", image: getPlaceholderImage("Litchi") },
    { name: "Cardamom Fruit", marathi: "वेलची", unit: "KG", image: getPlaceholderImage("Cardamom") },
    { name: "Amla", marathi: "आवळा", unit: "KG", image: getPlaceholderImage("Amla") },
    { name: "Banana", marathi: "केळी", unit: "KG", image: getPlaceholderImage("Banana") },
    { name: "Kokum", marathi: "कोकम", unit: "KG", image: getPlaceholderImage("Kokum") },
    { name: "Papaya", marathi: "पपई", unit: "KG", image: getPlaceholderImage("Papaya") },
    { name: "Mango ", marathi: "आंबा", unit: "KG", image: getPlaceholderImage("Mango") },
  ];

  const ProductGrid = ({ products }: { products: typeof vegetables }) => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product, index) => (
        <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 group rounded-none">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <CardContent className="p-2.5 sm:p-4">
            <div className="flex justify-between items-start mb-1 sm:mb-2 gap-1">
              <h3 className="font-semibold text-xs sm:text-base text-foreground line-clamp-1">{product.name}</h3>
              <span className="inline-block px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-full bg-primary/10 text-primary whitespace-nowrap">
                {product.unit}
              </span>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm">{product.marathi}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            Our Fresh <span className="badge-highlight">Products</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            We supply a wide range of fresh vegetables, fruits, grains, pulses, leafy items, sprouts, and exotic produce directly from local farms.
          </p>
        </div>

        <Tabs defaultValue="vegetables" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8 h-auto gap-2">
            <TabsTrigger value="vegetables" className="flex items-center gap-2">
              <Carrot className="w-4 h-4" />
              Fresh Vegetables
            </TabsTrigger>
            <TabsTrigger value="beans" className="flex items-center gap-2">
              <Bean className="w-4 h-4" />
              Beans
            </TabsTrigger>
            <TabsTrigger value="leafy" className="flex items-center gap-2">
              <Leaf className="w-4 h-4" />
              Leafy Vegetables
            </TabsTrigger>
            <TabsTrigger value="sprouts" className="flex items-center gap-2">
              <Sprout className="w-4 h-4" />
              Sprouts
            </TabsTrigger>
            <TabsTrigger value="exotic" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Exotic Vegetables
            </TabsTrigger>
            <TabsTrigger value="fruits" className="flex items-center gap-2">
              <Apple className="w-4 h-4" />
              Fruits
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="vegetables" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={vegetables} />
            </TabsContent>

            <TabsContent value="beans" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={beans} />
            </TabsContent>

            <TabsContent value="leafy" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={leafy} />
            </TabsContent>

            <TabsContent value="sprouts" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={sprouts} />
            </TabsContent>

            <TabsContent value="exotic" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={exotic} />
            </TabsContent>

            <TabsContent value="fruits" className="mt-0 animate-in fade-in-50 duration-500">
              <ProductGrid products={fruits} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Products;

