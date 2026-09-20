import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect } from "react";

const PrivacyPolicyPage = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Yashodeep Agro Pune";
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
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-normal leading-relaxed">
            Welcome to <strong className="text-white">Yashodeep Agro</strong> ("we", "our", or "us"). We are committed to protecting your privacy and ensuring the security of the information you share with us.
          </p>
          <div className="mt-4 text-[11px] font-semibold text-[#d4f268]/90">
            Last Updated: August 24, 2026 | FSSAI License: 21525038002531
          </div>
        </div>
      </section>

      {/* Main Document Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white rounded-none p-6 sm:p-10 md:p-12 border border-gray-200/90 shadow-md space-y-8 text-gray-700 text-xs sm:text-sm leading-relaxed">
          
          <div className="pb-6 border-b border-gray-200">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0e382c] mb-1">
              Yashodeep Agro Commercial Privacy Commitment
            </h2>
            <p className="text-xs text-gray-600 font-normal leading-relaxed">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our B2B wholesale services. By using our website or engaging with our services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              1. Information We Collect
            </h3>
            <p>
              We collect information that you voluntarily provide to us when you request a wholesale quote, contact us, or interact with our website. This may include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li><strong className="text-gray-800">Personal Information:</strong> Name, phone number, and email address.</li>
              <li><strong className="text-gray-800">Business Information:</strong> Business name, business category (e.g., Hotel, Cloud Kitchen, Caterer), delivery address, and estimated daily requirements.</li>
              <li><strong className="text-gray-800">Usage Data:</strong> IP address, browser type, pages visited, and time spent on our website (collected automatically via cookies and analytics tools).</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              2. How We Use Your Information
            </h3>
            <p>
              We use the collected information for the following business purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li>To process and fulfill your wholesale produce orders and delivery schedules.</li>
              <li>To communicate with you regarding your inquiries, custom quotes, and order updates via phone, email, or WhatsApp.</li>
              <li>To improve our website functionality, user experience, and service offerings.</li>
              <li>To comply with legal and regulatory obligations, including FSSAI guidelines.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              3. Information Sharing and Disclosure
            </h3>
            <p className="font-bold text-[#0e382c] bg-emerald-50 p-3 border-l-4 border-l-[#0e382c]">
              We do not sell, trade, or rent your personal or business information to third parties.
            </p>
            <p>We may share your information only in the following circumstances:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li><strong className="text-gray-800">Service Providers:</strong> With trusted third-party vendors who assist us in website hosting, analytics, and communication (e.g., WhatsApp Business API, email services), strictly for operational purposes.</li>
              <li><strong className="text-gray-800">Legal Requirements:</strong> If required to do so by law or in response to valid requests by public authorities (e.g., FSSAI, tax authorities).</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              4. Cookies and Tracking Technologies
            </h3>
            <p>
              We use cookies and similar tracking technologies to monitor activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some parts of our website may not function properly.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              5. Data Security
            </h3>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal and business information from unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the Internet or electronic storage is 100% secure.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              6. Your Rights
            </h3>
            <p>As a business partner or visitor, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 font-normal">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request correction of any inaccurate or incomplete information.</li>
              <li>Request deletion of your data, subject to legal and accounting retention requirements.</li>
            </ul>
            <p className="text-xs text-gray-500 italic">To exercise these rights, please contact us using the information provided below.</p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              7. Third-Party Links
            </h3>
            <p>
              Our website may contain links to third-party websites (e.g., social media platforms). We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              8. Changes to This Privacy Policy
            </h3>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by posting the new policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-4 pt-6 border-t border-gray-200">
            <h3 className="text-base font-extrabold text-[#0e382c]">
              9. Contact Us
            </h3>
            <p className="text-xs text-gray-600">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:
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

export default PrivacyPolicyPage;
