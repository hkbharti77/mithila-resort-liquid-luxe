import React from 'react';
import { Link } from 'react-router-dom';
import { RESORT_PHONE_DISPLAY, RESORT_PHONE_TEL } from '../utils/enquiry';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#FBF8F3] pt-36 pb-24 px-5 sm:px-12">
      <div className="max-w-[800px] mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="liquid-glass-strong inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs text-[#63283E] mb-6"
        >
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#30101C] font-semibold">Privacy Policy</span>
        </nav>

        <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-[#30101C] leading-tight">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#756A65]">
          Effective for Mithila Marriage Resort, Saharsa, Bihar, India · Last Updated: 2026
        </p>

        <div className="mt-10 space-y-8 text-base text-[#19171A] leading-[1.75]">
          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              1. Introduction
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              Welcome to the official website of Mithila Marriage Resort, located in Saharsa, Bihar, India. We respect your privacy and are committed to transparency regarding how this static informational website operates when you explore our venue or initiate an event enquiry.
            </p>
          </section>

          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              2. Enquiry Information & No Backend Database Storage
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              This website is built as a static multi-page digital experience without a backend database, user account system, or automated CRM storage. When you enter your name, mobile number, preferred event date, guest count, or event requirements into our enquiry forms, that information is processed strictly inside your web browser to format a direct click-to-chat WhatsApp message.
            </p>
          </section>

          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              3. WhatsApp Communication
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              When you click &ldquo;Send Enquiry on WhatsApp&rdquo; or any WhatsApp contact button, you are redirected to WhatsApp (`wa.me`) with your formatted enquiry text. Your message is sent only after you explicitly review and press send inside your WhatsApp application, and is governed by WhatsApp&apos;s own privacy and encryption policies.
            </p>
          </section>

          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              4. Third-Party Services & Google Maps Integration
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              To assist visiting families with navigation in Saharsa, Bihar, our Home and Contact pages include an embedded Google Maps view and direct links to Google Maps directions. Interacting with the embedded map is subject to Google&apos;s Privacy Policy and Terms of Service.
            </p>
          </section>

          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              5. Information Usage
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              Any contact details or event preferences you share with Mithila Marriage Resort via WhatsApp or telephone are used solely by our resort team to respond to your enquiry, verify date availability, coordinate site visits, and plan your celebration arrangements.
            </p>
          </section>

          <section className="clay-porcelain p-7 sm:p-9 space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-[#30101C]">
              6. User Privacy Choices & Contact Information
            </h2>
            <p className="text-sm sm:text-base text-[#756A65]">
              You may browse all pages of this website without submitting any personal data. If you have questions regarding your enquiry or wish to update details shared with our resort team, please contact Mithila Marriage Resort in Saharsa, Bihar at{' '}
              <a href={RESORT_PHONE_TEL} className="text-[#63283E] font-semibold hover:underline">
                {RESORT_PHONE_DISPLAY}
              </a>{' '}
              (subject to owner confirmation).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
