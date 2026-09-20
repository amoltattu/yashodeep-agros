import { Button } from "@/components/ui/button";
import { Gift, ArrowRight } from "lucide-react";

const PromotionalOffer = () => {
  const handleOrderNow = () => {
    window.open("https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro,%20I%20want%20to%20claim%20the%202KG%20Staff%20Vegetable%20FREE%20offer%20on%20my%20order%20above%20Rs.2000.", "_blank");
  };

  return (
    <section className="py-16 bg-[#d4f268] border-y border-[#bada3d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#0e382c] rounded-3xl p-8 sm:p-12 text-white shadow-xl max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          
          {/* Left Side: Offer Headlines */}
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-[#d4f268] text-[#0e382c] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Gift className="w-4 h-4" />
              <span>Special Commercial B2B Offer</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Order More. <span className="text-[#d4f268]">Get More.</span>
            </h2>

            <div className="pt-2">
              <p className="text-xl sm:text-2xl font-bold text-gray-200">
                ₹2,000+ Purchase → <span className="text-[#d4f268] underline decoration-4">2 KG STAFF VEGETABLE FREE</span>
              </p>
              <p className="text-sm text-gray-300 font-medium mt-2">
                Exclusive promotional reward for hotel and restaurant partners across Pune.
              </p>
            </div>
          </div>

          {/* Right Side: CTA */}
          <div className="flex flex-col items-center md:items-end shrink-0">
            <Button
              onClick={handleOrderNow}
              className="rounded-full bg-[#d4f268] text-[#0e382c] hover:bg-white px-8 py-6 text-base font-extrabold shadow-lg gap-2"
            >
              <span>Order Now</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <span className="text-[11px] text-gray-400 font-semibold mt-3">
              *Terms & conditions apply.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PromotionalOffer;
