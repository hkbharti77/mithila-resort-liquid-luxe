import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  PhoneCall,
  MessageCircle,
  Sparkles,
  Navigation,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { EnquiryFormCard } from '../components/EnquiryFormCard';
import { MithilaMandap3DViewer } from '../components/MithilaMandap3DViewer';
import {
  IMAGES,
  EXPERIENCE_CARDS,
  CELEBRATION_JOURNEY_STEPS,
  GALLERY_ITEMS,
} from '../data/resortData';
import {
  RESORT_PHONE_DISPLAY,
  RESORT_PHONE_TEL,
  RESORT_WHATSAPP_NUMBER,
} from '../utils/enquiry';

export const HomePage: React.FC = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const featuredPhotos = GALLERY_ITEMS.slice(0, 5);

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % featuredPhotos.length);
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + featuredPhotos.length) % featuredPhotos.length);
  };

  const directWhatsAppHref = `https://wa.me/${RESORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Mithila Marriage Resort, I would like to enquire about hosting a celebration in Saharsa, Bihar.'
  )}`;

  return (
    <div className="bg-[#FBF8F3]">
      {/* SECTION 01 — Cinematic Liquid Glass Hero */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-10 px-4 sm:px-10 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        {/* Background Photography with Measured Contrast Scrim */}
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.heroPalace}
            alt="Mithila Marriage Resort twilight courtyard and royal wedding pavilion in Saharsa, Bihar"
            loading="eager"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19171A] via-[#30101C]/65 to-[#19171A]/75" />
        </div>

        {/* Center Editorial Hero Content */}
        <div className="relative z-10 max-w-[1320px] mx-auto w-full my-auto py-16 md:py-24">
          <div className="max-w-4xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F0DEB8] font-medium mb-5">
              A CELEBRATION OF LOVE AND TRADITION
            </p>
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[84px] font-semibold leading-[1.06] tracking-tight text-white">
              Your Moments.
              <span className="block italic font-normal text-[#D8B980] mt-1">
                Our Beautiful Setting.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-[#F5F0E9]/90 max-w-2xl leading-relaxed">
              Discover a beautiful setting for weddings, meaningful celebrations and unforgettable memories in Saharsa, Bihar.
            </p>

            {/* Primary & Secondary Liquid Glass Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/enquiry"
                className="px-8 py-4 rounded-full liquid-glass-gold font-semibold text-sm sm:text-base inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <span>Plan Your Celebration</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/venue"
                className="px-8 py-4 rounded-full liquid-glass-dark font-semibold text-sm sm:text-base text-[#FBF8F3] hover:bg-white/15 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Explore the Resort</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Dock + Floating Dropmorphism Scroll Indicator */}
        <div className="relative z-10 max-w-[1320px] mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Horizontal Liquid Glass Information Dock */}
          <div className="liquid-glass-dark w-full md:w-auto px-6 sm:px-10 py-4 rounded-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-xs sm:text-sm">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                01. Ceremonies
              </span>
              <span className="font-medium text-[#FBF8F3]">Wedding Celebrations</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                02. Experience
              </span>
              <span className="font-medium text-[#FBF8F3]">Guest Hospitality</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                03. Concierge
              </span>
              <Link to="/enquiry" className="font-medium text-[#F0DEB8] hover:underline">
                Event Enquiries
              </Link>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                04. Location
              </span>
              <span className="font-medium text-[#FBF8F3]">Saharsa, Bihar</span>
            </div>
          </div>

          {/* Floating Dropmorphism Scroll Indicator positioned cleanly beside the dock */}
          <a
            href="#mithila-experience"
            aria-label="Scroll to The Mithila Experience section"
            className="drop-surface w-12 h-12 flex items-center justify-center text-[#30101C] shrink-0 lg:mr-20"
          >
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* SECTION 02 — Editorial Introduction */}
      <section
        id="mithila-experience"
        className="py-20 lg:py-32 px-5 sm:px-12 max-w-[1320px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Architectural Resort Photograph with Overlapping Liquid Glass Card & Dropmorphism Droplet */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-[36px] overflow-hidden shadow-[0_24px_60px_rgba(48,16,28,0.14)] border border-[#D8B980]/30 aspect-[4/3]">
              <ResilientImage
                src={IMAGES.courtyardArch}
                alt="Mithila Marriage Resort carved sandstone archway and lotus courtyard in Saharsa"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Subtle Decorative Floating Glass Droplet */}
            <div
              className="hidden sm:flex drop-organic w-16 h-16 absolute -top-6 -left-6 items-center justify-center text-[#63283E]"
              aria-hidden="true"
            >
              <Sparkles className="w-6 h-6" />
            </div>

            {/* Overlapping Liquid Glass Card */}
            <div className="liquid-glass-strong p-6 sm:p-7 rounded-3xl max-w-xs sm:absolute -bottom-8 right-6 mt-4 sm:mt-0 shadow-2xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#63283E] font-semibold">
                CULTURAL GRACE · SAHARSA
              </p>
              <p className="font-heading text-xl font-semibold text-[#30101C] mt-1">
                Rooted in Mithila Warmth & Timeless Aesthetics
              </p>
              <p className="text-xs text-[#756A65] mt-2 leading-relaxed">
                Thoughtfully designed spaces where sacred wedding rituals meet serene contemporary comfort.
              </p>
            </div>
          </div>

          {/* Right: Editorial Prose */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold">
              THE MITHILA EXPERIENCE
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C] leading-[1.12] tracking-tight">
              A Beautiful Place for Life&apos;s{' '}
              <span className="italic font-normal text-[#63283E]">Beautiful Moments</span>
            </h2>
            <p className="text-base text-[#756A65] leading-relaxed">
              In Mithila culture, a marriage is more than an event—it is a sacred union of families celebrated with heartfelt hospitality, artistry, and grace. Mithila Marriage Resort in Saharsa offers an architectural sanctuary crafted specifically for milestone celebrations.
            </p>
            <p className="text-base text-[#756A65] leading-relaxed">
              From open-air mandap courtyards and grand reception lawns to tranquil guest accommodation, every corner of our resort balances traditional warmth with modern luxury.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#63283E] hover:bg-[#30101C] text-[#FBF8F3] text-sm font-semibold transition-colors shadow-md"
              >
                <span>Explore Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — Claymorphism Experience Cards */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 bg-[#F5F0E9]/60">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-3">
              SCULPTED HOSPITALITY
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C] leading-[1.12]">
              Designed Around Your Celebration
            </h2>
            <p className="mt-4 text-base text-[#756A65]">
              Six essential pillars of hospitality crafted to make every wedding, reception, and family gathering effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCE_CARDS.map((card) => (
              <div
                key={card.id}
                className={`${card.surface} clay-hover p-8 flex flex-col justify-between min-h-[290px]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <SculptedClayIcon type={card.iconType} />
                    <Link
                      to={card.link}
                      aria-label={`Explore ${card.title}`}
                      className="drop-surface w-11 h-11 flex items-center justify-center text-[#30101C]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <h3 className="font-body text-xl sm:text-2xl font-semibold text-[#30101C]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#756A65] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="pt-6 mt-4 border-t border-[#30101C]/10 flex items-center justify-between text-xs font-semibold text-[#63283E]">
                  <Link to={card.link} className="hover:underline">
                    Discover Details
                  </Link>
                  <span>Saharsa · Confirmed Service</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — Immersive Venue Bento Grid */}
      <section className="py-20 lg:py-32 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-3">
              ARCHITECTURAL SPACES
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C] leading-[1.12]">
              Discover Spaces Made for Memories
            </h2>
          </div>
          <Link
            to="/venue"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#63283E] hover:text-[#30101C]"
          >
            <span>Explore Full Venue Architecture</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Wedding Venue (7 cols) */}
          <Link
            to="/weddings"
            className="md:col-span-7 group relative rounded-[32px] overflow-hidden min-h-[360px] sm:min-h-[420px] shadow-lg block"
          >
            <ResilientImage
              src={IMAGES.heroPalace}
              alt="Grand wedding venue courtyard at Mithila Marriage Resort"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 inset-x-5 liquid-glass-dark p-5 sm:p-6 rounded-3xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                  01 · Sacred Union
                </span>
                <h3 className="font-heading text-2xl text-white mt-0.5">
                  Grand Wedding Venue & Courtyard
                </h3>
                <p className="text-xs text-[#E8DED1]/80 mt-1">
                  Expansive celebratory grounds for vibrant baraat welcomes and ceremonial gatherings.
                </p>
              </div>
              <span className="drop-surface w-10 h-10 flex items-center justify-center text-[#30101C] shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Card 2: Reception Space (5 cols) */}
          <Link
            to="/receptions"
            className="md:col-span-5 group relative rounded-[32px] overflow-hidden min-h-[360px] sm:min-h-[420px] shadow-lg block"
          >
            <ResilientImage
              src={IMAGES.receptionStage}
              alt="Evening reception stage and crystal chandelier hall"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 inset-x-5 liquid-glass-dark p-5 sm:p-6 rounded-3xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                  02 · Evening Glamour
                </span>
                <h3 className="font-heading text-2xl text-white mt-0.5">
                  Reception Stage & Banquet
                </h3>
                <p className="text-xs text-[#E8DED1]/80 mt-1">
                  Crystal-lit evening celebration halls for grand couple receptions.
                </p>
              </div>
              <span className="drop-surface w-10 h-10 flex items-center justify-center text-[#30101C] shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Card 3: Couple Stage & Vedic Rituals (4 cols) */}
          <Link
            to="/weddings"
            className="md:col-span-4 group relative rounded-[32px] overflow-hidden min-h-[340px] shadow-lg block"
          >
            <ResilientImage
              src={IMAGES.coupleStage}
              alt="Bride and groom in traditional wedding attire on the royal stage at Mithila Marriage Resort"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-4 liquid-glass-dark p-4 sm:p-5 rounded-3xl">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                03 · Jaimala & Blessings
              </span>
              <h3 className="font-heading text-xl text-white mt-0.5">
                Royal Couple Stage & Sofas
              </h3>
            </div>
          </Link>

          {/* Card 4: Palace Entrance & Guest Rooms (4 cols) */}
          <Link
            to="/rooms"
            className="md:col-span-4 group relative rounded-[32px] overflow-hidden min-h-[340px] shadow-lg block"
          >
            <ResilientImage
              src={IMAGES.courtyardArch}
              alt="Illuminated palace building and floral rose entrance arch at Mithila Marriage Resort"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-4 liquid-glass-dark p-4 sm:p-5 rounded-3xl">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                04 · Palace Architecture
              </span>
              <h3 className="font-heading text-xl text-white mt-0.5">
                Palace Wing & Guest Stay
              </h3>
            </div>
          </Link>

          {/* Card 5: Dining Pavilion & Evening Lawn (4 cols) */}
          <Link
            to="/facilities"
            className="md:col-span-4 group relative rounded-[32px] overflow-hidden min-h-[340px] shadow-lg block"
          >
            <ResilientImage
              src={IMAGES.banquetTable}
              alt="Covered dining pavilion and wedding banquet gathering at Mithila Marriage Resort"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-4 liquid-glass-dark p-4 sm:p-5 rounded-3xl">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8B980]">
                05 · Festive Banquet
              </span>
              <h3 className="font-heading text-xl text-white mt-0.5">
                Covered Dining & Lawn
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* INTERACTIVE 3D ROYAL MANDAP ARCHITECTURAL SHOWCASE */}
      <section className="py-16 lg:py-24 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#D8B980] font-semibold mb-2">
                SPATIAL PAVILION PREVIEW · THREE.JS 3D
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-white leading-[1.12]">
                Explore Our Royal Lotus Mandap in{' '}
                <span className="italic font-normal text-[#D8B980]">Interactive 3D</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#E8DED1]/85">
                Orbit around our 10-part sculptural wedding mandap pavilion, switch between Twilight, Golden Hour, and Starlit Reception lighting moods, or inspect the sacred altar vista.
              </p>
            </div>
            <Link
              to="/venue"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass-gold text-xs sm:text-sm font-semibold w-fit whitespace-nowrap"
            >
              <span>Full Venue Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <MithilaMandap3DViewer />
        </div>
      </section>

      {/* SECTION 05 — Celebration Journey (Four-Step Claymorphism Process) */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-3">
            SEAMLESS PLANNING
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
            Your Celebration Journey
          </h2>
          <p className="mt-3 text-base text-[#756A65]">
            A personal, transparent four-step process from your first conversation to the grand celebration day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {CELEBRATION_JOURNEY_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="clay-porcelain clay-hover p-7 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="clay-icon-box px-4 py-2 font-heading text-xl font-bold text-[#63283E]">
                    {item.step}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#756A65]">
                    Step {idx + 1} of 4
                  </span>
                </div>
                <h3 className="font-body text-xl font-semibold text-[#30101C]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#756A65] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#30101C]/10 text-xs font-semibold text-[#63283E]">
                Mithila Resort Concierge
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 06 — Featured Wedding Photography Carousel */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 bg-[#19171A] text-[#FBF8F3] overflow-hidden">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#D8B980] font-semibold mb-3">
                CURATED PORTFOLIO
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-white">
                Love, Captured Beautifully
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous featured photograph"
                className="drop-surface w-12 h-12 flex items-center justify-center text-[#30101C] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next featured photograph"
                className="drop-surface w-12 h-12 flex items-center justify-center text-[#30101C] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative rounded-[36px] overflow-hidden aspect-[16/9] max-h-[600px] w-full border border-[#D8B980]/30 shadow-2xl">
            <ResilientImage
              src={featuredPhotos[carouselIndex].image}
              alt={featuredPhotos[carouselIndex].title}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/90 via-transparent to-transparent" />

            <div className="absolute bottom-6 inset-x-6 sm:inset-x-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="liquid-glass-dark p-6 rounded-3xl max-w-xl">
                <div className="flex items-center gap-2 text-xs text-[#D8B980] uppercase tracking-wider">
                  <span>{featuredPhotos[carouselIndex].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    0{carouselIndex + 1} / 0{featuredPhotos.length}
                  </span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl text-white mt-1">
                  {featuredPhotos[carouselIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E8DED1]/85 mt-1.5">
                  {featuredPhotos[carouselIndex].caption}
                </p>
              </div>

              <Link
                to="/gallery"
                className="px-7 py-4 rounded-full liquid-glass-gold font-semibold text-sm inline-flex items-center gap-2 w-fit whitespace-nowrap"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — Guest Feedback (Clearly Labelled Placeholders per Brief) */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-3">
            FAMILY REFLECTIONS
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
            Words from Celebrations
          </h2>
          <p className="mt-3 text-sm text-[#756A65]">
            Editorial layout preview reserved for verified family testimonials approved by the Mithila Marriage Resort owner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 'rev-1',
              badge: 'Verified Testimonial Slot 01 · Awaiting Owner Approval',
              quote:
                'Reserved for an authentic wedding family review highlighting the mandap ambience, evening lighting, and courtyard hospitality in Saharsa.',
              family: 'Wedding Host Family · Saharsa, Bihar',
              event: 'Traditional Mithila Wedding Celebration',
              surface: 'clay-porcelain',
            },
            {
              id: 'rev-2',
              badge: 'Verified Testimonial Slot 02 · Awaiting Owner Approval',
              quote:
                'Reserved for an authentic reception host review detailing stage decoration, guest seating comfort, and seamless event coordination.',
              family: 'Reception Host Family · Koshi Region, Bihar',
              event: 'Evening Reception & Family Banquet',
              surface: 'clay-rose',
            },
            {
              id: 'rev-3',
              badge: 'Verified Testimonial Slot 03 · Awaiting Owner Approval',
              quote:
                'Reserved for an authentic family testimonial describing the comfort of on-site guest rooms and warm care extended to visiting elders.',
              family: 'Visiting Guest Family · Bihar',
              event: 'Multi-Day Wedding & Guest Stay',
              surface: 'clay-sand',
            },
          ].map((item) => (
            <div
              key={item.id}
              className={`${item.surface} p-8 flex flex-col justify-between min-h-[270px]`}
            >
              <div>
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#63283E] mb-4">
                  {item.badge}
                </p>
                <p className="font-heading text-lg italic text-[#30101C] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#30101C]/10">
                <p className="text-sm font-semibold text-[#19171A]">{item.family}</p>
                <p className="text-xs text-[#756A65] mt-0.5">{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 08 — Immersive Enquiry Section */}
      <section className="relative py-20 lg:py-32 px-5 sm:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.weddingMandap}
            alt="Evening wedding mandap backdrop at Mithila Marriage Resort"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#30101C]/80" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <EnquiryFormCard />
        </div>
      </section>

      {/* SECTION 09 — Location and Contact */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="relative rounded-[36px] overflow-hidden border border-[#D8B980]/40 shadow-2xl min-h-[460px] bg-[#E8DED1] flex flex-col lg:flex-row">
          {/* Google Maps Embed Container */}
          <div className="w-full lg:w-7/12 min-h-[340px] lg:min-h-[460px] relative">
            <iframe
              title="Mithila Marriage Resort Saharsa Bihar Location Map"
              src="https://www.google.com/maps?q=Saharsa,Bihar,India&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Floating Liquid Glass Location Overlay Card */}
          <div className="w-full lg:w-5/12 p-8 sm:p-12 flex flex-col justify-center bg-[#FBF8F3]/95">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#63283E] mb-3">
              <MapPin className="w-4 h-4" />
              <span>RESORT DESTINATION</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Mithila Marriage Resort
            </h2>
            <p className="text-base text-[#756A65] mt-2">
              Saharsa, Bihar, India
            </p>
            <p className="text-sm text-[#756A65] mt-4 leading-relaxed">
              Conveniently accessible for families across Saharsa and the Koshi region. Schedule a personal tour with our team to experience the venue spaces firsthand.
            </p>

            <div className="mt-6 pt-6 border-t border-[#30101C]/10 space-y-2 text-sm">
              <p className="font-semibold text-[#30101C]">
                Direct Contact: <a href={RESORT_PHONE_TEL} className="text-[#63283E] hover:underline">{RESORT_PHONE_DISPLAY}</a>
              </p>
              <p className="text-xs text-[#756A65]">
                Contact number subject to owner confirmation.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://maps.google.com/?q=Mithila+Marriage+Resort+Saharsa+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#30101C] hover:bg-[#63283E] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#128C7E] hover:bg-[#0e7266] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={RESORT_PHONE_TEL}
                className="px-5 py-3.5 rounded-full border border-[#30101C]/25 text-[#30101C] hover:bg-[#30101C]/5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
