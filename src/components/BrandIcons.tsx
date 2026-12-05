import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Custom crisp SVG brand icons faithful to OryxSAF's circular navy-and-gold medallion language
 * (replacing the low-res slide-cropped PNGs with razor-sharp retina vectors).
 */
export const SynthesisPillarIcon: React.FC<IconProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#042141" stroke="#CA9238" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="25.5" stroke="#CA9238" strokeOpacity="0.28" strokeWidth="1" />
    <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="28" y1="21" x2="40" y2="25" />
      <line x1="40" y1="25" x2="40" y2="38" />
      <line x1="40" y1="38" x2="31" y2="43" />
      <line x1="31" y1="43" x2="22" y2="35" />
      <line x1="22" y1="35" x2="28" y2="21" />
      <line x1="40" y1="38" x2="47" y2="42" />
      <circle cx="28" cy="21" r="4.5" fill="#042141" />
      <circle cx="40" cy="25" r="3" fill="#042141" />
      <circle cx="40" cy="38" r="2.6" fill="#FFFFFF" />
      <circle cx="31" cy="43" r="3.4" fill="#042141" />
      <circle cx="22" cy="35" r="3.2" fill="#042141" />
      <circle cx="47" cy="42" r="2.2" fill="#CA9238" stroke="#CA9238" />
    </g>
  </svg>
);

export const DropInPillarIcon: React.FC<IconProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#042141" stroke="#CA9238" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="25.5" stroke="#CA9238" strokeOpacity="0.28" strokeWidth="1" />
    <path
      d="M32 16C33.4 16 34.4 17.7 34.4 20.6V28.4L47.5 34.2V37.6L34.4 34.4V42.4L38.6 45.4V48L32 46.2L25.4 48V45.4L29.6 42.4V34.4L16.5 37.6V34.2L29.6 28.4V20.6C29.6 17.7 30.6 16 32 16Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const CircularEcologyPillarIcon: React.FC<IconProps> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#042141" stroke="#CA9238" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="25.5" stroke="#CA9238" strokeOpacity="0.28" strokeWidth="1" />
    <path
      d="M21 31A11.5 11.5 0 0 1 41.2 24.4"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path d="M41.8 20.2L42.2 25.5L36.9 25" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M43 33A11.5 11.5 0 0 1 22.8 39.6"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path d="M22.2 43.8L21.8 38.5L27.1 39" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M27.5 36.8C27.5 30.8 31.8 26.8 37.5 26.5C37.2 32.5 33.4 36.8 27.5 36.8Z"
      fill="#4EA04C"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M27.2 37.2L32.8 31.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const GasificationStepIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="10" fill="#042141" stroke="#CA9238" strokeWidth="1.5" />
    <path
      d="M24.6 12C24.6 12 31.5 17.4 31.5 24.4C31.5 28.8 28.1 32.5 24 32.5C19.9 32.5 16.5 28.8 16.5 24.4C16.5 21.8 17.8 19.3 19.6 17.5C19.6 20.1 21 21.6 22.4 22.1C21.8 18.8 22.7 14.9 24.6 12Z"
      stroke="#CA9238"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="#CA9238"
      fillOpacity="0.18"
    />
    <path d="M15 36.5H33" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const HydrogenStepIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="10" fill="#042141" stroke="#3D8348" strokeWidth="1.5" />
    <circle cx="17.5" cy="24" r="6" stroke="#4EA04C" strokeWidth="2" fill="#4EA04C" fillOpacity="0.18" />
    <circle cx="30.5" cy="24" r="6" stroke="#FFFFFF" strokeWidth="2" />
    <line x1="23.5" y1="24" x2="24.5" y2="24" stroke="#CA9238" strokeWidth="2.5" strokeLinecap="round" />
    <text x="17.5" y="26.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">H</text>
    <text x="30.5" y="26.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">H</text>
  </svg>
);

export const FischerTropschStepIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="10" fill="#042141" stroke="#CA9238" strokeWidth="1.5" />
    <path
      d="M24 12.5C24 12.5 15.5 22.2 15.5 28.2C15.5 32.9 19.3 36.5 24 36.5C28.7 36.5 32.5 32.9 32.5 28.2C32.5 22.2 24 12.5 24 12.5Z"
      stroke="#FFFFFF"
      strokeWidth="2"
      fill="#CA9238"
      fillOpacity="0.22"
    />
    <path d="M20.5 28.5C20.5 30.8 22 32.5 24.3 32.8" stroke="#CA9238" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
