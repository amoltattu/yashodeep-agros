import Navigation from "@/components/Navigation";
import About from "@/components/About";
import SourcingHubs from "@/components/SourcingHubs";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ShieldCheck, Users, MapPin, Award, CheckCircle2, Sparkles } from "lucide-react";
import blogTechFarmer from "@/assets/blog_tech_farmer.jpg";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Compact Dynamic Hero Banner with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-8 sm:pb-10 overflow-hidden">
        {/* Background Image with Dark Emerald Blend */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={blogTechFarmer}
            alt="About Yashodeep Agro wholesale supply"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
            About <span className="text-[#d4f268]">Yashodeep Agro</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-normal leading-relaxed">
            Pune's trusted B2B wholesale partner delivering farm-fresh produce, exotic vegetables, fruits, and pulses directly from local farm gates to commercial kitchens.
          </p>
        </div>
      </section>

      {/* About Component */}
      <About />

      {/* Strategic Sourcing Hubs */}
      <SourcingHubs />

      {/* FSSAI & Quality Assurance Banner */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0e382c] text-white rounded-none p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[#d4f268] text-[#0e382c] px-4 py-1.5 rounded-none text-xs font-extrabold">
                <ShieldCheck className="w-4 h-4" />
                <span>FSSAI Certified Food Safety</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                License No: 21525038002531
              </h2>
              
              <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                We adhere strictly to Food Safety and Standards Authority of India (FSSAI) guidelines. Every batch of vegetables, fruits, and pulses is tested for freshness, quality grading, and hygienic transit.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#d4f268]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4f268]" />
                  100% Traceable Farm Sourcing
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4f268]" />
                  Transparent APMC Market Rates
                </span>
              </div>
            </div>

            <div className="bg-white/10 border border-white/20 p-6 rounded-none text-center shrink-0 w-full md:w-auto">
              <p className="text-3xl font-extrabold text-[#d4f268]">165+</p>
              <p className="text-xs font-semibold text-white mt-1">Produce Items</p>
              <p className="text-[10px] text-gray-300 mt-2">Daily Morning Delivery</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default AboutPage;
