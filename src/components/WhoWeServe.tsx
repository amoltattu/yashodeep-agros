import { Hotel, Cloud, UtensilsCrossed, Coffee, Utensils, Building2 } from "lucide-react";

const targetAudience = [
  {
    icon: Hotel,
    title: "For Hotels & Banquets",
    description: "Reliable, high-volume vegetable and fruit supply for hotel banquets and daily kitchen operations across Pune.",
  },
  {
    icon: Cloud,
    title: "For Cloud Kitchens",
    description: "Consistent, standardized produce sizing and timely morning delivery to keep your cloud kitchen running without interruption.",
  },
  {
    icon: UtensilsCrossed,
    title: "For Caterers",
    description: "Scalable bulk supply for weddings and events, ensuring you never run out of fresh ingredients during peak seasons.",
  },
  {
    icon: Coffee,
    title: "For Cafés & Fine Dining",
    description: "Hard-to-find exotic vegetables, herbs, avocados, zucchini, and specialty produce delivered fresh on demand.",
  },
  {
    icon: Utensils,
    title: "For Restaurants & Messes",
    description: "Daily staple vegetables, leafy greens, onions, and potatoes sourced fresh at 4:00 AM market opening.",
  },
  {
    icon: Building2,
    title: "For Corporate Canteens",
    description: "Scheduled commercial supply for large institutional kitchens and corporate cafeteria vendors across Pune.",
  },
];

const WhoWeServe = () => {
  return (
    <section id="who-we-serve" className="py-20 bg-[#F4F8F5] font-poppins border-y border-emerald-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight mb-4">
            Industries{" "}
            <span className="inline-block bg-[#0e382c] text-[#d4f268] px-4 sm:px-5 py-1 rounded-none font-extrabold ml-1">
              We Serve
            </span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-medium">
            Customized daily produce supply designed specifically for hotels, cloud kitchens, caterers, cafes, and restaurants across Pune.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targetAudience.map((audience, idx) => {
            const Icon = audience.icon;
            return (
              <div
                key={idx}
                className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white p-8 rounded-none border border-[#0e382c] shadow-md hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 flex items-start gap-5 group overflow-hidden"
              >
                {/* Ambient Subtle Mesh Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#d4f268]/15 rounded-full blur-2xl group-hover:bg-[#d4f268]/25 transition-all duration-500 pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#d4f268]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 w-12 h-12 rounded-none bg-[#d4f268] text-[#0e382c] flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 text-[#0e382c] stroke-[2.5]" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-[#d4f268] transition-colors">
                    {audience.title}
                  </h3>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed font-normal">
                    {audience.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhoWeServe;
