import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Home, ShoppingBag, Sprout, ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Non-existent route attempted:", location.pathname);
    document.title = "Page Not Found (404) | Yashodeep Agro Pune";
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c] flex flex-col justify-between">
      <Navigation />

      {/* Main 404 Hero Container */}
      <main className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white py-24 sm:py-32 overflow-hidden my-auto border-y border-[#0e382c]">
        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#d4f268]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/12 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 text-[#d4f268] px-4 py-1.5 rounded-full border border-[#d4f268]/30 shadow-xs text-xs font-extrabold uppercase tracking-wider">
            <Sprout className="w-4 h-4 text-[#d4f268]" />
            <span>404 - Page Not Found</span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#d4f268] font-outfit">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Looks like this produce is out of season!
          </h2>

          <p className="text-sm sm:text-base text-gray-200 max-w-xl mx-auto font-normal leading-relaxed">
            The page or product link you requested couldn't be found on our dispatch route (<code className="text-[#d4f268] bg-white/10 px-2 py-0.5 rounded-md text-xs">{location.pathname}</code>). Explore our full wholesale catalog or return to the main homepage.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#d4f268] text-[#0e382c] hover:bg-white hover:text-[#0e382c] px-6 py-3.5 rounded-full font-extrabold text-sm transition-all shadow-md hover:shadow-xl cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 rounded-full font-extrabold text-sm transition-all shadow-xs cursor-pointer group"
            >
              <ShoppingBag className="w-4 h-4 text-[#d4f268]" />
              <span>Explore Wholesale Catalog</span>
              <ArrowRight className="w-4 h-4 text-[#d4f268] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default NotFound;
