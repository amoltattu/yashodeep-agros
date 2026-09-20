import { Link } from "react-router-dom";
import { Phone, Mail, Linkedin, Instagram, Youtube, MessageCircle, Download } from "lucide-react";
import logoImg from "@/assets/Logo_PNG.png";
import footerLogo from "@/assets/footer-logo.png";
import fssaiLogo from "@/assets/fssaiFooter.png";

const Footer = () => {
  return (
    <footer id="contact" className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white font-poppins pt-14 pb-8 overflow-hidden border-t border-[#d4f268]/20">
      {/* Ambient Neon Mesh Glow Lights */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#d4f268]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/12 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section Grid (4 Columns Hyperpure Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-white/15">
          
          {/* Column 1: Company */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase">
              Company
            </h4>
            <p className="text-xs font-bold text-[#d4f268] leading-snug">
              Yashodeep Agro
            </p>
            <p className="text-xs text-gray-300 leading-relaxed font-normal">
              Office No. 302, 3rd Floor, Suwas Building, Prabhat Road, Erandwane, Pune – 411004
            </p>
            <p className="text-[11px] text-gray-300 font-normal">
              Warehouse: APMC Market Yard, Gultekdi, Pune – 411037
            </p>

            <div className="pt-2 space-y-2">
              <a
                href="tel:+917559232799"
                className="flex items-center gap-2.5 text-xs font-bold text-white hover:text-[#d4f268] transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 text-[#d4f268] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+91 75592 32799</span>
              </a>

              <a
                href="mailto:yashodeeptraders99@gmail.com"
                className="flex items-center gap-2.5 text-xs font-bold text-[#d4f268] hover:underline transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 text-[#d4f268] flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>yashodeeptraders99@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Know More */}
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase mb-3">
              Know More
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-300">
              <li>
                <Link to="/about" className="hover:text-[#d4f268] transition-colors">
                  About Us &amp; Founder
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#d4f268] transition-colors">
                  165+ Products Catalog
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#d4f268] transition-colors">
                  Commercial B2B Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#d4f268] transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <a href="/about#sourcing-hubs" className="hover:text-[#d4f268] transition-colors">
                  Sourcing &amp; Collection Hubs
                </a>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-[#d4f268] transition-colors">
                  Market Updates &amp; Kitchen Tips
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#d4f268] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#d4f268] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow us on */}
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase mb-3">
              Follow us on
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
              >
                <Linkedin className="w-4.5 h-4.5 fill-current" />
              </a>
              <a
                href="https://www.instagram.com/yashodeep_agro/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro%2C%20I%20am%20a%20%5BHotel%2FRestaurant%5D%20in%20%5BArea%5D.%20I%20need%20a%20wholesale%20rate%20card."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-transform hover:scale-110 shadow-md"
              >
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
            </div>

            <div className="mt-5 space-y-1">
              <p className="text-[11px] font-extrabold text-[#d4f268]">B2B Wholesale Operations</p>
              <p className="text-[11px] text-gray-300 font-normal">Daily APMC Rates • Doorstep Delivery</p>
            </div>
          </div>

          {/* Column 4: Right Side Logo & Action Badges */}
          <div className="flex flex-col items-start lg:items-end justify-between space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={footerLogo}
                alt="Yashodeep Agro Logo"
                className="h-16 sm:h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300 shrink-0"
              />
              <div className="text-left font-poppins flex flex-col justify-center leading-none">
                <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight uppercase block leading-none">
                  YASHODEEP
                </span>
                <span className="text-xs sm:text-sm font-black tracking-wider text-[#d4f268] uppercase block leading-tight mt-0.5">
                  AGRO
                </span>
                <p className="text-[10px] text-gray-300 font-medium mt-1.5 leading-snug italic">
                  We Delivers fresh vegetables, fruits, pulses.
                </p>
              </div>
            </Link>

            {/* Hyperpure App Store style action badges */}
            <div className="space-y-2.5 w-full max-w-[210px]">
              <a
                href="https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro%2C%20I%20want%20a%20wholesale%20rate%20quote"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#d4f268] text-[#0e382c] hover:bg-white px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#0e382c]" />
                <div className="text-left leading-tight">
                  <span className="text-[9px] block text-[#0e382c]/80 font-bold uppercase">Order Directly</span>
                  <span className="text-xs font-black text-[#0e382c]">WhatsApp Rate Quote</span>
                </div>
              </a>

              <Link
                to="/products"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all border border-white/20"
              >
                <Download className="w-4 h-4 text-[#d4f268]" />
                <div className="text-left leading-tight">
                  <span className="text-[9px] block text-gray-300 font-normal uppercase">Browse Catalog</span>
                  <span className="text-xs font-bold text-white">165+ Products List</span>
                </div>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-300 mt-4">
          <div className="flex items-center gap-3">
            <img
              src={fssaiLogo}
              alt="FSSAI License Logo"
              className="h-6 sm:h-7 w-auto object-contain brightness-0 invert opacity-90"
            />
            <span className="text-xs text-gray-300 font-medium tracking-wide">
              License No. 21525038002531
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-300">
            <Link to="/privacy-policy" className="hover:text-[#d4f268] transition-colors underline underline-offset-4">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-[#d4f268] transition-colors underline underline-offset-4">
              Terms &amp; Conditions
            </Link>
          </div>

          <p className="text-center sm:text-right text-gray-400 text-[11px]">
            © 2026 Yashodeep Agro. All rights reserved. | Developed by Deep Agency.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;