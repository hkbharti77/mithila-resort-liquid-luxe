import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/resortData';

const EVENT_CATEGORIES = [
  {
    id: 'engagement',
    title: 'Engagement Ceremonies (Ring Ceremony & Tilak)',
    description:
      'Celebrate the joyful beginning of a wedding journey with an elegant stage backdrop, family blessing seating, and festive dining in Saharsa.',
    image: IMAGES.receptionStage,
    surface: 'clay-porcelain',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Celebrations',
    description:
      'Honour milestone years of togetherness with warm ambient lighting, custom floral styling, and a celebratory evening banquet for loved ones.',
    image: IMAGES.banquetTable,
    surface: 'clay-rose',
  },
  {
    id: 'birthday',
    title: 'Birthday Celebrations',
    description:
      'Host memorable first birthdays and milestone family celebrations in a welcoming, beautifully decorated setting.',
    image: IMAGES.courtyardArch,
    surface: 'clay-gold',
  },
  {
    id: 'family-gatherings',
    title: 'Family Gatherings',
    description:
      'Bring extended family members together for joyous reunions and celebratory dinners in a calm, well-appointed environment.',
    image: IMAGES.heroPalace,
    surface: 'clay-sand',
  },
  {
    id: 'traditional-ceremonies',
    title: 'Traditional Ceremonies',
    description:
      'A serene and respectful venue for sacred family rituals, Janeu (Upanayana), Mundan, and cultural Mithila observances.',
    image: IMAGES.weddingMandap,
    surface: 'clay-ivory',
  },
  {
    id: 'private-celebrations',
    title: 'Private Celebrations',
    description:
      'Tailored space configurations and attentive hospitality for intimate private events and special family milestones.',
    image: IMAGES.guestSuite,
    surface: 'clay-porcelain',
  },
];

export const EventsPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.banquetTable}
            alt="Celebration table setting at Mithila Marriage Resort"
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
            <span className="text-white font-semibold">Other Events</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Celebrate Every{' '}
            <span className="italic font-normal text-[#D8B980]">Chapter of Life</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            From auspicious engagement ceremonies and traditional rituals to milestone anniversaries and family gatherings in Saharsa, Bihar.
          </p>
        </div>
      </section>

      {/* Bento-Grid Event Categories */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EVENT_CATEGORIES.map((ev) => (
            <div
              key={ev.id}
              className={`${ev.surface} clay-hover overflow-hidden flex flex-col justify-between`}
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-7">
                  <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
                    {ev.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#756A65] leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-7 pt-2">
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass-gold text-xs font-semibold"
                >
                  <span>Enquire for This Event</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
