
import React from 'react';
import { BUSINESS_CONFIG } from '../lib/constants';
import { TraditionalDivider } from '../components/common/TraditionalDivider';
import { DecorativeLotus } from '../components/common/DecorativeLotus';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 bg-[#FFF3DD] text-[#553322]">

      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F8E7CB] border border-[#C69A45]/40 text-xs font-serif font-bold text-[#7B211F]">
          <DecorativeLotus size={16} color="#7B211F" />
          <span>Get in Touch Directly</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-black text-[#7B211F]">
          Contact Traditional Indian Snacks
        </h1>

        <p className="text-sm sm:text-base text-[#553322]/80 leading-relaxed font-sans">
          Connect directly with Lakshmipathi Raju for custom orders,
          festive bulk bookings, and traditional Andhra Poornalu inquiries.
        </p>
      </div>

      <TraditionalDivider />

      {/* Centered Contact Information */}
      <div className="flex justify-center items-center">

        <div className="w-full max-w-xl">

          <div className="bg-[#7B211F] text-[#FFF3DD] p-6 sm:p-8 rounded-3xl border-2 border-[#C69A45] shadow-xl space-y-4">

            {/* Owner Profile */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-[#5A1715] border border-[#C69A45]/50">
                <DecorativeLotus size={28} color="#C69A45" />
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg text-[#FFF3DD]">
                  {BUSINESS_CONFIG.owner}
                </h3>

                <span className="text-xs text-[#C69A45] uppercase tracking-wider font-semibold">
                  Founder &amp; Master Sweets Chef
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F8E7CB]/90 leading-relaxed">
              "We consider it our personal honor to serve your family
              and celebrations with authentic, unadulterated Andhra
              Poornam Boorelu."
            </p>

            <div className="pt-2 border-t border-[#C69A45]/30 space-y-4 text-xs sm:text-sm">

              {/* WhatsApp */}
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] flex-shrink-0" />

                <div>
                  <span className="text-[11px] text-[#F8E7CB]/70 block">
                    WhatsApp Number:
                  </span>

                  <a
                    href="https://wa.me/919948016716"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#25D366] hover:underline"
                  >
                    {BUSINESS_CONFIG.whatsappNumber}
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C69A45] flex-shrink-0" />

                <div>
                  <span className="text-[11px] text-[#F8E7CB]/70 block">
                    Preparation &amp; Dispatch Hours:
                  </span>

                  <span className="text-[#FFF3DD]">
                    {BUSINESS_CONFIG.operatingHours}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#C69A45] flex-shrink-0" />

                <div>
                  <span className="text-[11px] text-[#F8E7CB]/70 block">
                    Kitchen Location:
                  </span>

                  <span className="text-[#FFF3DD]">
                    Andhra Pradesh, India
                  </span>
                </div>
              </div>

            </div>

            {/* Direct WhatsApp Button */}
            <a
              href="https://wa.me/919948016716"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white font-serif font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Chat with Us on WhatsApp
            </a>

          </div>
        </div>
      </div>

    </div>
  );
};
