import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";

import babyPotatoImg from "@/assets/baby-potato.png";
import beetRootImg from "@/assets/beet-root.png";
import brinjalImg from "@/assets/brinjal.png";
import cabbageImg from "@/assets/cabbage.png";
import capsicumImg from "@/assets/capsicum.png";
import carrotImg from "@/assets/carrot.png";
import cauliflowerImg from "@/assets/cauliflower.png";

const popularItems = [
  { name: "Onion", marathi: "कांदा", category: "Vegetables", image: cabbageImg },
  { name: "Potato", marathi: "बटाटा", category: "Vegetables", image: babyPotatoImg },
  { name: "Tomato", marathi: "टोमॅटो", category: "Vegetables", image: beetRootImg },
  { name: "Coriander", marathi: "कोथिंबीर", category: "Leafy Greens", image: cauliflowerImg },
  { name: "Capsicum", marathi: "शिमला मिरची", category: "Vegetables", image: capsicumImg },
  { name: "Broccoli", marathi: "ब्रोकोली", category: "Exotic", image: carrotImg },
  { name: "Mushroom", marathi: "मशरूम", category: "Exotic", image: brinjalImg },
  { name: "Lemon", marathi: "लिंबू", category: "Essentials", image: cabbageImg },
  { name: "Baby Potato", marathi: "बेबी बटाटा", category: "Vegetables", image: babyPotatoImg },
  { name: "Sweet Corn", marathi: "स्वीट कॉर्न", category: "Essentials", image: capsicumImg },
  { name: "Avocado", marathi: "अवोकाडो", category: "Exotic", image: carrotImg },
  { name: "Apple", marathi: "सफरचंद", category: "Fruits", image: beetRootImg },
];

const PopularProducts = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-[#F8F8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            Popular Kitchen <span className="badge-highlight">Products</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            Daily high-volume kitchen essentials delivered fresh to hotel & restaurant doors across Pune.
          </p>
        </div>

        {/* Popular Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-12">
          {popularItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-none p-4 border border-gray-200/80 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0e382c]/40 transition-all duration-300 text-center flex flex-col items-center justify-between group cursor-pointer"
            >
              <div className="w-full aspect-square rounded-none overflow-hidden mb-3 bg-[#F8F8F3] p-2 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={`Fresh wholesale ${item.name} (${item.marathi}) for hotels and restaurants in Pune`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ease-out"
                />
              </div>

              <div>
                <h3 className="font-bold text-[#0e382c] text-base leading-tight mb-0.5 group-hover:text-emerald-700 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500 font-semibold mb-2">
                  {item.marathi}
                </p>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1b5e40] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 w-full group-hover:bg-[#0e382c] group-hover:text-[#d4f268] transition-colors duration-300">
                {item.category}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            onClick={scrollToProducts}
            className="rounded-full bg-[#0e382c] hover:bg-[#154d3d] text-[#d4f268] px-8 py-6 text-base font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 gap-2 group cursor-pointer"
          >
            <span>View Full Product Catalogue</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>

      </div>
    </section>
  );
};

export default PopularProducts;
