import React from 'react';

interface AiNeuralLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export function AiNeuralLogo({ className = 'w-6 h-6', size = 24, glow = true }: AiNeuralLogoProps) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {glow && (
        <span
          className="absolute inset-0 rounded-full blur-md bg-[#C8FF32]/25 pointer-events-none"
          style={{ transform: 'scale(1.15)' }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          <linearGradient id="neuralLimeMain" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#D8FF65" />
            <stop offset="100%" stopColor="#C8FF32" />
          </linearGradient>
          <linearGradient id="neuralFacetObsidian" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#242424" />
            <stop offset="100%" stopColor="#0B0B0B" />
          </linearGradient>
        </defs>

        {/* Outer Hexagonal Quantum Frame */}
        <path
          d="M16 2.5L28.5 9.7V22.3L16 29.5L3.5 22.3V9.7L16 2.5Z"
          fill="url(#neuralFacetObsidian)"
          stroke="url(#neuralLimeMain)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Inner Geometric Refraction Facets */}
        <path
          d="M16 2.5L28.5 22.3H3.5L16 2.5Z"
          stroke="#C8FF32"
          strokeWidth="0.7"
          strokeOpacity="0.35"
        />
        <path
          d="M16 29.5L3.5 9.7H28.5L16 29.5Z"
          stroke="#FFFFFF"
          strokeWidth="0.7"
          strokeOpacity="0.2"
        />

        {/* Radiant 4-Point Intelligence Star */}
        <path
          d="M16 7.5C16 12 13 16 7.5 16C13 16 16 20 16 24.5C16 20 19 16 24.5 16C19 16 16 12 16 7.5Z"
          fill="#C8FF32"
        />

        {/* Center Quantum Node */}
        <circle cx="16" cy="16" r="2.1" fill="#FFFFFF" />
        <circle cx="16" cy="16" r="1.1" fill="#050505" />
      </svg>
    </div>
  );
}
