import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { PhoneCall, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Sparkles, Building2, MessageSquare, Loader2 } from "lucide-react";
import heroExactEcofarmBg from "@/assets/hero_exact_ecofarm_bg.jpg";
import { toast } from "sonner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    businessType: "Hotel / Restaurant",
    phone: "",
    email: "",
    dailyRequirement: "",
    message: "",
    botField: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot Spam Protection Check
    if (formData.botField) {
      console.warn("Spam submission blocked by honeypot filter.");
      setIsSubmitted(true);
      return;
    }

    // Phone Validation
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      setPhoneError("Please enter a valid 10-digit phone number for dispatch contact.");
      return;
    }
    setPhoneError("");

    setIsSubmitting(true);

    // Simulate async submission state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success("Thank you! Your wholesale quote request has been sent. Our procurement team will contact you within 2 hours.");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Compact Dynamic Hero Banner with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-8 sm:pb-10 overflow-hidden">
        {/* Background Image with Dark Emerald Blend */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src={heroExactEcofarmBg}
            alt="Contact Yashodeep Agro wholesale quotes"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ambient Neon Mesh Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-emerald-600/10 via-[#d4f268]/15 to-emerald-600/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-snug">
            Get in Touch with <span className="text-[#d4f268]">Yashodeep Agro</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-normal leading-relaxed">
            Need daily bulk vegetable or fruit supply for your hotel, cloud kitchen, or catering business? Fill in the form or call us directly.
          </p>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Top Row: Form Card & Head Office Card (50/50 Split & Same Height) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

            {/* Left Card: Form (Matching Height) */}
            <div className="bg-white p-6 sm:p-8 rounded-none border border-gray-200/90 shadow-md flex flex-col justify-between h-full">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-3 leading-snug">
                  Request a{" "}
                  <span className="bg-[#0e382c] text-[#d4f268] px-2.5 py-1 rounded-none font-extrabold inline-block">
                    Custom Wholesale Quote
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-normal mb-6 leading-relaxed">
                  Our procurement team will analyze your daily produce requirements and provide transparent APMC market-indexed pricing.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-[#edf5f0] border border-emerald-300 p-6 sm:p-8 text-center space-y-4 rounded-none my-auto animate-fade-in">
                  <div className="w-14 h-14 bg-[#0e382c] text-[#d4f268] rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0e382c]">
                    Wholesale Quote Request Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium max-w-md mx-auto">
                    Thank you, <span className="font-bold text-[#0e382c]">{formData.name || "valued partner"}</span>. Our APMC Gultekadi procurement desk has received your request for <span className="font-bold text-[#0e382c]">{formData.businessName || "your business"}</span> and will analyze your requirements and call you within 2 hours.
                  </p>
                  <div className="pt-3">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          businessName: "",
                          businessType: "Hotel / Restaurant",
                          phone: "",
                          email: "",
                          dailyRequirement: "",
                          message: "",
                          botField: "",
                        });
                      }}
                      className="text-xs font-extrabold text-[#0e382c] bg-white border border-[#0e382c]/30 px-5 py-2.5 rounded-full hover:bg-[#0e382c] hover:text-[#d4f268] transition-all cursor-pointer shadow-xs"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot Spam Prevention Field (Invisible to human users) */}
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      name="website_url"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.botField}
                      onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma (Chef / Purchase Manager)"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Business Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Spice Kitchen Hotel & Restaurant"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Business Category *
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white font-medium text-gray-800 transition-all cursor-pointer"
                      >
                        <option>Hotel / Restaurant</option>
                        <option>Cloud Kitchen Network</option>
                        <option>Event Caterer / Banquet</option>
                        <option>Café / Fine Dining</option>
                        <option>Corporate / Institutional Mess</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 75592 32799"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (phoneError) setPhoneError("");
                        }}
                        className={`w-full px-4 py-3 rounded-none border text-sm focus:outline-none focus:ring-2 bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal ${
                          phoneError
                            ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                            : "border-gray-200 focus:ring-[#0e382c]/20 focus:border-[#0e382c]"
                        }`}
                      />
                      {phoneError && (
                        <p className="text-[11px] font-semibold text-red-600 mt-1">{phoneError}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="info@yourhotel.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Estimated Daily Requirement (kg)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 50 kg Onions, 20 kg Tomatoes"
                        value={formData.dailyRequirement}
                        onChange={(e) => setFormData({ ...formData, dailyRequirement: e.target.value })}
                        className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Specific Items or Requirements
                    </label>
                    <textarea
                      rows={4}
                      placeholder="List specific items needed (e.g. Nashik Red Onion, Talegaon Potato, Hass Avocado, Zucchini)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-none border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e382c]/20 focus:border-[#0e382c] bg-white transition-all font-medium placeholder:text-gray-400/70 placeholder:font-normal"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#0e382c] text-[#d4f268] hover:bg-[#154d3d] disabled:opacity-75 font-extrabold text-sm sm:text-base transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Submitting Quote Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Wholesale Quote Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right Card: Head Office & Contact Details with Embedded Map (Matching Height & No Empty Space) */}
            <div className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white p-6 sm:p-8 rounded-none shadow-md overflow-hidden border border-[#0e382c] flex flex-col justify-between h-full">
              {/* Ambient Subtle Mesh Glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#d4f268]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Top Contact Details */}
              <div>
                <h3 className="relative z-10 text-xl font-extrabold text-white border-b border-white/20 pb-3.5">
                  Head Office &amp; Contact
                </h3>

                <div className="relative z-10 space-y-3.5 text-xs sm:text-sm font-normal mt-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#d4f268] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-white">Pune Head Office Address</p>
                      <p className="text-gray-300 leading-relaxed mt-0.5 text-xs">
                        Office No. 302, 3rd Floor, Suwas Building, Prabhat Road, Abhiman Society, Kachare Colony, Deccan Gymkhana, Pune, Maharashtra – 411004
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-white/10 pt-3">
                    <MapPin className="w-5 h-5 text-[#d4f268] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-white">Dispatch Warehouse Address</p>
                      <p className="text-gray-300 leading-relaxed mt-0.5 text-xs">
                        Gultekdi Market Yard, Gultekdi, Pune, Maharashtra – 411037
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-3">
                    <div className="flex items-start gap-2.5">
                      <PhoneCall className="w-4 h-4 text-[#d4f268] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-xs text-white">Direct Hotline</p>
                        <a href="tel:+917559232799" className="hover:text-[#d4f268] font-bold text-xs text-[#d4f268] transition-colors">+91 75592 32799</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-[#d4f268] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-xs text-white">Official Email</p>
                        <a href="mailto:yashodeeptraders99@gmail.com" className="hover:text-[#d4f268] transition-colors text-xs text-gray-300 truncate block">yashodeeptraders99@gmail.com</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle: Embedded Map Frame Dynamically Filling Vertical Space */}
              <div className="relative z-10 flex-1 flex flex-col justify-between my-4 space-y-2 min-h-[220px]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#d4f268]" />
                    Gultekadi Market Yard Hub Location Map
                  </span>
                  <span className="text-[10px] font-extrabold text-[#0e382c] bg-[#d4f268] px-2.5 py-0.5 rounded-full shadow-xs">
                    Pune Dispatch
                  </span>
                </div>
                <div className="flex-1 w-full min-h-[180px] rounded-none overflow-hidden border border-white/20 shadow-md">
                  <iframe
                    title="Yashodeep Agro Gultekadi Market Yard Hub Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.58572859183!2d73.8647!3d18.4988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c069352e46b7%3A0x6a6d653775f0a0a!2sMarket%20Yard%2C%20Gultekadi%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Bottom: FSSAI License Badge */}
              <div className="relative z-10 pt-3 border-t border-white/15">
                <span className="text-xs font-extrabold text-[#d4f268] bg-white/10 px-3.5 py-1.5 rounded-full border border-[#d4f268]/20 inline-block">
                  FSSAI License: 21525038002531
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
};

export default ContactPage;
