import React from 'react';

export const CornResourceSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Back husk */}
    <path d="M16 44C12 31 19 18 30 14C34 26 28 40 16 44Z" fill="#3F7D2A" />
    {/* Corn cob */}
    <path d="M25 14C31 7 43 7 48 13C53 19 46 37 33 47C25 53 17 47 18 38C19 29 21 19 25 14Z" fill="#F5B719" stroke="#9A5B06" strokeWidth="2" />
    {/* Kernel grid details */}
    <path d="M29 16L41 25M24 23L38 34M21 31L33 41" stroke="#B7720B" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M38 12L25 32M45 17L30 41" stroke="#B7720B" strokeWidth="1.6" strokeLinecap="round" />
    {/* Highlight kernels */}
    <circle cx="34" cy="18" r="2.2" fill="#FDE047" />
    <circle cx="30" cy="25" r="2.2" fill="#FDE047" />
    <circle cx="37" cy="27" r="2" fill="#FDE047" />
    {/* Front green leaves */}
    <path d="M15 51C13 38 19 29 28 31C26 42 22 48 15 51Z" fill="#5CA338" stroke="#2D5A1B" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M17 52C26 51 39 46 47 36C38 35 28 39 17 52Z" fill="#6BB844" stroke="#2D5A1B" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const WoodResourceSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Back log */}
    <path d="M18 19L45 9C49 8 54 12 55 17C56 22 53 26 49 28L23 38L18 19Z" fill="#7B4622" stroke="#472611" strokeWidth="2" strokeLinejoin="round" />
    <path d="M24 20L46 12M27 27L49 19" stroke="#5B3115" strokeWidth="1.6" strokeLinecap="round" />
    {/* Front lower log */}
    <path d="M10 31L39 20C43 19 48 23 49 29C50 35 47 40 42 42L14 53L10 31Z" fill="#9A5B2E" stroke="#472611" strokeWidth="2" strokeLinejoin="round" />
    <path d="M18 33L42 24M20 40L44 31" stroke="#6E3D1B" strokeWidth="1.6" strokeLinecap="round" />
    {/* Log end face with rings */}
    <ellipse cx="15" cy="42" rx="8" ry="10.5" transform="rotate(-18 15 42)" fill="#E3B57E" stroke="#472611" strokeWidth="2" />
    <ellipse cx="15" cy="42" rx="4.6" ry="6.2" transform="rotate(-18 15 42)" stroke="#A76B37" strokeWidth="1.4" />
    <circle cx="15" cy="42" r="1.5" fill="#7B4622" />
  </svg>
);

export const StoneResourceSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Main center rock */}
    <path d="M20 22L34 14L49 22L53 38L41 47H21L15 35L20 22Z" fill="#8C949E" stroke="#3F4650" strokeWidth="2" strokeLinejoin="round" />
    <path d="M34 14L33 28L49 22" stroke="#5A626D" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M33 28L21 47" stroke="#5A626D" strokeWidth="1.8" />
    <path d="M22 23L31 18L31 27L19 32L22 23Z" fill="#B6BDC6" />
    {/* Front left smaller rock */}
    <path d="M9 39L19 33L29 39L27 51H11L9 39Z" fill="#767E88" stroke="#3F4650" strokeWidth="2" strokeLinejoin="round" />
    <path d="M19 33L19 42L29 39" stroke="#4C535D" strokeWidth="1.5" />
    {/* Front right pebble */}
    <path d="M36 42L46 37L55 43L52 52H37L36 42Z" fill="#68707A" stroke="#3F4650" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const GoldResourceSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Back gold ingot */}
    <path d="M14 29L22 21H43L48 31L40 39H17L14 29Z" fill="#F59E0B" stroke="#854D0E" strokeWidth="2" strokeLinejoin="round" />
    <path d="M22 21H43L38 29H18L22 21Z" fill="#FDE047" />
    {/* Front left gold ingot */}
    <path d="M8 41L16 33H37L42 43L34 51H11L8 41Z" fill="#EAB308" stroke="#854D0E" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 33H37L32 41H12L16 33Z" fill="#FEF08A" />
    {/* Stacked coins on right */}
    <ellipse cx="47" cy="48" rx="9" ry="4" fill="#D97706" stroke="#854D0E" strokeWidth="1.8" />
    <ellipse cx="47" cy="44" rx="9" ry="4" fill="#F59E0B" stroke="#854D0E" strokeWidth="1.8" />
    <ellipse cx="47" cy="40" rx="9" ry="4" fill="#FACC15" stroke="#854D0E" strokeWidth="1.8" />
    <ellipse cx="47" cy="36" rx="9" ry="4" fill="#FEF08A" stroke="#854D0E" strokeWidth="1.8" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.12C17.61 16.8 16.43 17.42 15.87 17.5C15.37 17.57 14.74 17.6 14.04 17.38C13.62 17.24 13.08 17.07 12.39 16.77C9.49 15.52 7.59 12.6 7.45 12.41C7.31 12.22 6.27 10.84 6.27 9.42C6.27 8 7.01 7.3 7.28 7.01C7.55 6.72 7.87 6.65 8.07 6.65C8.27 6.65 8.46 6.65 8.63 6.66C8.81 6.67 9.05 6.59 9.29 7.16C9.53 7.75 10.12 9.17 10.19 9.32C10.26 9.47 10.31 9.64 10.21 9.83C10.12 10.03 10.07 10.15 9.92 10.32C9.77 10.49 9.61 10.71 9.48 10.84C9.33 10.99 9.18 11.15 9.35 11.44C9.52 11.73 10.11 12.69 10.98 13.46C12.1 14.46 13.04 14.77 13.34 14.92C13.63 15.07 13.81 15.04 13.98 14.85C14.15 14.65 14.72 13.98 14.92 13.69C15.12 13.4 15.32 13.45 15.59 13.55C15.86 13.65 17.3 14.36 17.6 14.5C17.89 14.65 18.09 14.72 18.16 14.85C18.23 14.98 18.23 15.44 17.85 16.12Z" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69A4.83 4.83 0 0 1 15.82 2H12.42V15.63A2.89 2.89 0 0 1 9.53 18.52A2.89 2.89 0 0 1 6.64 15.63A2.89 2.89 0 0 1 9.53 12.74C9.83 12.74 10.12 12.79 10.39 12.88V9.41A6.34 6.34 0 0 0 9.53 9.35A6.28 6.28 0 0 0 3.25 15.63A6.28 6.28 0 0 0 9.53 21.91A6.28 6.28 0 0 0 15.81 15.63V8.73A8.21 8.21 0 0 0 20.6 10.27V6.87A4.9 4.9 0 0 1 19.59 6.69Z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
  </svg>
);
