const allClientBrands = [
  { name: "JW Marriott Pune", type: "Premium Hotel", location: "SB Road" },
  { name: "Conrad Pune", type: "Luxury Hotel", location: "Mangaldas Road" },
  { name: "The Ritz-Carlton", type: "5-Star Hotel", location: "Golf Course Rd" },
  { name: "Hyatt Regency", type: "Premium Hotel", location: "Viman Nagar" },
  { name: "Rebel Foods", type: "Cloud Kitchen", location: "Hinjewadi & Kothrud" },
  { name: "Faasos", type: "QSR Chain", location: "Pune Network" },
  { name: "Behrouz Biryani", type: "Cloud Kitchen", location: "Baner & KP" },
  { name: "Box8 / EatFit", type: "Cloud Kitchen", location: "Wakad & Kothrud" },
  { name: "Terttulia", type: "Fine Dining", location: "Koregaon Park" },
  { name: "Effingut Pune", type: "Bistro & Cafe", location: "Baner & KP" },
  { name: "Malaka Spice", type: "Fine Dining", location: "Koregaon Park" },
  { name: "The Flour Works", type: "Gourmet Cafe", location: "Kalyani Nagar" },
  { name: "Shreyas Caterers", type: "Event Caterer", location: "Deccan" },
  { name: "Little Italy Banquets", type: "Catering & Dining", location: "Shivajinagar" },
  { name: "Chitale Events", type: "Banquet Catering", location: "Swargate" },
  { name: "Magarpatta Cybercity", type: "Corporate", location: "Hadapsar" },
  { name: "Hinjewadi IT Park", type: "Tech Park", location: "Phase 1-3" },
  { name: "EON Free Zone", type: "Corporate", location: "Kharadi" },
  { name: "WTC Food Courts", type: "Corporate Dining", location: "Kharadi" },
];

const TrustedBy = () => {
  return (
    <section className="py-10 bg-[#F8F8F3] border-y border-gray-200/70 overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 80s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Infinite Horizontal Sliding Marquee */}
      <div className="relative overflow-hidden py-3.5 bg-white border-y border-gray-200/80 shadow-2xs">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee gap-3">
          {[...allClientBrands, ...allClientBrands, ...allClientBrands].map((brand, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#F8F8F3] border border-gray-200 rounded-full shrink-0 group hover:border-[#0e382c] hover:bg-[#0e382c] transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 group-hover:bg-[#d4f268]" />
              <span className="font-extrabold text-xs text-[#111827] group-hover:text-white">
                {brand.name}
              </span>
              <span className="text-[10px] font-semibold text-gray-500 group-hover:text-gray-300">
                ({brand.type} • {brand.location})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
