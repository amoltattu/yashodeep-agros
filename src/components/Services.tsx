import { ShoppingBag, Clock, ShieldCheck, Sprout } from "lucide-react";

const servicesList = [
  {
    icon: ShoppingBag,
    title: "Wholesale Supply",
    description: "Bulk vegetables, fruits, and pulses at competitive market rates for high-volume commercial needs.",
    iconAtTop: true,
  },
  {
    icon: Clock,
    title: "Morning Delivery",
    description: '"Sakali Taza Mal" guaranteed. We deliver before your kitchen opens so your chefs can start prep immediately.',
    iconAtTop: false,
  },
  {
    icon: ShieldCheck,
    title: "Quality Sourcing",
    description: "Hand-picked produce. We inspect and reject low-quality items at the market so your kitchen doesn't have to.",
    iconAtTop: true,
  },
  {
    icon: Sprout,
    title: "Exotic & Specialty",
    description: "Hard-to-find premium items like Avocado, Zucchini, Broccoli, and Thai Ginger sourced on demand for fine dining.",
    iconAtTop: false,
  },
];

const Services = () => {
  return (
    <section id="features" className="bg-[#edf5f0] py-20 font-poppins border-y border-emerald-100/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl text-[#111827] tracking-tight">
            Our{" "}
            <span className="inline-block bg-[#0e382c] text-[#d2f89d] px-4 sm:px-5 py-1 rounded-none font-extrabold ml-1">
              Services
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
            We are dedicated to sustainable sourcing, rigorous quality checks, and empowering Pune’s food businesses with reliable supply chains.
          </p>
        </div>

        {/* 4 Cards Grid - Aligned top row with alternating internal icon placement */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <article
                key={idx}
                className="flex h-64 flex-col justify-between rounded-none border border-gray-200 bg-white p-7 shadow-2xs hover:shadow-md transition-all duration-300"
              >
                {service.iconAtTop ? (
                  <>
                    <div className="w-12 h-12 rounded-none bg-[#0e382c] flex items-center justify-center shadow-xs">
                      <Icon className="h-6 w-6 text-[#d4f268] stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="font-poppins text-lg font-bold text-[#111827]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600 font-normal">
                        {service.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h3 className="font-poppins text-lg font-bold text-[#111827]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600 font-normal">
                        {service.description}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-none bg-[#0e382c] flex items-center justify-center shadow-xs">
                      <Icon className="h-6 w-6 text-[#d4f268] stroke-[2]" />
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;

