import Navigation from "@/components/Navigation";
import WhoWeServe from "@/components/WhoWeServe";
import CustomerTestimonials from "@/components/CustomerTestimonials";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Hotel, Utensils, Cloud, Coffee, Award, Sparkles } from "lucide-react";
import smartFarmMachinery from "@/assets/smart_farm_machinery.jpg";

const industryDeepDives = [
  {
    icon: Hotel,
    title: "Hotels & Banquets",
    tagline: "High-Volume, Consistent Daily Prep Supply",
    description: "Hotel dining rooms and breakfast buffets demand absolute consistency. We deliver pre-graded onions, potatoes, tomatoes, and breakfast fruits every morning before 6:00 AM.",
    benefits: [
      "Standardized sizing for zero kitchen prep variance",
      "Bulk quantity pricing & monthly GST billing",
      "Emergency top-up delivery for banquet events",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Kitchen Networks",
    tagline: "Standardized Sizing & Timely Delivery",
    description: "Fast-moving delivery kitchens rely on predictable prep times and zero missing ingredients. We service multi-location cloud kitchens across Pune with single-point ordering.",
    benefits: [
      "Multi-branch consolidated delivery routes",
      "Peeled & chopped specialty options available",
      "Low minimum order limits for fast-moving items",
    ],
  },
  {
    icon: Utensils,
    title: "Event Caterers & Banquets",
    tagline: "Scalable Bulk Sourcing for Events & Weddings",
    description: "Planning a 1,000-person wedding banquet? We provide scalable farm-gate supply for onions, potatoes, coriander, leafy greens, and fresh banana leaves so you never run short.",
    benefits: [
      "Direct farm-gate rates for massive quantities",
      "Fresh uncut banana leaves for traditional dining",
      "Dedicated transport vehicles directly to venue site",
    ],
  },
  {
    icon: Coffee,
    title: "Cafés & Fine Dining",
    tagline: "Exotic Produce & Specialty Herbs On Demand",
    description: "Modern cafes and Continental restaurants need hard-to-find ingredients. We supply ripe Hass Avocados, Zucchini, Baby Corn, Colored Capsicum, and fresh Herbs on demand.",
    benefits: [
      "Custom small-batch packaging to reduce spoilage",
      "Imported & gourmet organic vegetable sourcing",
      "Same-day pre-order options for rare herbs",
    ],
  },
];

const IndustriesPage = () => {
  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Compact Dynamic Hero Banner with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-8 sm:pb-10 overflow-hidden">
        {/* Background Image with Dark Emerald Blend */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={smartFarmMachinery}
            alt="Yashodeep Agro industries procurement"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
            Industries <span className="text-[#d4f268]">We Serve</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-normal leading-relaxed">
            Customized daily produce supply designed specifically for hotels, cloud kitchens, caterers, cafes, and restaurants across Pune.
          </p>
        </div>
      </section>

      {/* Overview Cards */}
      <WhoWeServe />

      {/* Detailed Industry Deep Dives */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-[#0e382c]">
              Tailored Solutions for Your Business Type
            </h2>
            <p className="text-gray-600 text-sm mt-2 font-medium">
              We understand the distinct procurement challenges of different food service formats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industryDeepDives.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8F8F3] border border-gray-200/80 rounded-none p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3.5 bg-[#0e382c] text-[#d4f268] rounded-none">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0e382c] bg-[#d4f268] px-3 py-1 rounded-none">
                        {item.tagline}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#111827] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200/60 space-y-2">
                    {item.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Customer Testimonials */}
      <CustomerTestimonials />

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default IndustriesPage;
