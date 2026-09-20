import { useState } from "react";
import smartFarmImg from "@/assets/smart_farm_machinery.jpg";

const solutionTabs = [
  {
    id: "smart-irrigation",
    label: "Smart Irrigation",
    title: "Smart Irrigation & Moisture Control",
    description: "Automated drip irrigation and soil moisture monitoring to reduce water waste by up to 35% while ensuring crops receive optimal hydration at every growth stage.",
    metric: "35%",
    metricLabel: "Water Consumption Reduced",
  },
  {
    id: "farming-methods",
    label: "Farming Methods",
    title: "Precision Farming Methods",
    description: "Precision farming, also known as precision agriculture, involves the use of technology to optimize crop production by precisely managing inputs such as water, fertilizers, and pesticides. It utilizes data analytics, GPS technology, and sensors to make informed decisions tailored to specific field conditions and crop requirements. Precision farming helps farmers increase efficiency.",
    metric: "40%",
    metricLabel: "Our Yields & Quality Improved",
  },
  {
    id: "vertical-farming",
    label: "Vertical Farming",
    title: "Controlled Environment Agriculture",
    description: "Indoor climate-controlled vertical farming systems that yield fresh microgreens, herbs, and leafy greens year-round independent of seasonal weather constraints.",
    metric: "10x",
    metricLabel: "Higher Yield Per Sq Meter",
  },
  {
    id: "energy-solutions",
    label: "Energy Solutions",
    title: "Solar-Powered Cold Storage",
    description: "Clean energy solutions powered by solar micro-grids to power post-harvest cold storage units directly at farm level, eliminating transit spoilage.",
    metric: "100%",
    metricLabel: "Clean Solar Energy Powered",
  },
  {
    id: "water-conservation",
    label: "Water Conservation",
    title: "Rainwater Harvesting & Filtration",
    description: "Advanced rainwater capture structures and natural eco-filtration ponds that preserve groundwater and replenish rural farm aquifers.",
    metric: "50M+",
    metricLabel: "Liters Water Harvested",
  },
];

const stats = [
  {
    value: "2.8M",
    label: "Sequestered 2.8 million tons of CO₂",
  },
  {
    value: "3.2M",
    label: "Supported the delivery of 3.2 million acres",
  },
  {
    value: "₹75M",
    label: "Provided over ₹75 million in financial support",
  },
  {
    value: "30+",
    label: "Cities, bringing innovative solutions",
  },
];

const Solutions = () => {
  const [activeTab, setActiveTab] = useState(solutionTabs[1]); // Default to Farming Methods

  return (
    <section id="solutions" className="py-20 bg-[#f8faf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e382c] tracking-tight">
            Solutions for <span className="badge-highlight">Agriculture</span>
          </h2>
        </div>

        {/* Interactive Main Display & Tab Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left Column: Active Solution Content */}
          <div className="lg:col-span-8 bg-white rounded-none p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0e382c] mb-4">
                {activeTab.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                {activeTab.description}
              </p>
            </div>

            {/* Featured Solution Image matching reference layout */}
            <div className="relative rounded-none overflow-hidden shadow-md h-[260px] sm:h-[340px] border border-gray-100">
              <img
                src={smartFarmImg}
                alt={activeTab.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Tab Pill Selection Stack */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {solutionTabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left py-4 px-6 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? "bg-[#d4f268] text-[#0e382c] shadow-md scale-[1.02]"
                      : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-100"
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0e382c]" />
                  )}
                </button>
              );
            })}

            {/* Metric Callout Card matching reference "40% Our yields improved" */}
            <div className="mt-4 bg-white rounded-3xl p-8 border border-gray-100 shadow-xs text-center">
              <div className="text-5xl font-black text-[#0e382c] tracking-tight mb-2">
                {activeTab.metric}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 font-semibold uppercase tracking-wider">
                {activeTab.metricLabel}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Banner Stats Row matching reference layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gray-200/80">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center sm:text-left">
              <div className="text-3xl sm:text-4xl font-black text-[#0e382c] tracking-tight mb-1">
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm text-gray-500 font-medium leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Solutions;
