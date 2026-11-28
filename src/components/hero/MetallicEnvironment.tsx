import React from 'react';

/**
 * Architectural Black Anodized Metallic Curved Environment
 * Recreates the matte obsidian sweeps, silver-grey upper-left specular ridge,
 * and precision electric-lime (#C8FF32) lower-right edge illumination.
 */
export function MetallicEnvironment({ subtle = false }: { subtle?: boolean }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none bg-[#050505]"
      aria-hidden="true"
    >
      {/* Base obsidian radial depth falloff */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #111113 0%, #0B0B0B 52%, #050505 100%)',
        }}
      />

      {/* Architectural Curved Metallic Surfaces */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 w-full h-full ${subtle ? 'opacity-70' : 'opacity-100'}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Satin Anodized Upper-Left Metallic Plate */}
          <linearGradient id="metalTopLeftPrimary" x1="0%" y1="0%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#1E1E21" />
            <stop offset="48%" stopColor="#121214" />
            <stop offset="100%" stopColor="#070708" />
          </linearGradient>

          <linearGradient id="metalTopLeftSecondary" x1="0%" y1="0%" x2="75%" y2="75%">
            <stop offset="0%" stopColor="#151517" />
            <stop offset="65%" stopColor="#0C0C0D" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          {/* Silver-Grey Specular Ridge Highlight */}
          <linearGradient id="silverRidge" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="30%" stopColor="#C4C4C8" stopOpacity="0.22" />
            <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="85%" stopColor="#9A9AA0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Satin Black Lower-Right Architectural Fold */}
          <linearGradient id="metalBottomRight" x1="25%" y1="100%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#060607" />
            <stop offset="55%" stopColor="#131315" />
            <stop offset="100%" stopColor="#1C1C1F" />
          </linearGradient>

          <linearGradient id="metalBottomRightSecondary" x1="15%" y1="100%" x2="100%" y2="30%">
            <stop offset="0%" stopColor="#050506" />
            <stop offset="60%" stopColor="#0E0E10" />
            <stop offset="100%" stopColor="#151517" />
          </linearGradient>

          {/* Fine Electric-Lime Edge Illumination */}
          <linearGradient id="limeRidgeEdge" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8FF32" stopOpacity="0" />
            <stop offset="22%" stopColor="#C8FF32" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#C8FF32" stopOpacity="0.95" />
            <stop offset="82%" stopColor="#D8FF65" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C8FF32" stopOpacity="0" />
          </linearGradient>

          {/* Controlled Optical Edge Filters */}
          <filter id="silverBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="limeHaloBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        {/* 1. UPPER-LEFT SECONDARY FOLD */}
        <path
          d="M -40 -40 L 820 -40 C 610 190 360 360 -40 490 Z"
          fill="url(#metalTopLeftSecondary)"
          opacity="0.92"
        />
        <path
          d="M 800 -20 C 595 195 345 360 -20 480"
          fill="none"
          stroke="url(#silverRidge)"
          strokeWidth="1.2"
          opacity="0.45"
        />

        {/* 2. UPPER-LEFT PRIMARY SWEEPING ANODIZED CURVE */}
        <path
          d="M -40 -40 L 580 -40 C 440 135 235 265 -40 360 Z"
          fill="url(#metalTopLeftPrimary)"
        />
        {/* Soft specular reflection along upper-left curve */}
        <path
          d="M 565 -25 C 425 140 225 265 -20 355"
          fill="none"
          stroke="url(#silverRidge)"
          strokeWidth="6"
          filter="url(#silverBlur)"
          opacity="0.35"
        />
        <path
          d="M 565 -25 C 425 140 225 265 -20 355"
          fill="none"
          stroke="url(#silverRidge)"
          strokeWidth="1.6"
        />

        {/* 3. LOWER-RIGHT SECONDARY GRAPHITE FOLD */}
        <path
          d="M 1640 940 L 420 940 C 860 870 1240 675 1560 190 L 1640 190 Z"
          fill="url(#metalBottomRightSecondary)"
        />
        <path
          d="M 440 925 C 865 860 1235 668 1555 200"
          fill="none"
          stroke="url(#silverRidge)"
          strokeWidth="1"
          opacity="0.2"
        />

        {/* 4. LOWER-RIGHT PRIMARY CURVED SURFACE + ELECTRIC-LIME RIM */}
        <path
          d="M 1640 940 L 760 940 C 1105 855 1390 665 1620 265 L 1640 265 Z"
          fill="url(#metalBottomRight)"
        />
        {/* Tight subtle electric-lime optical rim bloom */}
        <path
          d="M 780 932 C 1110 850 1390 662 1615 275"
          fill="none"
          stroke="url(#limeRidgeEdge)"
          strokeWidth="12"
          filter="url(#limeHaloBlur)"
          opacity="0.34"
        />
        {/* Razor-sharp electric-lime edge reflection */}
        <path
          d="M 780 932 C 1110 850 1390 662 1615 275"
          fill="none"
          stroke="url(#limeRidgeEdge)"
          strokeWidth="1.9"
        />
      </svg>

      {/* Center calm vignette preserving contrast behind headline */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle 680px at 38% 48%, rgba(5, 5, 5, 0.45), transparent 72%)',
        }}
      />
    </div>
  );
}
