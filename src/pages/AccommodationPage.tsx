import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { IMAGES } from '../data/resortData';

export const AccommodationPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Guest Accommodation Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.guestSuite}
            alt="Guest accommodation suite at Mithila Marriage Resort in Saharsa"
            loading="eager"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30101C] via-[#30101C]/65 to-[#19171A]/85" />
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
            <span className="text-white font-semibold">Accommodation</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            A Beautiful Stay for Your{' '}
            <span className="italic font-normal text-[#D8B980]">Beautiful Occasion</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Calm, restful on-site guest accommodation designed for wedding families, bridal preparation, and visiting loved ones in Saharsa, Bihar.
          </p>
        </div>
      </section>

      {/* Editorial Accommodation Introduction & Large Room Photography */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <div className="rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3]">
              <ResilientImage
                src={IMAGES.guestSuite}
                alt="Boutique guest suite interior at Mithila Marriage Resort"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Glass Room Information Panel */}
            <div className="liquid-glass-strong p-6 rounded-3xl max-w-sm sm:absolute -bottom-6 right-6 mt-4 sm:mt-0 shadow-xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#63283E] font-semibold">
                ON-SITE HOSPITALITY
              </p>
              <p className="font-heading text-xl font-semibold text-[#30101C] mt-1">
                Convenient Stay Steps Away from the Mandap
              </p>
              <p className="text-xs text-[#756A65] mt-1.5">
                Room availability and allocation are coordinated directly with event bookings.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold">
              RESTFUL SANCTUARY
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C] leading-[1.12]">
              Designed for Family Comfort & Bridal Preparation
            </h2>
            <p className="text-base text-[#756A65] leading-relaxed">
              Multi-day Indian weddings require peaceful spaces where the bride, groom, elders, and out-of-town relatives can rest and dress between ceremonies without travelling across town.
            </p>
            <p className="text-base text-[#756A65] leading-relaxed">
              Our guest rooms feature soft porcelain tones, warm lighting, and thoughtful privacy right within the resort premises.
            </p>
            <div className="pt-2">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full liquid-glass-gold text-sm font-semibold"
              >
                <span>Enquire About Room Availability</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Room & Stay Arrangement Cards (No Invented Room Rates or Counts) */}
      <section className="py-20 px-5 sm:px-12 bg-[#F5F0E9]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
              ACCOMMODATION ARRANGEMENTS
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Stay Options for Celebration Hosts
            </h2>
            <p className="mt-2 text-sm text-[#756A65]">
              Specific room counts, configurations, and tariff packages are shared directly during your wedding or event consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Bridal & Groom Preparation Suites',
                desc: 'Dedicated private rooms for ceremonial dressing, jewellery styling, portraits, and quiet moments before entering the mandap or reception stage.',
                details: 'Contact for Details',
                surface: 'clay-rose',
                icon: 'sparkles' as const,
              },
              {
                title: 'Family & Elder Guest Rooms',
                desc: 'Comfortable on-site resting rooms allowing parents, grandparents, and close family members to stay close to every ceremony.',
                details: 'Contact for Details',
                surface: 'clay-ivory',
                icon: 'bed' as const,
              },
              {
                title: 'Full Event Stay Coordination',
                desc: 'Integrated venue + accommodation packages tailored around multi-day wedding schedules andbaraat hospitality.',
                details: 'Contact for Details',
                surface: 'clay-gold',
                icon: 'heart' as const,
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`${item.surface} clay-hover p-8 flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <SculptedClayIcon type={item.icon} />
                  <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#756A65] leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#30101C]/10 flex items-center justify-between text-xs">
                  <span className="text-[#756A65]">Availability & Tariff:</span>
                  <Link to="/enquiry" className="font-semibold text-[#63283E] hover:underline">
                    {item.details} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
