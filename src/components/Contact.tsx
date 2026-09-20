import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Building2, CheckCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#f8faf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e382c] tracking-tight mb-4">
            Contact <span className="badge-highlight">Us</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            Get in touch with us for bulk commercial orders, farm advisory, or wholesale supply partnerships.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Contact Info Card */}
          <Card className="p-8 rounded-3xl border border-gray-100 shadow-sm bg-white space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0e382c] text-[#d4f268] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0e382c]">Yashodeep Agro Office</h3>
              </div>
              <div className="space-y-3 text-gray-600">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1b5e40] shrink-0 mt-1" />
                  <span className="font-medium text-sm">
                    <strong>Office Address:</strong><br />
                    Office No. 302, 3rd Floor, Suwas Building, Prabhat Road, Pune – 411004, Maharashtra
                  </span>
                </p>
                <p className="flex items-start gap-3 pt-2">
                  <MapPin className="w-5 h-5 text-[#1b5e40] shrink-0 mt-1" />
                  <span className="font-medium text-sm">
                    <strong>Dispatch Warehouse Address:</strong><br />
                    Gultekdi Market Yard, Gultekdi, Pune, Maharashtra – 411037
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="mb-3 font-bold text-[#0e382c]">Call Us Direct:</h4>
              <div className="space-y-3">
                <a
                  href="tel:7559232799"
                  className="flex items-center gap-3 text-gray-700 hover:text-[#1b5e40] font-semibold transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#1b5e40] flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+91 75592 32799</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="mb-3 font-bold text-[#0e382c]">Official Email:</h4>
              <a
                href="mailto:yashodeeptraders99@gmail.com"
                className="flex items-center gap-3 text-gray-700 hover:text-[#1b5e40] font-semibold transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#1b5e40] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">yashodeeptraders99@gmail.com</span>
              </a>
            </div>
          </Card>

          {/* Business Features Card */}
          <Card className="p-8 rounded-3xl bg-[#0e382c] text-white shadow-xl space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-[#d4f268] mb-6">Why Choose Yashodeep Agro?</h3>
              <ul className="space-y-4 text-sm sm:text-base font-medium text-gray-200">
                {[
                  "Direct procurement from local farm gates & APMC market yards",
                  "100% Farm-gate sourced, graded fresh produce",
                  "Fair ethical pricing for farmers & commercial buyers",
                  "Daily temperature-controlled supply to Pune & Mumbai",
                  "Hygienic sorting, packaging & collection units",
                  "FSSAI License Certified Operations (21525038002531)"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d4f268] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/20">
              <h4 className="mb-3 text-xs uppercase font-bold text-emerald-300 tracking-wider">Serving Daily:</h4>
              <div className="flex flex-wrap gap-2">
                {["Markets", "Malls", "Supermarkets", "Hotels", "Cloud Kitchens", "Wholesalers"].map((item) => (
                  <span key={item} className="px-3 py-1 text-xs rounded-full bg-white/10 text-white font-semibold border border-white/10">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
