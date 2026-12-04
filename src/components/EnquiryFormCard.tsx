import React, { useState } from 'react';
import { MessageCircle, PhoneCall, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  RESORT_PHONE_DISPLAY,
  RESORT_PHONE_TEL,
  type EnquiryFormData,
  type ValidationErrors,
} from '../utils/enquiry';

interface EnquiryFormCardProps {
  fullDetailed?: boolean;
  darkSurface?: boolean;
  heading?: string;
  subheading?: string;
}

export const EnquiryFormCard: React.FC<EnquiryFormCardProps> = ({
  fullDetailed = false,
  darkSurface = false,
  heading = "Let's Create Your Beautiful Celebration",
  subheading = 'Share your event details below to start a direct WhatsApp conversation with our resort team in Saharsa.',
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    mobileNumber: '',
    eventType: 'Wedding Celebration',
    preferredDate: '',
    guestCount: '',
    accommodationRequired: 'Yes, for Close Family',
    additionalRequirements: '',
    privacyAccepted: true,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(formData, fullDetailed);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const waUrl = buildWhatsAppEnquiryUrl(formData);
    setSubmittedUrl(waUrl);
  };

  return (
    <div
      className={`${
        darkSurface ? 'liquid-glass-dark' : 'liquid-glass-strong'
      } p-6 sm:p-10 md:p-12 relative overflow-hidden`}
    >
      <div className="mb-8">
        <p
          className={`text-xs uppercase tracking-[0.24em] font-semibold mb-2 ${
            darkSurface ? 'text-[#D8B980]' : 'text-[#63283E]'
          }`}
        >
          DIRECT RESORT CONCIERGE
        </p>
        <h2
          className={`font-heading text-3xl sm:text-4xl font-semibold tracking-tight ${
            darkSurface ? 'text-[#FBF8F3]' : 'text-[#30101C]'
          }`}
        >
          {heading}
        </h2>
        <p
          className={`mt-2 text-sm sm:text-base leading-relaxed ${
            darkSurface ? 'text-[#E8DED1]/85' : 'text-[#756A65]'
          }`}
        >
          {subheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="enquiry-fullName"
              className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
              }`}
            >
              Full Name *
            </label>
            <input
              id="enquiry-fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Rajeshwar Mishra"
              className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A] placeholder:text-[#756A65]/70"
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="enquiry-mobileNumber"
              className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
              }`}
            >
              Mobile Number *
            </label>
            <input
              id="enquiry-mobileNumber"
              name="mobileNumber"
              type="tel"
              value={formData.mobileNumber}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A] placeholder:text-[#756A65]/70"
              aria-invalid={Boolean(errors.mobileNumber)}
            />
            {errors.mobileNumber && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.mobileNumber}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Event Type */}
          <div>
            <label
              htmlFor="enquiry-eventType"
              className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
              }`}
            >
              Event Type *
            </label>
            <select
              id="enquiry-eventType"
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A]"
            >
              <option value="Wedding Celebration">Wedding Celebration</option>
              <option value="Evening Reception">Evening Reception</option>
              <option value="Engagement / Ring Ceremony">Engagement / Ring Ceremony</option>
              <option value="Anniversary Celebration">Anniversary Celebration</option>
              <option value="Birthday / Family Gathering">Birthday / Family Gathering</option>
              <option value="Guest Accommodation & Venue Tour">Guest Accommodation & Venue Tour</option>
            </select>
            {errors.eventType && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium">{errors.eventType}</p>
            )}
          </div>

          {/* Preferred Date */}
          <div>
            <label
              htmlFor="enquiry-preferredDate"
              className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
              }`}
            >
              Preferred Event Date *
            </label>
            <input
              id="enquiry-preferredDate"
              name="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={handleChange}
              className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A]"
              aria-invalid={Boolean(errors.preferredDate)}
            />
            {errors.preferredDate && (
              <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.preferredDate}
              </p>
            )}
          </div>
        </div>

        {fullDetailed && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="enquiry-guestCount"
                  className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                    darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
                  }`}
                >
                  Estimated Guest Count
                </label>
                <select
                  id="enquiry-guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A]"
                >
                  <option value="">Select estimated range</option>
                  <option value="Up to 150 Guests">Up to 150 Guests</option>
                  <option value="150 – 350 Guests">150 – 350 Guests</option>
                  <option value="350 – 600 Guests">350 – 600 Guests</option>
                  <option value="600+ Guests">600+ Guests</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-accommodationRequired"
                  className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                    darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
                  }`}
                >
                  Accommodation Required
                </label>
                <select
                  id="enquiry-accommodationRequired"
                  name="accommodationRequired"
                  value={formData.accommodationRequired}
                  onChange={handleChange}
                  className="clay-input w-full px-4 py-3.5 text-sm text-[#19171A]"
                >
                  <option value="Yes, for Close Family">Yes, for Close Family</option>
                  <option value="Yes, Bridal & Groom Suites Only">Yes, Bridal & Groom Suites Only</option>
                  <option value="No, Venue Spaces Only">No, Venue Spaces Only</option>
                  <option value="Need Guidance During Site Visit">Need Guidance During Site Visit</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-additionalRequirements"
                className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                  darkSurface ? 'text-[#F0DEB8]' : 'text-[#30101C]'
                }`}
              >
                Additional Requirements (Mandap, Stage, Catering or Site Visit)
              </label>
              <textarea
                id="enquiry-additionalRequirements"
                name="additionalRequirements"
                rows={3}
                value={formData.additionalRequirements}
                onChange={handleChange}
                placeholder="Tell us about your ceremony traditions, preferred stage theme, or when you'd like to visit..."
                className="clay-input w-full px-4 py-3 text-sm text-[#19171A] placeholder:text-[#756A65]/70"
              />
            </div>

            <div className="flex items-start gap-3 pt-1">
              <input
                id="enquiry-privacyAccepted"
                name="privacyAccepted"
                type="checkbox"
                checked={Boolean(formData.privacyAccepted)}
                onChange={handleChange}
                className="mt-1 w-4 h-4 accent-[#63283E] rounded"
              />
              <label
                htmlFor="enquiry-privacyAccepted"
                className={`text-xs leading-relaxed ${
                  darkSurface ? 'text-[#E8DED1]' : 'text-[#756A65]'
                }`}
              >
                I understand that submitting this form generates a formatted WhatsApp enquiry message and that date availability and event arrangements must be confirmed directly by the Mithila Marriage Resort team.
              </label>
            </div>
            {errors.privacyAccepted && (
              <p className="text-xs text-rose-600 font-medium">{errors.privacyAccepted}</p>
            )}
          </>
        )}

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#128C7E] hover:bg-[#0e7266] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(18,140,126,0.28)] transition-all cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            {fullDetailed ? 'Send Enquiry on WhatsApp' : 'Send WhatsApp Enquiry'}
          </button>

          <a
            href={RESORT_PHONE_TEL}
            className={`inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold text-sm border transition-all whitespace-nowrap ${
              darkSurface
                ? 'border-[#D8B980]/50 text-[#F0DEB8] hover:bg-white/10'
                : 'border-[#63283E]/30 text-[#30101C] hover:bg-[#63283E]/10'
            }`}
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            Call the Resort
          </a>
        </div>
      </form>

      {submittedUrl && (
        <div
          className="mt-6 p-4 rounded-2xl bg-[#128C7E]/15 border border-[#128C7E]/40 text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          role="status"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#128C7E] shrink-0 mt-0.5" />
            <div>
              <p className={`font-semibold ${darkSurface ? 'text-white' : 'text-[#19171A]'}`}>
                WhatsApp Enquiry Ready for {formData.fullName}
              </p>
              <p className={`text-xs mt-0.5 ${darkSurface ? 'text-[#E8DED1]' : 'text-[#756A65]'}`}>
                Click below to open WhatsApp with your pre-filled event details, or call {RESORT_PHONE_DISPLAY}.
              </p>
            </div>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#128C7E] text-white text-xs font-semibold hover:bg-[#0e7266] transition-colors whitespace-nowrap shrink-0"
          >
            Open WhatsApp Chat →
          </a>
        </div>
      )}

      <p
        className={`mt-5 text-[11px] leading-relaxed ${
          darkSurface ? 'text-[#E8DED1]/70' : 'text-[#756A65]'
        }`}
      >
        Note: Availability, event spaces, and custom hospitality arrangements are subject to direct confirmation by the Mithila Marriage Resort team in Saharsa.
      </p>
    </div>
  );
};
