import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    icon: "🥦",
    title: "Exotic",
    categoryName: "Exotic",
    description: "Asparagus, baby corn, sweet & thai basil, broccoli, napa cabbage, red capsicum, kale, rocket leaves, thai ginger, iceberg & romaine lettuce, zucchini, and button mushrooms.",
    cta: "Explore Exotic",
  },
  {
    icon: "🥬",
    title: "Vegetables",
    categoryName: "Vegetables",
    description: "Daily kitchen essentials including onions (red/white), potatoes, tomatoes, french beans, carrots, cauliflower, green chillies, ginger, garlic, palak, and coriander.",
    cta: "View Vegetables",
  },
  {
    icon: "🍎",
    title: "Fruits",
    categoryName: "Fruits",
    description: "Granny Smith & Royal Gala apples, avocados, robusta & yelakki bananas, blueberries, tenders & fresh coconuts, dragon fruit, kiwi, litchi, pomegranates, and strawberries.",
    cta: "View Fruits",
  },
  {
    icon: "🧊",
    title: "Frozen Products",
    categoryName: "Frozen Products",
    description: "Safal IQF frozen green peas, commercial IQF green peas, and dehydrated pink onion flakes for cloud kitchens and banquet catering.",
    cta: "View Frozen Products",
  },
  {
    icon: "🌾",
    title: "Pulses & Grains",
    categoryName: "Pulses & Grains",
    description: "Premium Latur toor dal, moong dal, chana dal, Jammu rajma, chole, and sprouted pulses for commercial kitchens.",
    cta: "View Pulses",
  },
];

const ProductCategories = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            What We <span className="badge-highlight">Supply</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            Explore our 5 core commercial product categories tailored for high-volume kitchen operations.
          </p>
        </div>

        {/* 5 Category Cards Grid (1 Row on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/products?category=${encodeURIComponent(cat.categoryName)}`}
              className="bg-[#F8F8F3] rounded-3xl p-8 border border-gray-200 hover:border-[#0e382c] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="text-4xl mb-4 p-3 bg-white rounded-2xl w-fit border border-gray-200 shadow-2xs group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>

                <h3 className="text-2xl font-bold text-[#0e382c] mb-3">
                  {cat.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200/80 flex items-center gap-2 text-sm font-bold text-[#0e382c] group-hover:text-[#1b5e40] transition-colors">
                <span>{cat.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductCategories;
