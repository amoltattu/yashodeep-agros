import { Button } from "@/components/ui/button";
import { MessageSquare, PhoneCall } from "lucide-react";

const FinalCTA = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro,%20I%20want%20to%20order%20fresh%20produce%20for%20my%20business.", "_blank");
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#0e382c] rounded-3xl p-10 sm:p-16 text-center text-white shadow-xl max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6">
            Need Fresh Produce for <br className="hidden sm:block" />
            <span className="text-[#d4f268]">Your Business?</span>
          </h2>

          <p className="text-lg sm:text-xl text-gray-200 font-medium max-w-xl mx-auto mb-10">
            Tell us what your kitchen needs. We'll help you source it with daily morning delivery across Pune.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto rounded-full bg-[#d4f268] text-[#0e382c] hover:bg-white px-8 py-6 text-base font-extrabold shadow-md gap-2"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>Order on WhatsApp</span>
            </Button>
            <a href="tel:7559232799" className="w-full sm:w-auto">
              <Button
                variant="outline"
                className="w-full rounded-full border-gray-400 text-white hover:bg-white/10 px-8 py-6 text-base font-bold gap-2"
              >
                <PhoneCall className="w-5 h-5 text-[#d4f268]" />
                <span>Call +91 7559232799</span>
              </Button>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
