import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { MithilaMandap3DViewer } from '../components/MithilaMandap3DViewer';
import { IMAGES } from '../data/resortData';

export const VenuePage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Cinematic Architectural Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.heroPalace}
            alt="Architectural overview of Mithila Marriage Resort in Saharsa"
            loading="eager"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30101C] via-[#30101C]/65 to-[#19171A]/80" />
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
            <span className="text-white font-semibold">Our Venue</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            An Extraordinary Setting for{' '}
            <span className="italic font-normal text-[#D8B980]">Your Special Day</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Explore our wedding celebration spaces, evening reception stages, sacred mandap courtyards, and interactive 3D pavilion in Saharsa, Bihar.
          </p>

          {/* Floating Liquid Glass Venue Information Dock */}
          <div className="mt-10 liquid-glass-dark p-5 sm:p-6 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 text-xs sm:text-sm">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Celebration Zones
              </span>
              <span className="font-semibold text-white">Mandap, Banquet & Lawn</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Guest Capacity
              </span>
              <span className="font-semibold text-[#F0DEB8]">Contact for Details</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Dimensions & Layout
              </span>
              <span className="font-semibold text-[#F0DEB8]">Contact for Details</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980] block">
                Site Visits
              </span>
              <Link to="/enquiry" className="font-semibold text-[#D8B980] underline">
                Book Personal Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Architectural Mandap Pavilion Section */}
      <section className="py-16 lg:py-24 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
            3D ARCHITECTURAL VISUALIZER
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
            Interactive 3D Mandap & Courtyard
          </h2>
          <p className="mt-3 text-base text-[#756A65]">
            Inspect how our ceremonial lotus mandap sits surrounded by the reflecting courtyard pool and diyas. Use the bottom control dock to test camera angles and lighting atmospheres.
          </p>
        </div>

        <MithilaMandap3DViewer fullScreen />
      </section>

      {/* Alternating Editorial Venue Space Sections */}
      <section className="py-16 lg:py-24 px-5 sm:px-12 max-w-[1320px] mx-auto space-y-24">
        {/* Space 1: Wedding Celebration & Mandap Spaces */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 rounded-[36px] overflow-hidden shadow-xl aspect-[16/10]">
            <ResilientImage
              src={IMAGES.weddingMandap}
              alt="Traditional wedding mandap arrangement at Mithila Marriage Resort"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
              01 · CEREMONIAL SANCTUARY
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Wedding Celebration & Mandap Spaces
            </h2>
            <p className="text-sm sm:text-base text-[#756A65] leading-relaxed">
              Designed to frame the sacred Vedic wedding rituals with grandeur and serenity. Our mandap zone accommodates traditional four-pillar floral canopies, havan kund arrangements, and comfortable family seating with unobstructed sightlines.
            </p>
            <div className="clay-porcelain p-5 text-xs space-y-1.5 text-[#30101C]">
              <p className="font-semibold">Key Highlights:</p>
              <p>· Customizable floral and traditional Mithila mandap styling</p>
              <p>· Clear ceremonial entry path for bridal and groom processions</p>
              <p>· Exact seating capacity: Contact for Details</p>
            </div>
          </div>
        </div>

        {/* Space 2: Evening Reception Spaces */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
            <span className="text-xs uppercase tracking-[0.22em] text-[#63283E] font-semibold">
              02 · GRAND EVENING PAVILION
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Reception Stage & Banquet Lawns
            </h2>
            <p className="text-sm sm:text-base text-[#756A65] leading-relaxed">
              Our reception spaces feature generous stage proportions for couple blessing ceremonies, warm ambient chandelier lighting, and seamless movement between the greeting stage and dining pavilions.
            </p>
            <div className="clay-sand p-5 text-xs space-y-1.5 text-[#30101C]">
              <p className="font-semibold">Key Highlights:</p>
              <p>· Elevated stage backdrop space for bespoke floral installations</p>
              <p>· Dedicated dining and buffet hospitality circulation zones</p>
              <p>· Stage & hall dimensions: Contact for Details</p>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-[36px] overflow-hidden shadow-xl aspect-[16/10] order-1 lg:order-2">
            <ResilientImage
              src={IMAGES.receptionStage}
              alt="Grand evening reception stage and chandelier pavilion"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Venue Specification Table (Claymorphism Cards using Contact for Details for unverified metrics) */}
      <section className="py-20 px-5 sm:px-12 bg-[#F5F0E9]">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
              ARCHITECTURAL SPECIFICATIONS
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Venue Overview & Capacities
            </h2>
            <p className="mt-2 text-sm text-[#756A65]">
              For accurate guest counts, lawn measurements, and custom layout configurations, please consult our resort team directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Grand Celebration Courtyard & Lawn',
                idealFor: 'Baraat Welcome, Open-Air Mandap & Large Receptions',
                capacity: 'Contact for Details',
                dimensions: 'Contact for Details',
                surface: 'clay-ivory',
                icon: 'mandap' as const,
              },
              {
                name: 'Covered Banquet & Stage Hall',
                idealFor: 'Evening Receptions, Ring Ceremonies & Dining',
                capacity: 'Contact for Details',
                dimensions: 'Contact for Details',
                surface: 'clay-rose',
                icon: 'building' as const,
              },
              {
                name: 'On-Site Guest Accommodation Wing',
                idealFor: 'Bridal Suite, Groom Suite & Close Family Stays',
                capacity: 'Contact for Details',
                dimensions: 'Contact for Details',
                surface: 'clay-gold',
                icon: 'bed' as const,
              },
            ].map((spec) => (
              <div key={spec.name} className={`${spec.surface} p-8 space-y-5`}>
                <SculptedClayIcon type={spec.icon} />
                <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                  {spec.name}
                </h3>
                <p className="text-xs text-[#756A65]">{spec.idealFor}</p>
                <div className="pt-4 border-t border-[#30101C]/10 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#756A65]">Guest Capacity:</span>
                    <span className="font-semibold text-[#63283E]">{spec.capacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#756A65]">Area Dimensions:</span>
                    <span className="font-semibold text-[#63283E]">{spec.dimensions}</span>
                  </div>
                </div>
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#30101C] hover:text-[#63283E] pt-2"
                >
                  <span>Request Floor Plan & Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
