import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect } from "react";

const TermsOfUsePage = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | Yashodeep Agro Pune";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F3] font-poppins selection:bg-[#d4f268] selection:text-[#0e382c]">
      <Navigation />

      {/* Hero Header with Mesh Gradient */}
      <section className="relative bg-gradient-to-br from-[#0e382c] via-[#12493a] to-[#0a2920] text-white pt-28 sm:pt-36 pb-14 sm:pb-16 overflow-hidden">
        {/* Ambient Glow Lights */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d4f268]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#d4f268]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-normal leading-relaxed">
            Welcome to <strong className="text-white">Yashodeep Agro</strong>. These Terms and Conditions ("Terms") govern your use of our website and your engagement with our B2B wholesale fresh produce supply services.
          </p>
          <div className="mt-4 text-[11px] font-semibold text-[#d4f268]/90">
            Effective Date: August 24, 2026 | FSSAI License No: 21525038002531
          </div>
        </div>
      </section>

      {/* Main Document Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white rounded-none p-6 sm:p-10 md:p-12 border border-gray-200/90 shadow-md space-y-8 text-gray-700 text-xs sm:text-sm leading-relaxed">
          
          <div className="pb-6 border-b border-gray-200">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0e382c] mb-1">
              Yashodeep Agro Wholesale Service Agreement
            </h2>
            <p className="text-xs text-gray-600 font-normal leading-relaxed">
              By placing an order, requesting a quote, or using our services, you agree to be bound by these Terms.
            </p>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              1. Services Provided
            </h3>
            <p>
              Yashodeep Agro specializes in the aggregation, grading, and wholesale supply of fresh vegetables, fruits, pulses, and related agricultural produce to commercial entities, including hotels, restaurants, caterers, cloud kitchens, and retail chains in Pune and Mumbai.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              2. Ordering and Minimum Order Quantity (MOQ)
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li>All orders are subject to produce availability and final confirmation by our procurement team.</li>
              <li>We maintain a standard Minimum Order Quantity (MOQ) for wholesale deliveries, typically starting at 10 kg or ₹1,000 per delivery, whichever is applicable. Custom MOQs may apply for specialized or exotic items.</li>
              <li>Orders must be placed at least 12 hours prior to the requested delivery time to ensure proper sourcing, quality checking, and logistics planning.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              3. Pricing and Payment Terms
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li><strong className="text-gray-800">Pricing:</strong> Prices are based on daily APMC market rates and are subject to fluctuation based on seasonality, weather, and market availability. Final prices will be confirmed at the time of order placement.</li>
              <li><strong className="text-gray-800">Payment Terms:</strong> Standard payment terms are Cash on Delivery (COD) or UPI. For established, verified B2B clients, we may offer Net-7 or Net-15 credit terms upon written approval.</li>
              <li>Delayed payments may result in a temporary suspension of supply services until the outstanding balance is cleared.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              4. Delivery and Logistics
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li>We specialize in early morning delivery ("Sakali Taza Mal"), typically between 4:00 AM and 8:00 AM, to ensure your kitchen receives fresh produce before prep hours begin.</li>
              <li>Delivery is restricted to our designated service areas in Pune and Mumbai. Deliveries to remote or out-of-zone locations may incur additional logistics charges, which will be communicated in advance.</li>
              <li><strong className="text-gray-800">Force Majeure:</strong> Yashodeep Agro shall not be held liable for delivery delays or failures caused by events beyond our reasonable control, including but not limited to severe weather, APMC market strikes, transportation disruptions, or natural disasters.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              5. Quality Guarantee and Returns
            </h3>
            <p>
              We guarantee that all produce is hand-picked, quality-checked, and fresh at the time of dispatch from our collection hubs.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li><strong className="text-gray-800">Inspection:</strong> The buyer must inspect the goods upon delivery. Any discrepancies in quantity, quality, or damaged items must be reported to our delivery personnel or customer support within 2 hours of delivery.</li>
              <li>Valid claims will be resolved via replacement in the next delivery cycle or a credit note, at our sole discretion. Claims made after the 2-hour inspection window will not be entertained.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              6. Limitation of Liability
            </h3>
            <p>
              Yashodeep Agro shall not be liable for any indirect, incidental, or consequential damages arising from the use of our produce. This includes, but is not limited to, loss of profits, business interruption, or food spoilage due to improper storage or handling by the buyer after the delivery has been completed and signed for.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              7. Governing Law and Jurisdiction
            </h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms or our services shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              8. Modifications to Terms
            </h3>
            <p>
              We reserve the right to modify or update these Terms at any time without prior notice. Continued use of our website or services after such modifications constitutes your explicit acceptance of the updated Terms.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-4 pt-6 border-t border-gray-200">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              9. Contact Information
            </h3>
            <p className="text-xs text-gray-600">
              For any questions, concerns, or requests regarding these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-[#F8F8F3] p-6 rounded-none text-xs space-y-2 font-medium text-gray-800 border border-gray-200">
              <p className="text-sm font-extrabold text-[#0e382c]">Yashodeep Agro</p>
              <div className="flex items-start gap-2 text-gray-700">
                <MapPin className="w-4 h-4 text-[#0e382c] shrink-0 mt-0.5" />
                <span>Office No. 302, 3rd Floor, Suwas Building, Prabhat Road, Abhiman Society, Kachare Colony, Deccan Gymkhana, Pune, Maharashtra – 411004</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Phone className="w-4 h-4 text-[#0e382c] shrink-0" />
                <span>+91 75592 32799 | +91 75586 91947</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Mail className="w-4 h-4 text-[#0e382c] shrink-0" />
                <a href="mailto:yashodeeptraders99@gmail.com" className="text-[#0e382c] font-bold underline hover:text-[#154d3d]">yashodeeptraders99@gmail.com</a>
              </div>
              <p className="text-[11px] font-semibold text-emerald-800 pt-1">
                FSSAI License No: 21525038002531
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default TermsOfUsePage;
