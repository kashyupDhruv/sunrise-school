import React from 'react';

interface SchoolCrestProps {
  className?: string;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({ className = 'w-11 h-11' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield Outer */}
      <path
        d="M32 4L8 13.5V31.5C8 46.8 18.2 57.6 32 61C45.8 57.6 56 46.8 56 31.5V13.5L32 4Z"
        fill="#1E3A8A"
        stroke="#D4AF37"
        strokeWidth="2.8"
      />
      {/* Inner Accent Border */}
      <path
        d="M32 9L13 16.5V31.5C13 43.5 21 52.3 32 55.4C43 52.3 51 43.5 51 31.5V16.5L32 9Z"
        stroke="#E5C158"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Sun Rays */}
      <path
        d="M32 15V19M23 18.5L25.5 21.5M41 18.5L38.5 21.5M19.5 26H23.5M40.5 26H44.5"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Rising Sun */}
      <circle cx="32" cy="28" r="6.5" fill="#D4AF37" />
      {/* Open Book */}
      <path
        d="M19 36.5C23.5 34.5 28 35.5 32 38.5C36 35.5 40.5 34.5 45 36.5V46C40.5 44 36 45 32 47.5C28 45 23.5 44 19 46V36.5Z"
        fill="#FFFFFF"
      />
      <path d="M32 38.5V47.5" stroke="#1E3A8A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};
