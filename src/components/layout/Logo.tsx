import React from 'react';

const Logo = ({ className = "h-12 w-auto" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 400 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Abstract Mother and Child Icon */}
      <circle cx="50" cy="45" r="15" fill="#D4AF37" /> {/* Gold Head (Mother) */}
      <path d="M25 65C25 55 35 45 50 45C65 45 75 55 75 65V90H25V65Z" fill="#800080" /> {/* Purple Body (Mother) */}

      <circle cx="75" cy="70" r="10" fill="#D4AF37" /> {/* Gold Head (Child) */}
      <path d="M60 80C60 75 65 70 75 70C85 70 90 75 90 80V90H60V80Z" fill="#FFC0CB" /> {/* Pink Body (Child) */}

      {/* Business Name */}
      <text
        x="110"
        y="55"
        fontFamily="serif"
        fontSize="32"
        fontWeight="bold"
        fill="#800080"
      >
        HIKMAZ
      </text>
      <text
        x="110"
        y="85"
        fontFamily="sans-serif"
        fontSize="18"
        letterSpacing="2"
        fill="#D4AF37"
      >
        FAMILY ESSENTIALS
      </text>

      {/* Accent Line */}
      <rect x="110" y="62" width="200" height="2" fill="#FFC0CB" />
    </svg>
  );
};

export default Logo;
