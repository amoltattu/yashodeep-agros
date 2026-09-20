import SEOHead from "@/components/SEOHead";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import WhoWeServe from "@/components/WhoWeServe";
import CommercialSolutions from "@/components/CommercialSolutions";
import CustomerTestimonials from "@/components/CustomerTestimonials";
import FreshInsights from "@/components/FreshInsights";
import FAQSection from "@/components/FAQSection";
import ServiceAreas from "@/components/ServiceAreas";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#F8F8F3] text-gray-900 font-sans selection:bg-[#d4f268] selection:text-[#0e382c]">
      <SEOHead />
      <Navigation />
      <Hero />
      <TrustedBy />
      <Services />
      <WhoWeServe />
      <CommercialSolutions />
      <CustomerTestimonials />
      <FreshInsights />
      <FAQSection />
      <ServiceAreas />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
