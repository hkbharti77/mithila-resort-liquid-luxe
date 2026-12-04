import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  MessageCircle,
  CalendarHeart,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { MithilaLogo } from './MithilaLogo';
import {
  RESORT_PHONE_DISPLAY,
  RESORT_PHONE_TEL,
  RESORT_WHATSAPP_NUMBER,
} from '../utils/enquiry';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'venue' | 'celebrations' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<'venue' | 'celebrations' | null>('celebrations');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const directWhatsAppHref = `https://wa.me/${RESORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Mithila Marriage Resort, I would like to enquire about booking a celebration in Saharsa.'
  )}`;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#19171A] relative overflow-x-hidden">
      {/* Global Floating Liquid Glass Navigation */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
        <div
          className={`max-w-[1320px] mx-auto h-16 sm:h-20 px-4 sm:px-7 rounded-[36px] flex items-center justify-between gap-4 sm:gap-8 pointer-events-auto transition-all duration-300 ${
            isScrolled
              ? 'liquid-glass-strong text-[#19171A] shadow-[0_18px_48px_rgba(48,16,28,0.16)]'
              : 'liquid-glass-dark text-[#FBF8F3]'
          }`}
        >
          {/* Zone 1: Brand Logo */}
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8B980] rounded-full"
            aria-label="Mithila Marriage Resort Home"
          >
            <MithilaLogo darkText={isScrolled} />
          </Link>

          {/* Zone 2: Center Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
            aria-label="Primary Navigation"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive('/')
                  ? 'border-[#D8B980] font-semibold'
                  : 'border-transparent hover:text-[#D8B980]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive('/about')
                  ? 'border-[#D8B980] font-semibold'
                  : 'border-transparent hover:text-[#D8B980]'
              }`}
            >
              About
            </Link>

            {/* Dropdown: Our Venue */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('venue')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'venue' ? null : 'venue')}
                aria-expanded={openDropdown === 'venue'}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 cursor-pointer ${
                  isActive('/venue') || isActive('/facilities')
                    ? 'border-[#D8B980] font-semibold'
                    : 'border-transparent hover:text-[#D8B980]'
                }`}
              >
                <span>Our Venue</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {openDropdown === 'venue' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="liquid-glass-strong p-2.5 rounded-3xl text-[#19171A] shadow-2xl border border-white/80 space-y-1">
                    <Link
                      to="/venue"
                      className="block px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-[#63283E] hover:text-white transition-colors"
                    >
                      Explore Venue & 3D Pavilion
                    </Link>
                    <Link
                      to="/facilities"
                      className="block px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-[#63283E] hover:text-white transition-colors"
                    >
                      Resort Facilities
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown: Celebrations */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('celebrations')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'celebrations' ? null : 'celebrations')
                }
                aria-expanded={openDropdown === 'celebrations'}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 cursor-pointer ${
                  isActive('/weddings') || isActive('/receptions') || isActive('/events')
                    ? 'border-[#D8B980] font-semibold'
                    : 'border-transparent hover:text-[#D8B980]'
                }`}
              >
                <span>Celebrations</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {openDropdown === 'celebrations' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="liquid-glass-strong p-2.5 rounded-3xl text-[#19171A] shadow-2xl border border-white/80 space-y-1">
                    <Link
                      to="/weddings"
                      className="block px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-[#63283E] hover:text-white transition-colors"
                    >
                      Weddings
                    </Link>
                    <Link
                      to="/receptions"
                      className="block px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-[#63283E] hover:text-white transition-colors"
                    >
                      Receptions
                    </Link>
                    <Link
                      to="/events"
                      className="block px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-[#63283E] hover:text-white transition-colors"
                    >
                      Other Events
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/rooms"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive('/rooms')
                  ? 'border-[#D8B980] font-semibold'
                  : 'border-transparent hover:text-[#D8B980]'
              }`}
            >
              Accommodation
            </Link>

            <Link
              to="/gallery"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive('/gallery')
                  ? 'border-[#D8B980] font-semibold'
                  : 'border-transparent hover:text-[#D8B980]'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive('/contact')
                  ? 'border-[#D8B980] font-semibold'
                  : 'border-transparent hover:text-[#D8B980]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Right Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/enquiry"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full liquid-glass-gold font-semibold text-sm whitespace-nowrap shrink-0"
            >
              <span>Enquire Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden drop-surface w-11 h-11 flex items-center justify-center text-[#30101C] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Glass Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-[#30101C]/95 backdrop-blur-2xl text-[#FBF8F3] pt-24 pb-28 px-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="max-w-md mx-auto space-y-6">
            <div className="space-y-2 border-b border-[#D8B980]/20 pb-6">
              <Link
                to="/"
                className="block py-2.5 text-2xl font-heading font-medium text-[#F0DEB8]"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block py-2.5 text-2xl font-heading font-medium hover:text-[#D8B980]"
              >
                About Us
              </Link>

              {/* Expandable Our Venue */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(mobileExpanded === 'venue' ? null : 'venue')
                  }
                  className="w-full flex items-center justify-between py-2.5 text-2xl font-heading font-medium text-left"
                >
                  <span>Our Venue</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D8B980] transition-transform ${
                      mobileExpanded === 'venue' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileExpanded === 'venue' && (
                  <div className="pl-4 py-2 space-y-2 border-l border-[#D8B980]/30 ml-2">
                    <Link to="/venue" className="block py-1.5 text-base text-[#E8DED1]">
                      Explore Venue & 3D Pavilion
                    </Link>
                    <Link to="/facilities" className="block py-1.5 text-base text-[#E8DED1]">
                      Resort Facilities
                    </Link>
                  </div>
                )}
              </div>

              {/* Expandable Celebrations */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(
                      mobileExpanded === 'celebrations' ? null : 'celebrations'
                    )
                  }
                  className="w-full flex items-center justify-between py-2.5 text-2xl font-heading font-medium text-left"
                >
                  <span>Celebrations</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D8B980] transition-transform ${
                      mobileExpanded === 'celebrations' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileExpanded === 'celebrations' && (
                  <div className="pl-4 py-2 space-y-2 border-l border-[#D8B980]/30 ml-2">
                    <Link to="/weddings" className="block py-1.5 text-base text-[#E8DED1]">
                      Weddings
                    </Link>
                    <Link to="/receptions" className="block py-1.5 text-base text-[#E8DED1]">
                      Receptions
                    </Link>
                    <Link to="/events" className="block py-1.5 text-base text-[#E8DED1]">
                      Other Events
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/rooms"
                className="block py-2.5 text-2xl font-heading font-medium hover:text-[#D8B980]"
              >
                Accommodation
              </Link>
              <Link
                to="/gallery"
                className="block py-2.5 text-2xl font-heading font-medium hover:text-[#D8B980]"
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="block py-2.5 text-2xl font-heading font-medium hover:text-[#D8B980]"
              >
                Contact
              </Link>
              <Link
                to="/enquiry"
                className="block py-2.5 text-2xl font-heading font-medium text-[#D8B980]"
              >
                Event Enquiry
              </Link>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D8B980]">
                Direct Resort Concierge · Saharsa, Bihar
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={RESORT_PHONE_TEL}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full border border-[#D8B980]/50 text-sm font-semibold text-[#F0DEB8]"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#128C7E] text-sm font-semibold text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Page View */}
      <main className="flex-1">{children}</main>

      {/* Global Luxury Black Cherry & Obsidian Footer */}
      <footer className="relative bg-[#19171A] text-[#FBF8F3] pt-20 pb-24 lg:pb-14 overflow-hidden border-t border-[#D8B980]/30">
        {/* Subtle transparent glass decorative shapes in footer background */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#63283E]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#D8B980]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
            {/* Column 1: Brand & Intro */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block">
                <MithilaLogo />
              </Link>
              <p className="text-sm text-[#E8DED1]/80 leading-relaxed max-w-sm">
                An extraordinary setting for timeless Indian weddings, grand evening receptions, and meaningful family celebrations in the heart of Saharsa, Bihar.
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs text-[#D8B980] tracking-wider uppercase">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Saharsa, Bihar, India</span>
              </div>
            </div>

            {/* Column 2: Primary Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-brand text-xs uppercase tracking-[0.22em] text-[#D8B980]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E8DED1]/85">
                <li>
                  <Link to="/" className="hover:text-[#F0DEB8] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#F0DEB8] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/venue" className="hover:text-[#F0DEB8] transition-colors">
                    Our Venue
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#F0DEB8] transition-colors">
                    Photo Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F0DEB8] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Celebrations & Hospitality */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-brand text-xs uppercase tracking-[0.22em] text-[#D8B980]">
                Celebrations & Stay
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E8DED1]/85">
                <li>
                  <Link to="/weddings" className="hover:text-[#F0DEB8] transition-colors">
                    Wedding Celebrations
                  </Link>
                </li>
                <li>
                  <Link to="/receptions" className="hover:text-[#F0DEB8] transition-colors">
                    Evening Receptions
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-[#F0DEB8] transition-colors">
                    Engagements & Other Events
                  </Link>
                </li>
                <li>
                  <Link to="/rooms" className="hover:text-[#F0DEB8] transition-colors">
                    Guest Accommodation
                  </Link>
                </li>
                <li>
                  <Link to="/facilities" className="hover:text-[#F0DEB8] transition-colors">
                    Resort Facilities
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Direct Contact & Directions */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-brand text-xs uppercase tracking-[0.22em] text-[#D8B980]">
                Enquiries & Visits
              </h3>
              <p className="text-sm text-[#E8DED1]/85">
                Phone: <a href={RESORT_PHONE_TEL} className="text-[#F0DEB8] hover:underline font-medium">{RESORT_PHONE_DISPLAY}</a>
                <span className="block text-[11px] text-[#E8DED1]/60 mt-0.5">
                  (Subject to owner confirmation)
                </span>
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#128C7E] hover:bg-[#0e7266] text-white text-xs font-semibold transition-colors w-fit"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Chat on WhatsApp
                </a>
                <a
                  href="https://maps.google.com/?q=Mithila+Marriage+Resort+Saharsa+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D8B980] hover:text-[#F0DEB8] transition-colors"
                >
                  <span>Open Google Maps Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Champagne Gold Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D8B980]/45 to-transparent mb-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DED1]/70">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <span>© 2026 Mithila Marriage Resort. All rights reserved.</span>
              <span aria-hidden="true">·</span>
              <Link to="/privacy-policy" className="hover:text-[#D8B980] transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/enquiry" className="hover:text-[#D8B980] transition-colors">
                Event Enquiry
              </Link>
            </div>

            <div className="text-center sm:text-right">
              <span>Designed & Developed by </span>
              <a
                href="https://www.gyanvaniai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8B980] hover:text-[#F0DEB8] font-medium underline underline-offset-4"
              >
                Gyan VaniAi Technologies
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Dropmorphism WhatsApp Contact Button */}
      <a
        href={directWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Send WhatsApp enquiry to Mithila Marriage Resort"
        className="hidden lg:flex fixed bottom-7 right-7 z-40 w-14 h-14 rounded-full items-center justify-center bg-gradient-to-br from-[#16A696] via-[#128C7E] to-[#0D6B60] text-white border border-white/65 shadow-[0_20px_45px_rgba(18,140,126,0.38),inset_0_2px_5px_rgba(255,255,255,0.65)] hover:-translate-y-1.5 hover:scale-105 transition-all duration-300"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Mobile Floating Liquid Glass Bottom Contact Bar (<= 15% viewport height) */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none">
        <div className="liquid-glass-strong px-3 py-2 rounded-full shadow-[0_14px_34px_rgba(48,16,28,0.22)] border border-white/80 flex items-center justify-between gap-2 pointer-events-auto">
          <a
            href={RESORT_PHONE_TEL}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-semibold text-[#30101C] hover:bg-[#30101C]/5 whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#63283E]" />
            <span>Call Now</span>
          </a>
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#128C7E] text-white text-xs font-semibold shadow-sm whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/enquiry"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#F5F0E9] text-[#30101C] text-xs font-semibold shadow-[inset_2px_2px_5px_rgba(255,255,255,0.9),4px_6px_12px_rgba(82,55,43,0.12)] whitespace-nowrap"
          >
            <CalendarHeart className="w-3.5 h-3.5 text-[#63283E]" />
            <span>Enquire</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
