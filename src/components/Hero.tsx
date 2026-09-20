import { Link } from "react-router-dom";
import heroDesktop from "@/assets/hero-desktop.png";
import heroLaptop from "@/assets/hero-laptop.png";
import heroTablet from "@/assets/hero-tablet.png";
import heroMobile from "@/assets/hero-mobile.png";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] sm:min-h-[620px] lg:min-h-[660px] pt-24 sm:pt-28 md:pt-32 lg:pt-44 pb-8 sm:pb-16 flex flex-col justify-center overflow-hidden font-poppins">
      
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <picture className="block w-full h-full">
          {/* Desktop screens (1280px and above) */}
          <source media="(min-width: 1280px)" srcSet={heroDesktop} />
          {/* Laptop screens (1024px to 1279px) */}
          <source media="(min-width: 1024px)" srcSet={heroLaptop} />
          {/* Tablet screens (640px to 1023px) */}
          <source media="(min-width: 640px)" srcSet={heroTablet} />
          {/* Mobile screens (< 640px) */}
          <img
            src={heroMobile}
            alt="Yashodeep Agro Indian farmer with fresh farm produce basket in Maharashtra field"
            className="w-full h-full object-cover object-[85%_50%] sm:object-[82%_60%] md:object-[85%_65%] lg:object-[right_35%] scale-100 transition-all duration-500"
          />
        </picture>
        {/* Dark Gradient Overlays for Clean Background & Superior Text Readability - Clear & Bright on Farmer's Face */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 via-50% to-transparent md:from-black/95 md:via-black/70 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
      </div>

      {/* Hero Content Overlay Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between pt-5 sm:pt-0 sm:-mt-5 lg:mt-0">
        <div className="max-w-[70vw] sm:max-w-xl lg:max-w-2xl xl:max-w-3xl">
          
          {/* Main Headline */}
          <h1 className="text-lg sm:text-2xl lg:text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-snug mb-5 sm:mb-6 drop-shadow-md">
            <span className="block">Premium Wholesale</span>
            <span className="block text-emerald-400 underline decoration-emerald-500/40 underline-offset-4">Vegetable &amp; Fruit</span>
            <span className="block">Supplier in Pune.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-200 leading-relaxed font-normal mb-7 sm:mb-8 max-w-lg lg:max-w-xl xl:max-w-2xl drop-shadow-sm">
            <span className="block">We supply farm-fresh vegetables, fruits,</span>
            <span className="block">exotic produce, and pulses directly to</span>
            <span className="block">hotels, restaurants, caterers, and B2B</span>
            <span className="block">buyers across Pune.</span>
            <span className="block">Guaranteed daily morning delivery</span>
            <span className="block">at transparent APMC rates.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
            <Link
              to="/products"
              className="w-auto inline-block text-center rounded-full bg-[#2d6a4f] hover:bg-[#1b4332] text-white px-3.5 sm:px-5 lg:px-6 py-1.5 sm:py-2 lg:py-2.5 text-[11px] sm:text-xs lg:text-sm font-semibold shadow-md shadow-emerald-950/40 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore Wholesale Catalog
            </Link>
            <Link
              to="/contact"
              className="w-auto inline-block text-center rounded-full bg-white/90 hover:bg-white text-gray-900 border border-white/50 px-3.5 sm:px-5 lg:px-6 py-1.5 sm:py-2 lg:py-2.5 text-[11px] sm:text-xs lg:text-sm font-semibold shadow-sm backdrop-blur-md transition-all duration-300"
            >
              Get Custom Quote
            </Link>
          </div>
        </div>

        {/* Key Stats Bar - Pushed to Bottom Line */}
        <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-2.5 sm:pt-3 pb-1 border-t border-white/20 max-w-md mt-6 sm:mt-10">
          <div>
            <div className="text-base sm:text-xl font-extrabold text-emerald-400 drop-shadow-sm">165+</div>
            <div className="text-[9px] sm:text-[11px] font-medium text-gray-200">Fresh Produce Items</div>
          </div>

          <div>
            <div className="text-base sm:text-xl font-extrabold text-emerald-400 drop-shadow-sm">99%</div>
            <div className="text-[9px] sm:text-[11px] font-medium text-gray-200">On-Time Delivery Rate</div>
          </div>

          <div>
            <div className="text-base sm:text-xl font-extrabold text-emerald-400 drop-shadow-sm">500+</div>
            <div className="text-[9px] sm:text-[11px] font-medium text-gray-200">Partner Farmers</div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
