import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  ChevronDown,
  ArrowRight,
  Navigation,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { FAQ_ITEMS, IMAGES } from '../data/resortData';
import {
  RESORT_PHONE_DISPLAY,
  RESORT_PHONE_TEL,
  RESORT_WHATSAPP_NUMBER,
} from '../utils/enquiry';

export const ContactPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const directWhatsAppHref = `https://wa.me/${RESORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Mithila Marriage Resort, I would like to connect regarding a celebration or site visit in Saharsa.'
  )}`;

  return (
    <div className="bg-[#FBF8F3]">
      {/* Premium Contact Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.courtyardArch}
            alt="Contact Mithila Marriage Resort Saharsa"
            loading="eager"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30101C] via-[#30101C]/70 to-[#19171A]/85" />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="liquid-glass-dark inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs text-[#F0DEB8] mb-6"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">Contact</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Every Beautiful Celebration Starts with a{' '}
            <span className="italic font-normal text-[#D8B980]">Conversation</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Connect directly with our resort team in Saharsa, Bihar to check wedding dates, discuss celebration arrangements, or schedule a personal site visit.
          </p>
        </div>
      </section>

      {/* Three Large Claymorphism Contact Cards */}
      <section className="py-20 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Call Us */}
          <div className="clay-porcelain clay-hover p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <SculptedClayIcon type="phone" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
                DIRECT VOICE CONCIERGE
              </p>
              <h2 className="font-heading text-3xl font-semibold text-[#30101C]">
                Call Us
              </h2>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Speak directly with our resort management team regarding auspicious date availability and site tour scheduling.
              </p>
              <p className="font-body text-xl font-bold text-[#30101C] pt-1">
                {RESORT_PHONE_DISPLAY}
              </p>
              <p className="text-[11px] text-[#756A65]">
                (Contact number subject to owner confirmation)
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#30101C]/10">
              <a
                href={RESORT_PHONE_TEL}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#30101C] hover:bg-[#63283E] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Resort Now</span>
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp Us */}
          <div className="clay-rose clay-hover p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <SculptedClayIcon type="message" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
                INSTANT MESSAGING
              </p>
              <h2 className="font-heading text-3xl font-semibold text-[#30101C]">
                WhatsApp Us
              </h2>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Send your preferred event dates, celebration category, and guest count directly to our WhatsApp desk for quick guidance.
              </p>
              <p className="font-body text-xl font-bold text-[#128C7E] pt-1">
                {RESORT_PHONE_DISPLAY}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#30101C]/10">
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#128C7E] hover:bg-[#0e7266] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Card 3: Visit Us */}
          <div className="clay-gold clay-hover p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <SculptedClayIcon type="map" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
                PERSONAL VENUE TOUR
              </p>
              <h2 className="font-heading text-3xl font-semibold text-[#30101C]">
                Visit Us
              </h2>
              <p className="text-sm text-[#756A65] leading-relaxed">
                We warmly invite families to visit Mithila Marriage Resort in Saharsa, Bihar to walk through our lawns, mandap courtyard, and suites.
              </p>
              <p className="font-body text-lg font-bold text-[#30101C] pt-1">
                Saharsa, Bihar, India
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#30101C]/10">
              <a
                href="https://maps.google.com/?q=Mithila+Marriage+Resort+Saharsa+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full liquid-glass-gold text-xs sm:text-sm font-semibold"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section with Floating Liquid Glass Location Overlay */}
      <section className="py-12 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="relative rounded-[36px] overflow-hidden border border-[#D8B980]/40 shadow-2xl h-[460px]">
          <iframe
            title="Mithila Marriage Resort Saharsa Map"
            src="https://www.google.com/maps?q=Saharsa,Bihar,India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-6 left-6 right-6 sm:right-auto liquid-glass-strong p-6 sm:p-7 rounded-3xl max-w-md shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#63283E]">
              <MapPin className="w-4 h-4" />
              <span>SAHARSA, BIHAR</span>
            </div>
            <h3 className="font-heading text-2xl font-semibold text-[#30101C] mt-1">
              Mithila Marriage Resort
            </h3>
            <p className="text-xs text-[#756A65] mt-1.5 leading-relaxed">
              Please call or message us on WhatsApp prior to your visit so our resort manager can personally welcome your family and guide you through the spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Claymorphism FAQ Accordion */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
            HELPFUL GUIDANCE
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="clay-porcelain overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-7 py-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-heading text-lg sm:text-xl font-semibold text-[#30101C]">
                    {faq.question}
                  </span>
                  <span className="drop-surface w-9 h-9 flex items-center justify-center text-[#30101C] shrink-0">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-7 pb-6 pt-1 text-sm text-[#756A65] leading-relaxed border-t border-[#30101C]/10">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/enquiry"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full liquid-glass-gold font-semibold text-sm"
          >
            <span>Go to Full Event Enquiry Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
