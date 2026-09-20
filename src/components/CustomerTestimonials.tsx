import { useState } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import farmerTestimonialImg from "@/assets/farmer_testimonial.jpg";

const testimonials = [
  {
    quote: "Yashodeep Agro has completely simplified our procurement. The morning delivery is always on time, and the quality of their leafy greens and exotic vegetables is consistently better than what we used to get from the open market.",
    name: "Chef Rahul Deshmukh",
    title: "Head Chef, Premium Hotel",
    location: "Deccan Gymkhana, Pune",
    image: farmerTestimonialImg,
  },
  {
    quote: "Sourcing bulk vegetables for 3 cloud kitchens was a daily headache until we switched to Yashodeep Agro. Reliable quality, transparent pricing, and zero delayed orders.",
    name: "Amit Shinde",
    title: "Operations Manager, Cloud Kitchen Network",
    location: "Kothrud, Pune",
    image: farmerTestimonialImg,
  },
];

const CustomerTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section className="bg-[#d4f268] py-20">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Title */}
        <h2 className="text-center text-3xl font-semibold text-[#0e382c] sm:text-4xl md:text-5xl">
          What Our <span className="inline-block bg-[#0e382c] text-[#d2f89d] px-4 sm:px-5 py-1 rounded-none font-extrabold mx-1">Partners</span> Say
        </h2>

        {/* Content Layout */}
        <div className="mt-12 grid items-center gap-10 md:grid-cols-[320px_1fr]">
          <img
            src={activeTestimonial.image}
            alt={activeTestimonial.name}
            loading="lazy"
            className="h-80 w-full rounded-none object-cover shadow-sm"
          />

          <figure>
            <Quote className="h-8 w-8 text-[#0e382c]/40" />

            <blockquote className="mt-4 font-display text-xl leading-relaxed text-[#0e382c] sm:text-2xl font-medium">
              "{activeTestimonial.quote}"
            </blockquote>

            <figcaption className="mt-6">
              <p className="font-semibold text-[#0e382c] text-lg">{activeTestimonial.name}</p>
              <p className="text-sm font-medium text-[#0e382c]/90">{activeTestimonial.title}</p>
              <p className="text-xs text-[#0e382c]/70 font-medium">{activeTestimonial.location}</p>
            </figcaption>

            <div className="mt-8 flex items-center justify-between">
              <span className="text-xs text-[#0e382c]/70 font-bold tracking-wider">
                0{currentIndex + 1} / 0{testimonials.length}
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="rounded-none border border-[#0e382c]/30 p-2 text-[#0e382c] transition-colors hover:bg-[#0e382c]/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="rounded-none border border-[#0e382c]/30 p-2 text-[#0e382c] transition-colors hover:bg-[#0e382c]/10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </figure>
        </div>

      </div>
    </section>
  );
};

export default CustomerTestimonials;
