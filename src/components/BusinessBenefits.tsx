import { Layers, RefreshCw, Award, PackageCheck } from "lucide-react";

const benefits = [
  {
    icon: Layers,
    title: "Wide Product Range",
    description: "Vegetables, leafy greens, exotic produce, fruits and pulses sourced directly for complete kitchen procurement.",
  },
  {
    icon: RefreshCw,
    title: "Consistent Supply",
    description: "Designed for recurring commercial requirements with punctual morning delivery cycles.",
  },
  {
    icon: Award,
    title: "Quality Focus",
    description: "Freshness and rigorous product grading are central to our daily supply process.",
  },
  {
    icon: PackageCheck,
    title: "Wholesale Focus",
    description: "Competitive B2B wholesale pricing suitable for commercial operations and bulk catering requirements.",
  },
];

const BusinessBenefits = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            Why Businesses Choose <span className="badge-highlight">Yashodeep Agro</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            We solve the daily procurement challenges of commercial food service operators across Pune.
          </p>
        </div>

        {/* 4 Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8F8F3] rounded-3xl p-8 border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#0e382c] text-[#d4f268] flex items-center justify-center mb-6 shadow-2xs">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#0e382c] mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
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

export default BusinessBenefits;
