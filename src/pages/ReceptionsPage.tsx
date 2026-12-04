import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { IMAGES, GALLERY_ITEMS } from '../data/resortData';

export const ReceptionsPage: React.FC = () => {
  const eveningPhotos = GALLERY_ITEMS.filter(
    (g) => g.category === 'Receptions' || g.category === 'Evening Views' || g.category === 'Decorations'
  );
  const [idx, setIdx] = useState(0);

  return (
    <div className="bg-[#19171A] text-[#FBF8F3]">
      {/* Evening Reception Hero (Darker Black Cherry & Champagne Gold Aesthetic) */}
      <section className="relative min-h-[82vh] flex items-center pt-32 pb-20 px-5 sm:px-12 bg-[#30101C] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.receptionStage}
            alt="Evening wedding reception grand stage and crystal chandeliers at Mithila Marriage Resort"
            loading="eager"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19171A] via-[#30101C]/65 to-[#19171A]/85" />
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
            <span className="text-white font-semibold">Receptions</span>
          </nav>

          <p className="text-xs uppercase tracking-[0.26em] text-[#D8B980] font-semibold mb-3">
            EVENING GRANDEUR · SAHARSA
          </p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl text-white">
            An Evening to{' '}
            <span className="italic font-normal text-[#D8B980]">Remember Forever</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Host an opulent evening reception illuminated by crystal chandeliers, warm architectural lighting, and bespoke floral stage artistry.
          </p>

          <div className="mt-8">
            <Link
              to="/enquiry"
              className="px-8 py-4 rounded-full liquid-glass-gold font-semibold text-sm sm:text-base inline-flex items-center gap-2"
            >
              <span>Enquire About Your Reception</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Floating Dark Liquid Glass Information Panel */}
          <div className="mt-12 liquid-glass-dark p-6 rounded-3xl grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Stage Design
              </span>
              <span className="text-sm font-semibold text-white">
                Custom Floral & Chandelier Backdrops
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Guest Seating
              </span>
              <span className="text-sm font-semibold text-white">
                Spacious Lounge & Banquet Arrangements
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Evening Ambience
              </span>
              <span className="text-sm font-semibold text-white">
                Warm Golden Uplighting & Candlelight
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stage Decoration & Guest Seating Showcase */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#D8B980] font-semibold">
              STAGE & SEATING HARMONY
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-white leading-[1.12]">
              Designed for Grand Introductions & Warm Conversations
            </h2>
            <p className="text-base text-[#E8DED1]/80 leading-relaxed">
              An evening reception brings together extended family, friends, and honoured guests to bless the newlyweds. Our reception hall and lawn feature an elevated focal stage with generous portrait lighting and smooth guest flow.
            </p>
            <p className="text-base text-[#E8DED1]/80 leading-relaxed">
              Whether you envision a regal velvet burgundy and champagne gold floral arch or a contemporary crystal-lit lounge, our team tailors the space to your aesthetic.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-[36px] overflow-hidden border border-[#D8B980]/35 shadow-2xl aspect-[4/3]">
            <ResilientImage
              src={IMAGES.banquetTable}
              alt="Evening reception banquet table styling with candlelight and roses"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Sculpted Hospitality Cards on Warm Porcelain Contrast Section */}
      <section className="py-20 px-5 sm:px-12 bg-[#30101C]">
        <div className="max-w-[1320px] mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white mb-12">
            Reception Hospitality Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[#19171A]">
            <div className="clay-porcelain p-8 space-y-4">
              <SculptedClayIcon type="sparkles" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Signature Stage Showcase
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Elevated couple stage designed for effortless family blessings and editorial wedding photography.
              </p>
            </div>
            <div className="clay-gold p-8 space-y-4">
              <SculptedClayIcon type="users" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Comfortable Guest Seating
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Thoughtfully arranged seating clusters so elders and guests can converse comfortably throughout the evening.
              </p>
            </div>
            <div className="clay-rose p-8 space-y-4">
              <SculptedClayIcon type="heart" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                Evening Dining Flow
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                Well-organized dining and hospitality zones that ensure smooth service for every guest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Large Evening Photography Gallery with Dropmorphism Controls */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="flex items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#D8B980] font-semibold mb-2">
              EVENING ATMOSPHERE
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white">
              Reception Gallery Showcase
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setIdx((prev) => (prev - 1 + eveningPhotos.length) % eveningPhotos.length)
              }
              aria-label="Previous reception photo"
              className="drop-surface w-11 h-11 flex items-center justify-center text-[#30101C] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev + 1) % eveningPhotos.length)}
              aria-label="Next reception photo"
              className="drop-surface w-11 h-11 flex items-center justify-center text-[#30101C] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative rounded-[36px] overflow-hidden aspect-[16/9] max-h-[540px] border border-[#D8B980]/30">
          <ResilientImage
            src={eveningPhotos[idx].image}
            alt={eveningPhotos[idx].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 sm:right-auto liquid-glass-dark p-6 rounded-3xl max-w-lg">
            <span className="text-xs uppercase tracking-wider text-[#D8B980]">
              {eveningPhotos[idx].category}
            </span>
            <h3 className="font-heading text-2xl text-white mt-1">
              {eveningPhotos[idx].title}
            </h3>
            <p className="text-xs text-[#E8DED1]/85 mt-1">{eveningPhotos[idx].caption}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
