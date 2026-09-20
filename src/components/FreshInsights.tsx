import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import blogAerial from "@/assets/blog_aerial_farm.jpg";
import smartMachinery from "@/assets/smart_farm_machinery.jpg";
import blogTech from "@/assets/blog_tech_farmer.jpg";

const articles = [
  {
    id: "exotic-vegetables-pune-cafe-menu-2026",
    image: blogAerial,
    date: "August 18, 2026",
    title: "Top 10 Exotic Vegetables to Add to Your Pune Cafe Menu in 2026",
    description: "Explore how premium produce like Avocado, Zucchini, Baby Corn, and Colored Capsicum can elevate your cafe or fine-dining menu.",
  },
  {
    id: "reduce-food-waste-commercial-kitchens",
    image: smartMachinery,
    date: "August 12, 2026",
    title: "How to Reduce Food Waste in Commercial Kitchens with Better Vegetable Sourcing",
    description: "Learn practical techniques and daily morning procurement strategies to cut down spoilage and maximize kitchen yield.",
  },
  {
    id: "wholesale-onion-potato-price-trends-pune-market",
    image: blogTech,
    date: "August 05, 2026",
    title: "Wholesale Onion and Potato Price Trends in Pune Market (Monthly Update)",
    description: "Get current market intelligence and seasonal price projections for staple vegetables in the APMC Gultekadi Pune market.",
  },
];

const FreshInsights = () => {
  return (
    <section id="insights" className="bg-[#F8F8F3] py-20 font-poppins">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header Block with Navigation Buttons */}
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl text-[#111827]">
              Market Updates &amp; <span className="inline-block bg-[#0e382c] text-[#d2f89d] px-4 sm:px-5 py-1 rounded-none font-extrabold ml-1">Kitchen Tips</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-gray-600">
              Stay informed with the latest news, seasonal trends, and expert advice for commercial food businesses.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/blogs"
              className="rounded-none bg-[#0e382c] px-5 py-2.5 text-sm text-[#d4f268] hover:bg-[#154d3d] transition-all font-bold shadow-2xs"
            >
              See More
            </Link>
          </div>
        </div>

        {/* 3 Articles Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
            <Link key={idx} to={`/blogs/${article.id}`} className="group block">
              <article className="bg-white rounded-none border border-gray-200/90 p-5 h-full flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-300">
                <div>
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-48 w-full rounded-none object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <p className="mt-4 text-xs text-gray-500 font-medium">
                    {article.date}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-[#111827] group-hover:text-[#0e382c] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 font-normal">
                    {article.description}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FreshInsights;
