import React from 'react';

interface MithilaLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

export const MithilaLogo: React.FC<MithilaLogoProps> = ({
  compact = false,
  darkText = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Golden M Monogram + Mandap Dome + Lotus Motif */}
      <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#30101C] via-[#4A182B] to-[#19171A] border border-[#D8B980]/75 shadow-[0_6px_18px_rgba(48,16,28,0.28)] shrink-0">
        <svg
          viewBox="0 0 64 64"
          className="w-8 h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mithilaGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F0DEB8" />
              <stop offset="50%" stopColor="#D8B980" />
              <stop offset="100%" stopColor="#B69152" />
            </linearGradient>
          </defs>
          {/* Outer decorative lotus arch / mandap canopy */}
          <path
            d="M32 6C25 13 15 16 15 26H49C49 16 39 13 32 6Z"
            stroke="url(#mithilaGoldGrad)"
            strokeWidth="1.8"
            fill="rgba(216,185,128,0.12)"
          />
          {/* Kalash finial */}
          <circle cx="32" cy="4.5" r="1.5" fill="url(#mithilaGoldGrad)" />
          {/* Mandap pillars & Golden M Monogram */}
          <path
            d="M17 46V27L32 39L47 27V46"
            stroke="url(#mithilaGoldGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 46H51"
            stroke="url(#mithilaGoldGrad)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Sacred Lotus Petals at Base */}
          <path
            d="M32 48C29 52 25 54 21 54C25 56 29 56 32 58C35 56 39 56 43 54C39 54 35 52 32 48Z"
            fill="url(#mithilaGoldGrad)"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-brand text-base md:text-lg font-semibold tracking-[0.22em] whitespace-nowrap ${
              darkText ? 'text-[#30101C]' : 'text-[#F0DEB8]'
            }`}
          >
            MITHILA
          </span>
          <span
            className={`font-body text-[10px] font-medium tracking-[0.28em] uppercase mt-1 whitespace-nowrap ${
              darkText ? 'text-[#63283E]' : 'text-[#D8B980]'
            }`}
          >
            MARRIAGE RESORT
          </span>
        </div>
      )}
    </div>
  );
};

interface SculptedIconProps {
  type: 'mandap' | 'sparkles' | 'bed' | 'flower' | 'building' | 'heart' | 'car' | 'users' | 'phone' | 'map' | 'message';
  className?: string;
}

export const SculptedClayIcon: React.FC<SculptedIconProps> = ({ type, className = '' }) => {
  return (
    <div
      className={`clay-icon-box w-14 h-14 flex items-center justify-center text-[#63283E] shrink-0 ${className}`}
      aria-hidden="true"
    >
      {type === 'mandap' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 2L4 8h16l-8-6z" />
          <path d="M6 8v11M10 8v11M14 8v11M18 8v11" />
          <path d="M3 19h18M2 22h20" />
        </svg>
      )}
      {type === 'sparkles' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 3l1.9 5.8a2 2 0 001.3 1.3L21 12l-5.8 1.9a2 2 0 00-1.3 1.3L12 21l-1.9-5.8a2 2 0 00-1.3-1.3L3 12l5.8-1.9a2 2 0 001.3-1.3L12 3z" />
        </svg>
      )}
      {type === 'bed' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M3 7v11m18-7v7M3 14h18" />
          <path d="M6 10h4a2 2 0 012 2v2H4v-2a2 2 0 012-2zm8 0h4a2 2 0 012 2v2h-8v-2a2 2 0 012-2z" />
        </svg>
      )}
      {type === 'flower' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 5c-2.5 3-3 6-3 8a3 3 0 006 0c0-2-.5-5-3-8z" />
          <path d="M9 13c-3-1-5.5 0-7 2 2 2 5 2.5 8 1.5" />
          <path d="M15 13c3-1 5.5 0 7 2-2 2-5 2.5-8 1.5" />
          <path d="M6 19h12" />
        </svg>
      )}
      {type === 'building' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 21h16M6 21V7l6-4 6 4v14" />
          <path d="M10 21v-5a2 2 0 014 0v5" />
          <path d="M9 10h.01M15 10h.01" />
        </svg>
      )}
      {type === 'heart' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M19.5 12.572L12 20l-7.5-7.428A5 5 0 1112 6.006a5 5 0 117.5 6.572" />
        </svg>
      )}
      {type === 'car' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M5 17h14v-5l-2-5H7l-2 5v5z" />
          <circle cx="7.5" cy="17" r="1.5" />
          <circle cx="16.5" cy="17" r="1.5" />
        </svg>
      )}
      {type === 'users' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="9" cy="7" r="4" />
          <path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
          <path d="M16 3.13a4 4 0 010 7.75M21 21v-2a4 4 0 00-3-3.85" />
        </svg>
      )}
      {type === 'phone' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
      )}
      {type === 'map' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      )}
      {type === 'message' && (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
        </svg>
      )}
    </div>
  );
};
