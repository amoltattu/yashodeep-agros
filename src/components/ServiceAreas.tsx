import { MapPin, PhoneCall } from "lucide-react";

const serviceHubs = [
  {
    area: "Deccan Gymkhana & Prabhat Road",
    services: "Wholesale Vegetable Supplier in Deccan Gymkhana & Prabhat Road",
    badge: "HEAD OFFICE HUB",
  },
  {
    area: "Baner & Aundh",
    services: "Fresh Produce Delivery for Hotels in Baner & Aundh",
    badge: "DAILY EXPRESS ROUTE",
  },
  {
    area: "Hinjewadi & Wakad",
    services: "Bulk Fruit & Vegetable Supply for Cloud Kitchens in Hinjewadi",
    badge: "BULK COMMERCIAL HUB",
  },
  {
    area: "Kothrud & Karve Road",
    services: "Catering Vegetable Supplier in Kothrud & Karve Road",
    badge: "CATERING PREFERRED",
  },
  {
    area: "Koregaon Park & Viman Nagar",
    services: "Exotic Produce & Specialty Herbs Supply for Cafes & Fine Dining",
    badge: "FINE DINING SOURCING",
  },
  {
    area: "Shivajinagar & Camp",
    services: "Daily Morning Vegetable Sourcing for Restaurants & Messes",
    badge: "EARLY MORNING DELIVERY",
  },
];

const ServiceAreas = () => {
  return (
    <section id="service-areas" className="py-16 bg-[#F8F8F3] font-poppins border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Header Banner with Rich Mesh Gradient */}
        <div className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] p-6 sm:p-8 md:p-10 rounded-none mb-10 border border-[#0e382c] text-white flex flex-col md:flex-row md:items-end justify-between gap-6 shadow-xl overflow-hidden">
          {/* Neon Mesh Ambient Glow Lights */}
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-[#d4f268]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

          <div className="relative z-10">
            <p className="text-xs uppercase font-bold tracking-widest text-[#d4f268] mb-2">
              HYPER-LOCAL PROCUREMENT NETWORK
            </p>
            <h2 className="text-2xl font-normal sm:text-3xl lg:text-4xl text-white tracking-tight">
              Serving Commercial Hubs Across <span className="inline-block bg-[#d4f268] text-[#0e382c] px-4 sm:px-5 py-1 rounded-none font-black ml-1 shadow-xs">Pune</span>
            </h2>
          </div>
          
          <a
            href="tel:+917559232799"
            className="relative z-10 inline-flex items-center gap-2 bg-[#d4f268] text-[#0e382c] hover:bg-white hover:text-[#0e382c] px-5 py-2.5 rounded-none font-extrabold text-sm transition-all duration-300 shadow-md hover:shadow-lg w-fit shrink-0 cursor-pointer border border-[#d4f268]"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call +91 7559232799</span>
          </a>
        </div>

        {/* 6 Rich Dynamic Forest Green Cards on White Section Background */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceHubs.map((hub, idx) => (
            <div
              key={idx}
              className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white border-t-2 border-t-[#d4f268] border-x border-b border-[#0e382c] p-6 sm:p-7 rounded-none shadow-md hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Subtle Mesh Ambient Glow Light */}
              <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#d4f268]/15 rounded-full blur-2xl group-hover:bg-[#d4f268]/25 transition-all duration-500 pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#d4f268]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 text-[#d4f268] font-extrabold text-base">
                    <MapPin className="w-4 h-4 shrink-0 text-[#d4f268] group-hover:scale-110 transition-transform" />
                    <span>{hub.area}</span>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0e382c] bg-[#d4f268] group-hover:bg-white px-2.5 py-1 rounded-none shrink-0 text-right transition-colors duration-300 shadow-2xs">
                    {hub.badge}
                  </span>
                </div>
                
                <h3 className="text-xs text-gray-200 font-normal leading-relaxed group-hover:text-white transition-colors">
                  {hub.services}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServiceAreas;
