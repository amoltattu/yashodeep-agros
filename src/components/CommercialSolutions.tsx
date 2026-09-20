import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import smartMachineryImg from "@/assets/smart_farm_machinery.jpg";
import heroFarmersTechImg from "@/assets/hero_farmers_tech.jpg";
import blogAerialFarmImg from "@/assets/blog_aerial_farm.jpg";

const solutionTabs = [
  {
    id: "regular-vegetables",
    label: "Regular Vegetables",
    title: "Regular Vegetables",
    description: "The backbone of every commercial kitchen. Daily staples like Onions, Potatoes, Tomatoes, Carrots, Capsicum, and Cauliflower sourced fresh from farm gates at transparent APMC rates.",
    image: smartMachineryImg,
    metric: "Daily",
    metricLabel: "Staples Sourced Fresh",
  },
  {
    id: "exotic-vegetables",
    label: "Exotic Vegetables",
    title: "Exotic Vegetables",
    description: "Hard-to-find premium specialty produce like Avocado, Zucchini (Green & Yellow), Broccoli, Asparagus, Baby Corn, Colored Capsicum, and Button Mushrooms sourced on demand.",
    image: heroFarmersTechImg,
    metric: "33+",
    metricLabel: "Exotic Varieties Available",
  },
  {
    id: "fresh-fruits",
    label: "Fresh Fruits",
    title: "Fresh Fruits",
    description: "Hand-picked farm-fresh seasonal and imported fruits selected specifically for hotel breakfast buffets, restaurants, catering events, juice bars, and retail displays.",
    image: blogAerialFarmImg,
    metric: "Graded",
    metricLabel: "Hand-Picked Freshness",
  },
  {
    id: "frozen-products",
    label: "Frozen Products",
    title: "Frozen Products",
    description: "Commercial IQF Frozen Green Peas, Sweet Corn, Frozen Mixed Vegetables, French Fries, and Dehydrated Pink Onion Flakes in 10kg, 30kg, and 50kg bulk packs.",
    image: smartMachineryImg,
    metric: "IQF",
    metricLabel: "Grade-A Deep Frozen",
  },
  {
    id: "leafy-greens",
    label: "Leafy Greens",
    title: "Leafy Greens",
    description: "Hydroponic and farm-fresh greens like Iceberg & Lollo Rossa Lettuce, Hydroponic Baby Spinach, Methi, Palak, Shepu, and Swiss Chard washed and kitchen-ready.",
    image: heroFarmersTechImg,
    metric: "Crisp",
    metricLabel: "Sakali Taza Mal",
  },
  {
    id: "herbs-spices",
    label: "Herbs & Spices",
    title: "Herbs & Spices",
    description: "Fresh aromatic culinary herbs and spices including Thai Ginger, Galangal, Sweet Basil, Rosemary, Thyme, Fresh Coriander, Mint, and Lemongrass.",
    image: blogAerialFarmImg,
    metric: "Fresh",
    metricLabel: "Culinary Grade Aromatic",
  },
];

const statsList = [
  { value: "60+", label: "Varieties Available Daily" },
  { value: "4:00 AM", label: "Market Sourcing Start Time" },
  { value: "100%", label: "Quality Checked Before Dispatch" },
  { value: "24/7", label: "Dedicated Order Support" },
];

const CommercialSolutions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalScrollable = rect.height - windowHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      const tabCount = solutionTabs.length;
      const index = Math.min(
        tabCount - 1,
        Math.floor(progress * tabCount)
      );

      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (idx: number) => {
    setActiveIndex(idx);
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const totalScrollable = rect.height - windowHeight;
    if (totalScrollable <= 0) return;

    const tabFraction = idx / (solutionTabs.length - 1);
    const targetScrollTop = window.scrollY + rect.top + (tabFraction * totalScrollable);

    window.scrollTo({
      top: targetScrollTop,
      behavior: "smooth",
    });
  };

  const activeTab = solutionTabs[activeIndex];

  return (
    <section ref={sectionRef} id="solutions" className="relative bg-[#F8F8F3] py-10 lg:py-16 h-auto lg:h-[300vh]">
      <div className="lg:sticky lg:top-20 mx-auto max-w-7xl px-4 sm:px-6">

        {/* Section Header */}
        <h2 className="text-center text-2xl font-semibold sm:text-4xl md:text-5xl text-[#111827]">
          What We <span className="inline-block bg-[#0e382c] text-[#d4f268] px-3 sm:px-5 py-1 rounded-none font-extrabold ml-1">Supply Daily</span>
        </h2>

        {/* Main Solution Interactive Card */}
        <div className="mt-6 sm:mt-8 grid overflow-hidden rounded-none border border-gray-200 bg-white lg:grid-cols-[1.75fr_1fr] shadow-2xs">

          {/* Left Column: Solution Details & Image */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#111827]">
                {activeTab.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 font-normal">
                {activeTab.description}
              </p>
              <div className="mt-4">
                <Link
                  to={`/products?category=${encodeURIComponent(activeTab.label)}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0e382c] hover:text-[#185e4a] bg-[#d4f268] hover:bg-[#c3e652] px-4 py-2 rounded-full shadow-2xs transition-all"
                >
                  <span>Explore {activeTab.label} in Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <img
              src={activeTab.image}
              alt={`Wholesale supply of ${activeTab.title} for commercial kitchens in Pune`}
              loading="lazy"
              className="mt-6 h-56 w-full rounded-none object-cover md:h-64 shadow-2xs transition-all duration-300"
            />
          </div>

          {/* Right Column: Menu List & Metric */}
          <div className="flex flex-col border-t border-gray-300 lg:border-l lg:border-t-0 bg-white">
            {solutionTabs.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  className={`border-t-2 border-b-2 px-6 py-4 text-left text-sm transition-all duration-300 flex items-center justify-between -mt-[1px] ${
                    isActive
                      ? "bg-[#d4f268] font-bold text-[#0e382c] border-t-[#0e382c] border-b-[#0e382c] shadow-xs z-10"
                      : "border-t-gray-200 border-b-gray-200 text-gray-700 hover:bg-gray-50 font-medium"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-xs px-2 py-0.5 border font-semibold ${
                      isActive
                        ? "border-[#0e382c] text-[#0e382c] bg-white/40"
                        : "border-gray-200 text-gray-400 bg-gray-50"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}

            {/* Bottom Right Metric Box */}
            <div className="flex flex-1 flex-col items-center justify-center border-t border-gray-200 px-6 py-6 text-center bg-[#F8F8F3]">
              <p className="font-display text-4xl font-extrabold text-[#0e382c]">
                {activeTab.metric}
              </p>
              <p className="mt-1 text-xs text-gray-600 font-semibold uppercase tracking-wider">
                {activeTab.metricLabel}
              </p>
            </div>
          </div>

        </div>

        {/* 4 Stats Counters Grid */}
        <dl className="mt-10 grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {statsList.map((stat, index) => (
            <div key={index}>
              <dt className="font-display text-2xl font-semibold sm:text-3xl text-[#111827]">
                {stat.value}
              </dt>
              <dd className="mx-auto mt-1 max-w-[16rem] text-xs leading-relaxed text-gray-500 font-normal">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

      </div>
    </section>
  );
};

export default CommercialSolutions;
