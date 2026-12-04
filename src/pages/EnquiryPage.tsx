import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, PhoneCall, MapPin, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { EnquiryFormCard } from '../components/EnquiryFormCard';
import { IMAGES } from '../data/resortData';
import { RESORT_PHONE_DISPLAY, RESORT_PHONE_TEL } from '../utils/enquiry';

export const EnquiryPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Top Hero Header */}
      <section className="relative pt-36 pb-16 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="max-w-[1320px] mx-auto relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="liquid-glass-dark inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs text-[#F0DEB8] mb-6"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">Event Enquiry</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Let&apos;s Make Your{' '}
            <span className="italic font-normal text-[#D8B980]">Celebration Beautiful</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Complete the enquiry details below to generate an instant, formatted WhatsApp inquiry directly to the Mithila Marriage Resort concierge team in Saharsa.
          </p>
        </div>
      </section>

      {/* Split-Screen Enquiry Experience */}
      <section className="py-16 lg:py-24 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Cinematic Wedding Photography + Floating Glass Contact Card + Decorative Droplet */}
          <div className="lg:col-span-5 space-y-8 relative">
            <div className="relative rounded-[36px] overflow-hidden shadow-2xl aspect-[3/4] border border-[#D8B980]/40">
              <ResilientImage
                src={IMAGES.weddingMandap}
                alt="Sacred wedding ceremony at Mithila Marriage Resort"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/90 via-[#19171A]/25 to-transparent" />

              {/* Subtle Decorative Dropmorphism Element */}
              <div
                className="drop-organic w-14 h-14 absolute top-5 right-5 flex items-center justify-center text-[#30101C]"
                aria-hidden="true"
              >
                <Sparkles className="w-5 h-5" />
              </div>

              {/* Floating Liquid Glass Contact Card inside Photograph */}
              <div className="absolute bottom-5 inset-x-5 liquid-glass-dark p-6 rounded-3xl space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] font-semibold">
                  MITHILA MARRIAGE RESORT
                </p>
                <h2 className="font-heading text-2xl text-white">
                  Personal Celebration Consultation
                </h2>
                <div className="space-y-1.5 text-xs text-[#E8DED1]/90">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D8B980]" />
                    <span>Saharsa, Bihar, India</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <PhoneCall className="w-3.5 h-3.5 text-[#D8B980]" />
                    <a href={RESORT_PHONE_TEL} className="hover:underline font-medium">
                      {RESORT_PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Clear Booking Policy Notice */}
            <div className="clay-porcelain p-6 space-y-2 text-xs text-[#756A65]">
              <div className="flex items-center gap-2 text-[#30101C] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#63283E]" />
                <span>Important Enquiry Note</span>
              </div>
              <p className="leading-relaxed">
                This enquiry form generates a structured WhatsApp click-to-chat message for your convenience. It does not constitute an automatic booking confirmation. All event dates, space allocations, and arrangements are confirmed directly by the Mithila Marriage Resort team.
              </p>
            </div>
          </div>

          {/* Right Side: Full Detailed Liquid Glass + Claymorphism Form */}
          <div className="lg:col-span-7">
            <EnquiryFormCard
              fullDetailed
              heading="Share Your Celebration Requirements"
              subheading="Fill in your preferred date, guest count, and accommodation needs to start your WhatsApp consultation."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
