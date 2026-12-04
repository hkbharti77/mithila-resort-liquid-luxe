import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { IMAGES } from '../data/resortData';

export const FacilitiesPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.courtyardArch}
            alt="Mithila Marriage Resort architectural facilities in Saharsa"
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
            <span className="text-white font-semibold">Facilities</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Beautiful Experiences Begin with{' '}
            <span className="italic font-normal text-[#D8B980]">Thoughtful Details</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Explore the sculpted spaces, guest amenities, and operational support designed for seamless celebrations at Mithila Marriage Resort.
          </p>
        </div>
      </section>

      {/* Large Sculpted Porcelain Claymorphism Bento Grid */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Wedding & Event Spaces (7 cols) */}
          <div className="md:col-span-7 clay-porcelain clay-hover p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <SculptedClayIcon type="mandap" />
                <span className="liquid-glass-strong px-4 py-1.5 rounded-full text-xs font-semibold text-[#63283E]">
                  Core Venue Facility
                </span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-[#30101C]">
                Wedding & Event Celebration Spaces
              </h2>
              <p className="text-sm sm:text-base text-[#756A65] leading-relaxed">
                Dedicated zones for sacred wedding mandaps, grand reception stages, and social gatherings. Arranged to support both open-air evening celebrations and covered banquet functions.
              </p>
            </div>
            <div className="mt-8 rounded-3xl overflow-hidden aspect-[16/9]">
              <ResilientImage
                src={IMAGES.heroPalace}
                alt="Grand wedding and event courtyard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Card 2: Guest Accommodation (5 cols) */}
          <div className="md:col-span-5 clay-rose clay-hover p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <SculptedClayIcon type="bed" />
                <span className="liquid-glass-strong px-4 py-1.5 rounded-full text-xs font-semibold text-[#63283E]">
                  On-Site Comfort
                </span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-[#30101C]">
                Guest Accommodation
              </h2>
              <p className="text-sm sm:text-base text-[#756A65] leading-relaxed">
                Private rooms and suites within the resort premises so family members and the bridal party can rest and prepare in comfort.
              </p>
            </div>
            <div className="mt-8 rounded-3xl overflow-hidden aspect-[4/3]">
              <ResilientImage
                src={IMAGES.guestSuite}
                alt="Guest accommodation room"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Card 3: Parking (4 cols) */}
          <div className="md:col-span-4 clay-sand clay-hover p-8 space-y-4">
            <SculptedClayIcon type="car" />
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              Guest Parking Arrangements
            </h2>
            <p className="text-sm text-[#756A65] leading-relaxed">
              Organized arrival and parking space for guest vehicles and wedding processions in Saharsa. Contact our team for capacity details.
            </p>
          </div>

          {/* Card 4: Decoration Arrangements (4 cols) */}
          <div className="md:col-span-4 clay-gold clay-hover p-8 space-y-4">
            <SculptedClayIcon type="flower" />
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              Decoration Arrangements
            </h2>
            <p className="text-sm text-[#756A65] leading-relaxed">
              Customizable floral arches, traditional lotus mandap canopies, entrance gates, and warm architectural lighting tailored to your event theme.
            </p>
          </div>

          {/* Card 5: Guest Seating & Hospitality (4 cols) */}
          <div className="md:col-span-4 clay-ivory clay-hover p-8 space-y-4">
            <SculptedClayIcon type="users" />
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              Seating & Hospitality Services
            </h2>
            <p className="text-sm text-[#756A65] leading-relaxed">
              Flexible banquet and ceremonial seating plans designed for comfort, clear stage visibility, and attentive family hospitality.
            </p>
          </div>
        </div>

        {/* Bottom Enquiry CTA */}
        <div className="mt-16 clay-porcelain p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
              PERSONAL SITE TOUR · SAHARSA
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[#30101C] mt-1">
              Inspect Our Facilities in Person
            </h3>
            <p className="text-sm text-[#756A65] mt-1">
              Have specific questions about power backup, catering zones, or seating counts? Connect directly with our resort management.
            </p>
          </div>
          <Link
            to="/enquiry"
            className="px-8 py-4 rounded-full liquid-glass-gold font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>Enquire for Facility Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
