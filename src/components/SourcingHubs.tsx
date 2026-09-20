import { MapPin, ShieldCheck, Truck } from "lucide-react";

const hubsList = [
  {
    number: "01",
    title: "Pargaon Tarfe Ale",
    location: "Tal-Junnar, Dist-Pune 410504",
    badge: "Primary Farm-Gate Unit",
    description: "Primary farm-gate collection and initial grading hub. Direct farm-fresh aggregation from the fertile Junnar agricultural belt.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "APMC Market Yard (Warehouse)",
    location: "Gultekdi Market Yard, Gultekdi, Pune 411037",
    badge: "Urban Distribution Center",
    description: "Central urban warehouse and distribution hub for exotic produce, fresh fruits, and rapid daily city distribution to hotels, restaurants, and cloud kitchens across Pune.",
    icon: Truck,
  },
  {
    number: "03",
    title: "Loni Vyankanath",
    location: "Tal-Shirgonda, Dist-Ahilyanagar 413702",
    badge: "Bulk Grains & Pulses Unit",
    description: "Expanded commercial sourcing unit for high-volume food grains, pulses, lentils, and seasonal bulk staple vegetables.",
    icon: MapPin,
  },
];

const SourcingHubs = () => {
  return (
    <section id="sourcing-hubs" className="py-16 sm:py-20 bg-[#f7f9fa] font-poppins border-b border-gray-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0e382c] bg-emerald-100/80 px-3.5 py-1 rounded-none">
            Primary Collection Units
          </span>
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl text-[#111827] tracking-tight mt-4 mb-3">
            Strategic Collection &amp; <span className="inline-block bg-[#0e382c] text-[#d4f268] px-3.5 py-1 rounded-none font-extrabold ml-1">Grading Units</span>
          </h2>
          <p className="mx-auto text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
            Our 3 dedicated sourcing and grading hubs ensure seamless farm-gate aggregation, daily temperature inspection, strict quality control, and reliable bulk supply.
          </p>
        </div>

        {/* 3 Hub Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {hubsList.map((hub, idx) => {
            const Icon = hub.icon;
            return (
              <article
                key={idx}
                className="flex flex-col justify-between rounded-none border border-gray-200/90 bg-white p-7 shadow-2xs hover:shadow-md transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-9 h-9 rounded-none bg-[#d4f268] text-[#0e382c] font-black text-xs shrink-0 shadow-2xs">
                        {hub.number}
                      </span>
                      <div className="p-2.5 bg-[#F8F8F3] border border-gray-200 text-[#0e382c] rounded-none">
                        <Icon className="h-5 w-5 stroke-[2]" />
                      </div>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0e382c] bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-none">
                      {hub.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#0e382c] transition-colors leading-snug">
                    {hub.title}
                  </h3>
                  <p className="text-xs text-[#0e382c] font-semibold mt-1 mb-3">
                    {hub.location}
                  </p>

                  <p className="text-xs leading-relaxed text-gray-600 font-normal">
                    {hub.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-semibold">
                  <span>Farm-Gate Quality Checked</span>
                  <span className="text-[#0e382c] font-bold">100% Traceable</span>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SourcingHubs;
