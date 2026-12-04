import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { SculptedClayIcon } from '../components/MithilaLogo';
import { IMAGES } from '../data/resortData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Cinematic Hero with Floating Glass Breadcrumb */}
      <section className="relative pt-36 pb-24 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.courtyardArch}
            alt="Mithila Marriage Resort architectural courtyard in Saharsa, Bihar"
            loading="eager"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30101C] via-[#30101C]/70 to-[#19171A]/80" />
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
            <span className="text-white font-semibold">About Us</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            Tradition in Our Heart.
            <span className="block italic font-normal text-[#D8B980] mt-1">
              Celebration in Every Detail.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Inspired by the timeless cultural heritage of Mithila, our resort in Saharsa, Bihar brings together graceful architecture, serene spaces, and heartfelt family hospitality.
          </p>
        </div>
      </section>

      {/* Editorial Resort Introduction & Asymmetric Photography */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold">
              OUR PHILOSOPHY
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C] leading-[1.12]">
              Where Mithila Heritage Meets Contemporary Luxury
            </h2>
            <p className="text-base text-[#756A65] leading-relaxed">
              Mithila is celebrated across India for its profound cultural richness, sacred marriage traditions, and artistic sensibility. At Mithila Marriage Resort in Saharsa, we created a venue that honours this spirit while offering the comfort, poise, and visual clarity of a contemporary luxury resort.
            </p>
            <p className="text-base text-[#756A65] leading-relaxed">
              Every space is thoughtfully proportioned so that sacred mandap ceremonies feel intimate and reverent, while grand evening receptions unfold with effortless flow and cinematic grandeur.
            </p>

            {/* Subtle Madhubani-inspired Lotus & Geometric Divider SVG */}
            <div className="py-3 flex items-center gap-4 text-[#D8B980]" aria-hidden="true">
              <div className="h-px flex-1 bg-[#D8B980]/40" />
              <Sparkles className="w-5 h-5 text-[#63283E]" />
              <span className="font-brand text-xs uppercase tracking-[0.25em] text-[#63283E]">
                Mithila Cultural Inspiration
              </span>
              <Sparkles className="w-5 h-5 text-[#63283E]" />
              <div className="h-px flex-1 bg-[#D8B980]/40" />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-[32px] overflow-hidden shadow-xl aspect-[3/4]">
              <ResilientImage
                src={IMAGES.weddingMandap}
                alt="Sacred wedding mandap inspired by traditional Mithila motifs"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-[32px] overflow-hidden shadow-xl aspect-[3/4] sm:mt-10">
              <ResilientImage
                src={IMAGES.banquetTable}
                alt="Fine porcelain and champagne gold dining details"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Sculpted Clay Value Cards */}
      <section className="py-20 lg:py-24 px-5 sm:px-12 bg-[#F5F0E9]">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold mb-2">
              HOSPITALITY PILLARS
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#30101C]">
              Guided by Three Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="clay-ivory clay-hover p-8 space-y-5">
              <SculptedClayIcon type="mandap" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                01. Reverence for Tradition
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                From the auspicious arrival of the baraat to the sacred vows around the mandap, our spaces are planned to respect every family ritual with dignity and serenity.
              </p>
            </div>

            <div className="clay-rose clay-hover p-8 space-y-5">
              <SculptedClayIcon type="heart" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                02. Gracious Guest Care
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                In Mithila, guests are honoured like divinity. We focus on comfortable seating, accessible pathways for elders, clean resting suites, and attentive coordination.
              </p>
            </div>

            <div className="clay-gold clay-hover p-8 space-y-5">
              <SculptedClayIcon type="sparkles" />
              <h3 className="font-heading text-2xl font-semibold text-[#30101C]">
                03. Aesthetic Refinement
              </h3>
              <p className="text-sm text-[#756A65] leading-relaxed">
                We pair warm architectural lighting, curated floral arrangements, and calm porcelain tones so your wedding photography looks timeless for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Experience Section & Floating Glass Enquiry CTA */}
      <section className="py-20 lg:py-28 px-5 sm:px-12 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 rounded-[36px] overflow-hidden shadow-2xl aspect-[16/10]">
            <ResilientImage
              src={IMAGES.heroPalace}
              alt="Evening view of Mithila Marriage Resort courtyard"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#63283E] font-semibold">
              THE GUEST EXPERIENCE
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#30101C]">
              Crafted for Multi-Generational Joy
            </h2>
            <ul className="space-y-3.5 text-sm text-[#756A65]">
              {[
                'Dedicated ceremonial zones for wedding mandaps and stage receptions',
                'Comfortable on-site guest rooms for close family members and bridal preparation',
                'Thoughtful layout flow connecting dining areas, lawns, and lounges',
                'Personal site visit consultations in Saharsa prior to booking confirmation',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#63283E] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="liquid-glass-strong p-6 rounded-3xl border border-[#D8B980]/40 mt-6">
              <p className="font-heading text-xl font-semibold text-[#30101C]">
                Visit Mithila Marriage Resort in Saharsa
              </p>
              <p className="text-xs text-[#756A65] mt-1 mb-4">
                Experience our spaces in person and discuss your celebration dates with our team.
              </p>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass-gold text-xs font-semibold"
              >
                <span>Schedule a Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
