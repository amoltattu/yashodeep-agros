import { Button } from "@/components/ui/button";
import { Calendar, AlertCircle, ArrowRight } from "lucide-react";

const OrderingNotice = () => {
  const handleAdvanceOrder = () => {
    window.open("https://wa.me/917559232799?text=Hello%20Yashodeep%20Agro,%20I%20want%20to%20place%20my%20Saturday%20kitchen%20produce%20order%20in%20advance.", "_blank");
  };

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#F8F8F3] rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0 mt-1">
              <Calendar className="w-6 h-6" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Weekly Schedule Notice</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0e382c]">
                Planning Your Saturday Kitchen? Place Your Order on Friday.
              </h3>
              <p className="text-sm text-gray-600 font-medium mt-1">
                Our Saturday weekly-off schedule means we recommend placing your Saturday requirement in advance on Friday to guarantee early dispatch.
              </p>
            </div>
          </div>

          <Button
            onClick={handleAdvanceOrder}
            className="rounded-full bg-[#0e382c] hover:bg-[#154d3d] text-[#d4f268] px-6 py-5 text-sm font-bold shrink-0 gap-2"
          >
            <span>Order in Advance</span>
            <ArrowRight className="w-4 h-4" />
          </Button>

        </div>

      </div>
    </section>
  );
};

export default OrderingNotice;
