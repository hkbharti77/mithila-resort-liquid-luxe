import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, IMAGES } from '../data/resortData';
import { filterGalleryItems } from '../utils/enquiry';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = filterGalleryItems(GALLERY_ITEMS, selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-[#FBF8F3]">
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-12 bg-[#30101C] text-[#FBF8F3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.heroPalace}
            alt="Mithila Marriage Resort gallery hero"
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
            <span className="text-white font-semibold">Gallery</span>
          </nav>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.08] max-w-4xl">
            A Thousand{' '}
            <span className="italic font-normal text-[#D8B980]">Beautiful Memories</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E8DED1]/90 max-w-2xl leading-relaxed">
            Explore authentic photographs from real wedding celebrations, grand evening receptions, and family gatherings hosted at Mithila Marriage Resort in Saharsa, Bihar.
          </p>
          <p className="mt-2 text-xs text-[#D8B980] font-medium">
            Verified Resort Photography · Mithila Marriage Resort (मिथिला मैरेज रिसॉर्ट), Saharsa · +91 91420 84602
          </p>
        </div>
      </section>

      {/* Floating Liquid Glass Category Filters & Masonry Grid */}
      <section className="py-16 lg:py-24 px-5 sm:px-12 max-w-[1320px] mx-auto">
        {/* Filter Bar */}
        <div
          className="liquid-glass-strong p-2.5 rounded-full flex items-center gap-2 overflow-x-auto mb-12 border border-[#D8B980]/30"
          role="tablist"
          aria-label="Gallery Category Filters"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#63283E] text-[#FBF8F3] shadow-md'
                    : 'text-[#30101C] hover:bg-[#30101C]/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative rounded-[32px] overflow-hidden shadow-lg text-left block w-full aspect-[4/3] focus-visible:outline-2 focus-visible:outline-[#63283E] cursor-pointer"
            >
              <ResilientImage
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#19171A]/90 via-[#19171A]/20 to-transparent" />

              <div className="absolute top-4 right-4 drop-surface w-10 h-10 flex items-center justify-center text-[#30101C] opacity-90 group-hover:scale-110 transition-transform">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 inset-x-4 liquid-glass-dark p-4 rounded-2xl">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#D8B980]">
                  {item.category}
                </div>
                <h2 className="font-heading text-lg sm:text-xl text-white mt-0.5">
                  {item.title}
                </h2>
                <p className="text-xs text-[#E8DED1]/80 mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Full-Screen Cinematic Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#19171A]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 text-[#FBF8F3]"
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox view: ${activePhoto.title}`}
        >
          {/* Top Bar: Counter & Transparent Glass Close Button */}
          <div className="max-w-[1320px] w-full mx-auto flex items-center justify-between">
            <div className="liquid-glass-dark px-4 py-2 rounded-full text-xs font-semibold text-[#F0DEB8]">
              <span>
                Image {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{activePhoto.category}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="liquid-glass-dark w-11 h-11 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image & Dropmorphism Prev/Next Controls */}
          <div className="relative max-w-5xl w-full mx-auto my-auto flex items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous image"
              className="drop-surface w-12 h-12 flex items-center justify-center text-[#30101C] absolute left-2 sm:-left-6 z-10 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="rounded-[32px] overflow-hidden border border-[#D8B980]/40 max-h-[70vh] w-full aspect-[16/10] bg-black">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              aria-label="Next image"
              className="drop-surface w-12 h-12 flex items-center justify-center text-[#30101C] absolute right-2 sm:-right-6 z-10 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption Bar */}
          <div className="max-w-3xl w-full mx-auto liquid-glass-dark p-5 rounded-3xl text-center">
            <h3 className="font-heading text-2xl text-white">{activePhoto.title}</h3>
            <p className="text-xs sm:text-sm text-[#E8DED1]/85 mt-1">
              {activePhoto.caption}
            </p>
            <p className="text-[11px] text-[#D8B980] mt-1">{activePhoto.locationNote}</p>
          </div>
        </div>
      )}
    </div>
  );
};
