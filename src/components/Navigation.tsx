import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, PhoneCall } from "lucide-react";
import logoImg from "@/assets/Logo_PNG.png";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Services", path: "/services" },
    { label: "Industries", path: "/industries" },
    { label: "Blogs", path: "/blogs" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2.5 sm:px-4 md:px-5 lg:px-8 py-1.5 sm:py-2 transition-all duration-500 font-poppins">
      <div className="max-w-7xl mx-auto">

        {/* Top Navbar White Floating Pill */}
        <div
          className={`w-full rounded-full px-3 sm:px-4 md:px-5 transition-all duration-500 ${
            scrolled
              ? "bg-white/95 backdrop-blur-2xl border border-gray-200/90 shadow-[0_8px_30px_0_rgba(14,56,44,0.12)] py-1"
              : "bg-white/90 backdrop-blur-xl border border-white/80 shadow-[0_6px_24px_0_rgba(14,56,44,0.08)] py-1 sm:py-1.5"
          }`}
        >
          <div className="flex items-center justify-between h-9 sm:h-10 md:h-10 lg:h-12">

            {/* Logo Brand */}
            <Link
              to="/"
              className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 text-left focus:outline-none group shrink-0 min-w-0"
              aria-label="Yashodeep Agro - Home"
            >
              <img
                src={logoImg}
                alt="Yashodeep Agro Logo"
                className="h-7 sm:h-8 lg:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300 shrink-0"
              />
              <div className="text-left font-poppins flex flex-col justify-center leading-tight truncate">
                <span className="text-base sm:text-base md:text-lg lg:text-xl font-black tracking-tight text-[#0e382c] uppercase">
                  YASHODEEP <span className="text-emerald-700">AGRO</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-medium text-gray-600 tracking-tight leading-none hidden lg:block">
                  We Delivers fresh vegetables, fruits, pulses.
                </span>
              </div>
            </Link>

            {/* Clean Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center gap-0.5 sm:gap-1">
              {navItems.map((item) => {
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`text-xs md:text-sm px-3 py-1.5 rounded-full transition-all duration-300 font-semibold tracking-wide ${
                      active
                        ? "bg-gradient-to-r from-[#0e382c] via-[#144b3b] to-[#1e614d] text-white shadow-[0_3px_12px_0_rgba(14,56,44,0.25)] font-bold scale-[1.02]"
                        : "text-gray-800 hover:text-[#0e382c] hover:bg-gray-100/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Actions Group (Phone Call Button + Menu Toggle) */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Direct Phone Call Action Button */}
              <a
                href="tel:+917559232799"
                className="hidden sm:flex rounded-full px-3 py-1 sm:px-3 sm:py-1 md:px-3.5 md:py-1.5 lg:px-4 lg:py-1.5 font-bold text-[11px] sm:text-xs bg-gradient-to-r from-[#0e382c] via-[#144b3b] to-[#0e382c] text-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xs hover:shadow-md flex items-center gap-1.5 sm:gap-2 border border-emerald-400/30 cursor-pointer shrink-0"
              >
                <PhoneCall className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#d4f268] animate-pulse" />
                <span>+91 75592 32799</span>
              </a>

              {/* Mobile / Tablet Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-1 sm:p-1.5 rounded-full bg-gray-100 border border-gray-200 text-gray-800 hover:bg-gray-200 transition-all shadow-xs"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Menu className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Compact Right-Aligned Mobile & Tablet Dropdown Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden mt-1.5 p-2 sm:p-2.5 ml-auto w-52 sm:w-60 max-w-[calc(100vw-2rem)] rounded-2xl bg-white/95 text-gray-900 backdrop-blur-2xl border border-gray-200/90 shadow-[0_16px_36px_rgba(14,56,44,0.18)] animate-fade-in">
            <div className="flex flex-col gap-0.5 sm:gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-left text-xs sm:text-xs font-semibold py-1.5 sm:py-2 px-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? "bg-[#0e382c] text-white font-bold shadow-sm"
                      : "text-gray-800 hover:bg-gray-100/80 hover:text-[#0e382c]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="sm:hidden pt-1.5 border-t border-gray-200/80 px-1 mt-1">
                <a
                  href="tel:+917559232799"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full rounded-full bg-gradient-to-r from-[#0e382c] via-[#144b3b] to-[#0e382c] text-white font-bold py-1.5 px-3 text-xs shadow-md hover:bg-[#144b3b] transition-all flex items-center justify-center gap-1.5 border border-emerald-400/30 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#d4f268] animate-pulse" />
                  <span>+91 75592 32799</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;