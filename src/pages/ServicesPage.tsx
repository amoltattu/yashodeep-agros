import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Truck, ShieldCheck, Clock, Layers, CheckCircle2, Sparkles } from "lucide-react";
import chefDeliveryHero from "@/assets/chef_delivery_hero.jpg";

const serviceDetails = [
  {
    icon: Truck,
    title: "Morning Express Delivery ('Sakali Taza Mal')",
    subtitle: "5:00 AM – 8:00 AM Daily Dispatch Route",
    description: "We specialize in early morning logistics. Our refrigerated and covered delivery vehicles dispatch produce directly to your hotel or kitchen before chef prep hours start, ensuring 100% kitchen readiness.",
    highlights: [
      "Guaranteed early morning arrival before 8:00 AM",
      "Covered, hygienic transit vehicles",
      "Dedicated delivery route managers across Pune",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Farm-Gate Quality & Grading",
    subtitle: "Strict Size & Freshness Inspections",
    description: "Our produce undergoes double inspection — first at farm-gate collection in Junnar/Ahilyanagar, and second at APMC Market Yard Gultekadi. Rotten, oversized, or bruised items are removed before dispatch.",
    highlights: [
      "Double-stage quality sorting",
      "Standardized size grading for kitchen prep efficiency",
      "Farm-fresh, quality-inspected produce standards",
    ],
  },
  {
    icon: Clock,
    title: "Wholesale & Contract Pricing",
    subtitle: "Transparent Market Index & Fixed Supply Contracts",
    description: "Whether you operate a single cloud kitchen or a 5-star hotel chain, we provide flexible procurement models with transparent daily market rates or fixed monthly supply contracts.",
    highlights: [
      "Transparent daily APMC market price index",
      "Fixed rate contracts for high-volume banquets",
      "Itemized digital billing and GST invoices",
    ],
  },
  {
    icon: Layers,
    title: "Exotic & Specialty Procurement",
    subtitle: "Hard-to-Find Produce Sourced on Demand",
    description: "Need Hass Avocado, Yellow Zucchini, Red Cabbage, or Thai Ginger? We leverage our network to source specialty, imported, and organic produce for fine dining restaurants and modern cafes.",
    highlights: [
      "Custom procurement for gourmet menus",
      "Pre-order & same-day availability for rare herbs",
      "Custom packaging & protective crating",
    ],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Compact Dynamic Hero Banner with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-8 sm:pb-10 overflow-hidden">
        {/* Background Image with Dark Emerald Blend */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={chefDeliveryHero}
            alt="Yashodeep Agro commercial procurement services"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
            Our <span className="text-[#d4f268]">Procurement Services</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-normal leading-relaxed">
            Streamlining fresh-produce procurement for Pune's food service industry with reliable sourcing, strict grading, and timely delivery.
          </p>
        </div>
      </section>

      {/* Services Component */}
      <Services />

      {/* Detailed Services Deep-Dive */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-[#0e382c]">
              How We Power Your Kitchen Operations
            </h2>
            <p className="text-gray-600 text-sm mt-2 font-medium">
              End-to-end supply chain reliability built specifically for commercial food buyers.
            </p>
          </div>

          <div className="space-y-12">
            {serviceDetails.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8F8F3] border border-gray-200/80 rounded-none p-8 lg:p-10 flex flex-col md:flex-row gap-8 items-start shadow-2xs hover:shadow-md transition-all"
                >
                  <div className="p-4 bg-[#0e382c] text-[#d4f268] rounded-none shrink-0">
                    <Icon className="w-8 h-8" />
                  </div>

                  <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0e382c] bg-[#d4f268] px-3 py-1 rounded-none">
                      {service.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-[#111827] mt-3 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal mb-6">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-200/60">
                      {service.highlights.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default ServicesPage;
