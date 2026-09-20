import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqList = [
  {
    question: "What is the minimum order quantity (MOQ) for wholesale vegetable and fruit delivery in Pune ?",
    answer: "We cater to commercial food businesses of all sizes. While we specialize in bulk and recurring daily supply for hotels, restaurants, and cloud kitchens, our standard minimum order quantity (MOQ) starts at just ₹1,000 or 10 kg per delivery. For large-scale institutional buyers across Pune, we offer highly competitive, volume-based wholesale pricing.",
  },
  {
    question: "Do you supply exotic vegetables, fresh herbs, and hydroponic greens to restaurants in Pune?",
    answer: "Yes, Yashodeep Agro is a trusted supplier of premium exotic produce and fresh herbs in Pune. We regularly source and deliver hydroponic greens, baby spinach, rocket leaves, avocados, zucchini, broccoli, colored capsicum, and fresh herbs like basil, parsley, and rosemary for fine-dining restaurants, cafes, and cloud kitchens.",
  },
  {
    question: "What are your wholesale produce delivery timings for hotels and commercial kitchens?",
    answer: "We specialize in early morning 'Sakali Taza Mal' delivery. Our logistics team dispatches orders between 4:00 AM and 7:00 AM, ensuring that your commercial kitchen receives fresh, quality-checked vegetables and fruits well before your chefs begin their morning prep across all major hubs in Pune.",
  },
  {
    question: "Do you supply bulk pulses, grains, and frozen products along with fresh vegetables and fruits?",
    answer: "Absolutely. Yashodeep Agro is a complete, one-stop B2B procurement partner. Alongside our farm-fresh vegetables and fruits, we supply high-quality bulk pulses, grains, and frozen products to hotels, messes, and catering businesses, allowing you to streamline your supply chain with a single, FSSAI-certified partner.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // JSON-LD FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-12 sm:py-16 bg-[#F8F8F3] border-t border-gray-200/60 font-poppins">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0e382c] bg-emerald-100/80 px-3.5 py-1 rounded-full">
            Commercial Wholesale FAQ
          </span>
          <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl text-[#111827] tracking-tight mt-3 mb-2">
            Frequently Asked <span className="inline-block bg-[#0e382c] text-[#d4f268] px-3.5 py-0.5 rounded-none font-extrabold ml-1">Questions</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 font-medium">
            Everything commercial kitchens in Pune &amp; Mumbai need to know about our wholesale produce supply.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqList.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white border transition-all duration-300 shadow-2xs hover:shadow-md hover:-translate-y-0.5 rounded-none overflow-hidden ${
                  isOpen ? "border-[#0e382c]/50 ring-1 ring-[#0e382c]/10" : "border-gray-200/90 hover:border-[#0e382c]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#111827] hover:text-[#0e382c] transition-colors group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="group-hover:translate-x-0.5 transition-transform duration-200">{item.question}</span>
                  <div className={`p-1 rounded-full transition-colors duration-300 ${isOpen ? "bg-[#d4f268]" : "bg-emerald-50 group-hover:bg-emerald-100"}`}>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0e382c] transition-transform duration-300 ease-in-out ${
                        isOpen ? "rotate-180 scale-110" : "group-hover:translate-y-0.5"
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-2 text-xs text-gray-600 font-normal leading-relaxed border-t border-gray-100 bg-[#F8F8F3]/50">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
