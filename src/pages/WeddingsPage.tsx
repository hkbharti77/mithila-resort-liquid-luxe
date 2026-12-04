import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { EnquiryFormCard } from '../components/EnquiryFormCard';
import { IMAGES, CELEBRATION_JOURNEY_STEPS } from '../data/resortData';

export const WeddingsPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Full-Screen Romantic Wedding Hero */}
      <section className="relative min-h-[82vh] flex items-center pt-32 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.weddingMandap}
            alt="Sacred lotus wedding mandap under starlit sky at Mithila Marriage Resort"
            loading="eager"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30101C] via-[#30101C]/60 to-[#19171A]/75" />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto w-full">
          <nav
            aria-label="Breadcrumb"
            className="liquid-glass-dark inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs text-[#F0DEB8] mb-6"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">Weddings</span>
          </nav>

          <p className="text-xs uppercase tracking-[0.26em] text-[#F0DEB8] font-semibold mb-3">
            SACRED UNION · SAHARSA, BIHAR
          </p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Forever Begins{' '}
            <span className="italic font-normal text-[#D8B980]">Beautifully</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Celebrate your wedding ceremony surrounded by family warmth, golden lotus mandap architecture, and serene courtyard ambience.
          </p>

          <div className="mt-8">
            <a
              href="#wedding-enquiry"
              className="px-8 py-4 rounded-full liquid-glass-gold font-semibold text-sm sm:text-base inline-flex items-center gap-2"
            >
              <span>Plan Your Wedding</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Traditional Ceremony Inspiration & Bento Grid */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
            TIMELESS RITUALS
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
            Every Ritual Honoured with Grace
          </h2>
          <p className="mt-3 text-base text-[#756A65]">
            From Haldi and Mehendi gatherings to the grand Baraat welcome and Varmala, our spaces adapt seamlessly to every chapter of an Indian wedding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 relative rounded-[32px] overflow-hidden min-h-[420px] shadow-xl">
            <ResilientImage
              src={IMAGES.coupleStage}
              alt="Bride and groom in traditional wedding attire on the royal stage at Mithila Marriage Resort"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 inset-x-5 liquid-glass-dark p-6 rounded-3xl">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                Jaimala & Couple Blessing
              </span>
              <h3 className="font-heading text-2xl text-white mt-1">
                Royal Crimson & Gold Stage Setup
              </h3>
              <p className="text-xs text-[#E8DED1]/85 mt-1">
                Carved golden royal seating and fresh rose floral arches with dedicated Mithila Marriage Resort hospitality support.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 relative rounded-[32px] overflow-hidden min-h-[420px] shadow-xl">
            <ResilientImage
              src={IMAGES.eveningLawn}
              alt="Evening wedding lawn with fairy-lit palm trees and red carpeted seating"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 inset-x-5 liquid-glass-dark p-6 rounded-3xl">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                Starlit Celebration Lawn
              </span>
              <h3 className="font-heading text-2xl text-white mt-1">
                Illuminated Palms & Pavilion
              </h3>
              <p className="text-xs text-[#E8DED1]/85 mt-1">
                Spacious red-and-gold carpeted lawn with draped ceremony canopy and comfortable banquet seating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Claymorphism Wedding Service Cards */}
      <section className="py-20 px-5 sm:px-12 bg-[#E8D5D8]/45">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
              CURATED WEDDING SERVICES
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
              Crafted for Your Wedding Day
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="clay-ivory clay-hover p-8 space-y-4">
              <SculptedClayIcon type="mandap" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Bespoke Mandap Styling
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Traditional lotus pillars, fresh jasmine and rose garlands, and soft warm lighting designed around your family customs.
              </p>
            </div>

            <div className="clay-rose clay-hover p-8 space-y-4">
              <SculptedClayIcon type="bed" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Bridal & Family Suites
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Private, calm dressing and resting rooms on-site so the bride, groom, and elders can prepare and relax comfortably.
              </p>
            </div>

            <div className="clay-gold clay-hover p-8 space-y-4">
              <SculptedClayIcon type="flower" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Festive Dining & Hospitality
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Dedicated dining pavilion arrangements and courteous support for your wedding feast and family rituals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Step Wedding Enquiry Process */}
      <section className="py-20 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C] mb-10 text-center">
          How to Plan Your Wedding With Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CELEBRATION_JOURNEY_STEPS.map((s) => (
            <div key={s.step} className="clay-porcelain p-7 space-y-3">
              <span className="font-heading text-2xl font-bold text-[#63283E]">
                {s.step}
              </span>
              <h3 className="font-body text-lg font-semibold text-[#30101C]">
                {s.title}
              </h3>
              <p className="text-xs text-[#756A65] leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Liquid Glass Wedding Enquiry Form */}
      <section id="wedding-enquiry" className="py-20 px-5 sm:px-12 bg-[#30101C]">
        <div className="max-w-3xl mx-auto">
          <EnquiryFormCard
            heading="Plan Your Wedding at Mithila Marriage Resort"
            subheading="Share your auspicious wedding dates below to connect with our team on WhatsApp."
          />
        </div>
      </section>
    </div>
  );
};
