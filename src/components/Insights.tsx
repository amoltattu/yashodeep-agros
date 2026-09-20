import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import blogAerial from "@/assets/blog_aerial_farm.jpg";
import blogMachinery from "@/assets/smart_farm_machinery.jpg";
import blogTech from "@/assets/blog_tech_farmer.jpg";

const articles = [
  {
    image: blogAerial,
    date: "June 12, 2026",
    title: "Boost Your Harvest With Sustainable Farming Practices",
    description: "Discover eco-friendly farming techniques, soil rejuvenation methods, and water conservation tips to enhance crop yield while protecting natural ecosystems.",
  },
  {
    image: blogMachinery,
    date: "June 10, 2026",
    title: "Innovations Turning Farming Into Future Tech",
    description: "Explore how automated drones, telemetry sensors, and precision machinery are revolutionizing daily farm productivity across Maharashtra.",
  },
  {
    image: blogTech,
    date: "June 08, 2026",
    title: "Seasonal Farming Tips For A Bountiful Harvest Year",
    description: "Expert advice on seasonal crop rotation, organic pest management, and cold chain preservation for commercial growers.",
  },
];

const Insights = () => {
  return (
    <section id="insights" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header Row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e382c] tracking-tight mb-3">
              Latest Insights & <span className="badge-highlight">Tips</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-medium max-w-xl">
              Stay Updated With The Newest Trends, Tips, And Expert Advice In Agriculture.
            </p>
          </div>

          <Button
            variant="outline"
            className="rounded-full border-gray-300 text-[#0e382c] hover:bg-[#0e382c] hover:text-[#d4f268] px-6 font-semibold transition-all shrink-0"
          >
            <span>See More</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article
              key={index}
              className="bg-[#f8faf6] rounded-3xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Article Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Article Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1b5e40] mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{article.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0e382c] leading-snug mb-3 group-hover:text-[#1b5e40] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {article.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <span className="text-xs font-bold text-[#0e382c] group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                  Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Insights;
