import { Target, Rocket, CheckCircle2, UserCheck, Store, Hotel, UtensilsCrossed, Building2, ShoppingBag, Truck } from "lucide-react";

const supplyTargets = [
  { title: "Vegetable Markets & Mandis", icon: Store },
  { title: "Malls & Supermarket Chains", icon: ShoppingBag },
  { title: "Wholesale Produce Buyers", icon: Truck },
  { title: "Hotels & Restaurants", icon: Hotel },
  { title: "Cloud Kitchens & Caterers", icon: UtensilsCrossed },
  { title: "Commercial Stores in Pune & Mumbai", icon: Building2 },
];

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#F8F8F3] font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0e382c] bg-emerald-100/80 px-3.5 py-1 rounded-none">
            Direct Farm Sourcing, Equipping Kitchens
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e382c] tracking-tight mt-4 mb-3">
            Pune's Leading B2B Wholesale Supply Partner
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-medium">
            Aggregating fresh, graded produce directly from local farm gates and APMC hubs.
          </p>
        </div>

        {/* Story & Leadership Card */}
        <div className="bg-white rounded-none p-8 sm:p-12 border border-gray-200/90 shadow-2xs mb-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-gray-700">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0e382c] leading-snug">
                Eliminating Middlemen for Fair Pricing &amp; Peak Freshness
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-gray-600 font-normal">
                Yashodeep Agro is a premier B2B wholesale produce supply enterprise. We aggregate, grade, pack, and supply farm-fresh produce directly from local farm gates and APMC hubs to commercial buyers.
              </p>
              <div className="p-4 bg-[#0e382c] text-white rounded-none flex items-start gap-3.5 border border-emerald-900 shadow-xs">
                <div className="p-2.5 bg-[#d4f268] text-[#0e382c] rounded-none shrink-0">
                  <UserCheck className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#d4f268] uppercase tracking-wider">Leadership Commitment</p>
                  <p className="text-xs sm:text-sm text-gray-200 mt-0.5 leading-relaxed font-medium">
                    Under the leadership of <span className="font-bold text-white">Mr. Ajay Chavan</span>, we eliminate unnecessary middlemen, ensuring fair transparent pricing for rural growers and premium, farm-fresh quality for your commercial kitchen.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Badge */}
            <div className="lg:col-span-4 bg-[#F8F8F3] border border-gray-200 p-6 rounded-none text-center space-y-4">
              <div className="border-b border-gray-200 pb-3">
                <p className="text-3xl font-extrabold text-[#0e382c]">100%</p>
                <p className="text-xs font-bold text-gray-600 mt-0.5">Farm-Gate Sourced</p>
              </div>
              <div className="border-b border-gray-200 pb-3">
                <p className="text-3xl font-extrabold text-[#0e382c]">150+</p>
                <p className="text-xs font-bold text-gray-600 mt-0.5">Commercial Kitchen Partners</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-[#0e382c]">0%</p>
                <p className="text-xs font-bold text-gray-600 mt-0.5">Middlemen Markup</p>
              </div>
            </div>
          </div>

          {/* We Supply Daily To Grid */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <p className="text-xs uppercase font-extrabold tracking-wider text-gray-400 mb-4">
              We Supply Daily To:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {supplyTargets.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="p-3.5 bg-[#F8F8F3] hover:bg-[#0e382c] hover:text-white rounded-none border border-gray-200 transition-all group flex flex-col items-center text-center justify-center cursor-pointer"
                  >
                    <Icon className="w-5 h-5 text-[#0e382c] group-hover:text-[#d4f268] mb-2 transition-colors" />
                    <span className="text-xs font-bold leading-tight group-hover:text-white transition-colors">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {/* Vision Card */}
          <div className="bg-white rounded-none p-8 border border-gray-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-12 h-12 rounded-none bg-[#0e382c] text-[#d4f268] flex items-center justify-center shadow-xs">
                  <Target className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0e382c]">Vision</h3>
                  <p className="text-xs font-semibold text-gray-400">Sustainable Agriculture</p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                To empower farmers by creating a sustainable and profitable agricultural ecosystem while delivering farm-fresh produce to households and commercial markets across India.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>National Supply Network Vision</span>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-white rounded-none p-8 border border-gray-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-12 h-12 rounded-none bg-[#0e382c] text-[#d4f268] flex items-center justify-center shadow-xs">
                  <Rocket className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0e382c]">Mission</h3>
                  <p className="text-xs font-semibold text-gray-400">4 Core Commitments</p>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Unite farmers through collective farming and joint market access</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Provide fair, transparent pricing directly to rural producers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Deliver hygienic, farm-fresh, quality-tested produce</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Build cold-chain logistics across Pune, Mumbai &amp; major hubs</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Direct Rural Producer Partnership</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
