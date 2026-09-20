const steps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description: "Tell us what products and quantities you need via WhatsApp or call.",
  },
  {
    number: "02",
    title: "We Arrange the Produce",
    description: "We source directly according to your requirement and availability.",
  },
  {
    number: "03",
    title: "Quality Check",
    description: "Products are selected with strict freshness and quality grading in mind.",
  },
  {
    number: "04",
    title: "Pack & Prepare",
    description: "Your order is hygienically sorted and prepared for morning dispatch.",
  },
  {
    number: "05",
    title: "Delivered to You",
    description: "Fresh produce reaches your business on schedule before kitchen prep.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-[#F8F8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            From Your Requirement to <span className="badge-highlight">Your Kitchen</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            Our simple 5-step B2B supply workflow designed for seamless daily kitchen operations.
          </p>
        </div>

        {/* 5 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl font-black text-[#0e382c] bg-[#d4f268] w-10 h-10 rounded-xl flex items-center justify-center mb-6">
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-[#0e382c] mb-2">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
