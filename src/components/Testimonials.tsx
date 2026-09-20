import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import farmerImg from "@/assets/farmer_testimonial.jpg";

const testimonials = [
  {
    id: 1,
    quote: "Yashodeep Agro's morning delivery guarantee transformed our kitchen ops. The exotic lettuce, Thai ginger, and baby corn arrive crisp and kitchen-ready before 7:00 AM every single day.",
    name: "Chef Vikram Salunkhe",
    role: "Executive Chef",
    location: "Baner Fine Dining & Hotel, Pune",
  },
  {
    id: 2,
    quote: "No middlemen means consistent daily APMC market pricing and zero weight discrepancies. Their bulk onion, potato, and pulse supplies meet our strictest catering quality standards.",
    name: "Rajesh Kulkarni",
    role: "Head of Procurement",
    location: "Shreyas Caterers & Banquets, Kothrud",
  },
  {
    id: 3,
    quote: "When managing high-volume commercial cloud kitchens, supply reliability is everything. Yashodeep Agro delivers farm-fresh produce with 99% on-time accuracy and zero rejected lots.",
    name: "Sneha Deshpande",
    role: "Operations Manager",
    location: "Cloud Kitchen Network, Hinjewadi",
  },
  {
    id: 4,
    quote: "Their exotic vegetables like fresh asparagus, zucchini, and hydroponic basil are unmatched in freshness. The direct WhatsApp quote feature makes daily morning ordering seamless.",
    name: "Chef Amit Sharma",
    role: "Head Chef",
    location: "Gourmet Bistro & Cafe, Koregaon Park",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-[#d4f268] font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0e382c] bg-white/60 px-3.5 py-1 rounded-full border border-[#0e382c]/20">
            Trusted Commercial Partners
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mt-3">
            What Pune's Top <span className="inline-block bg-[#0e382c] text-[#d4f268] px-3.5 py-1 rounded-xl font-extrabold ml-1">Chefs &amp; Buyers</span> Say
          </h2>
        </div>

        {/* 2-Column Testimonial Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Farmer Photo Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white w-full max-w-md h-[380px]">
              <img
                src={farmerImg}
                alt={current.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Quote Display & Pagination Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full bg-[#d7f465] p-4 sm:p-8">
            <div className="mb-8">
              <Quote className="w-12 h-12 text-[#0e382c]/30 mb-4" />
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0e382c] leading-relaxed mb-6 font-serif">
                "{current.quote}"
              </p>
              <div>
                <h4 className="text-xl font-black text-[#0e382c]">
                  {current.name}
                </h4>
                <p className="text-sm font-semibold text-[#0e382c]/80">
                  {current.role} • {current.location}
                </p>
              </div>
            </div>

            {/* Pagination Controls matching reference `02 / 24` & arrows */}
            <div className="flex items-center justify-between pt-6 border-t border-[#0e382c]/20">
              <div className="text-[#0e382c] font-mono font-bold text-sm">
                0{currentIndex + 1} / 0{testimonials.length}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-[#0e382c] flex items-center justify-center text-[#0e382c] hover:bg-[#0e382c] hover:text-[#d7f465] transition-all"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-[#0e382c] flex items-center justify-center text-[#0e382c] hover:bg-[#0e382c] hover:text-[#d7f465] transition-all"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
