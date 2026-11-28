'use client';

import React, { useId } from 'react';

export type EdgeAiLogoVariant =
  | 'primary'
  | 'icon'
  | 'transparent'
  | 'launcher'
  | 'avatar'
  | 'loading';

export interface EdgeAiLogoProps {
  variant?: EdgeAiLogoVariant;
  size?: number;
  className?: string;
}

/**
 * Custom scalable EDGE AI SVG mark combining the LeadEdge LE monogram,
 * electric-lime diagonal blade, and metallic bevel speech bubble.
 */
export function EdgeAiLogo({
  variant = 'icon',
  size = 32,
  className = '',
}: EdgeAiLogoProps) {
  const uid = useId().replace(/:/g, '');
  const fillId = `edge-fill-${uid}`;
  const rimId = `edge-rim-${uid}`;

  const renderSymbol = (iconSize: number, isTransparent = false, isLoading = false) => (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fillId} x1="16" y1="12" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#242426" />
          <stop offset="55%" stopColor="#121213" />
          <stop offset="100%" stopColor="#09090A" />
        </linearGradient>
        <linearGradient id={rimId} x1="16" y1="14" x2="106" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4E4E7" />
          <stop offset="35%" stopColor="#C8FF32" />
          <stop offset="68%" stopColor="#71717A" />
          <stop offset="100%" stopColor="#C8FF32" />
        </linearGradient>
      </defs>

      <path
        d="M36 16H88C98.5 16 106 23.5 106 34V74C106 84.5 98.5 92 88 92H44L22 106L26 86C20 82 18 76 18 68V34C18 23.5 25.5 16 36 16Z"
        fill={isTransparent ? 'none' : `url(#${fillId})`}
        stroke={isTransparent ? '#C8FF32' : `url(#${rimId})`}
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Top-right thinking ellipsis */}
      <circle
        cx="77"
        cy="28"
        r="2.9"
        fill="#C8FF32"
        className={isLoading ? 'animate-pulse' : undefined}
      />
      <circle
        cx="86"
        cy="28"
        r="2.9"
        fill="#C8FF32"
        className={isLoading ? 'animate-pulse [animation-delay:180ms]' : undefined}
      />
      <circle
        cx="95"
        cy="28"
        r="2.9"
        fill="#C8FF32"
        className={isLoading ? 'animate-pulse [animation-delay:360ms]' : undefined}
      />

      {/* Geometric Upper-Left L */}
      <path d="M35 30H47V46H58L48 56H35V30Z" fill="#FFFFFF" />
      {/* Sharp Diagonal Electric-Lime Blade */}
      <path d="M31 79L53 53L81 29L57 57L31 79Z" fill="#C8FF32" />
      {/* Geometric Lower-Right E */}
      <path d="M67 48H86V57H69V62H83V70H69V75H86V84H58V57L67 48Z" fill="#FFFFFF" />
    </svg>
  );

  if (variant === 'primary') {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        {renderSymbol(size, false, false)}
        <div className="flex flex-col text-left leading-none">
          <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white">
            EDGE <span className="text-[#C8FF32]">AI</span>
          </span>
          <span className="text-[10px] font-sans font-medium text-[#A1A1A1] mt-0.5">
            LeadEdge Assistant
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'launcher') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderSymbol(size, false, false)}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg bg-[#141414] border border-white/10 p-0.5 shrink-0 ${className}`}
      >
        {renderSymbol(size, false, false)}
      </div>
    );
  }

  if (variant === 'loading') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderSymbol(size, false, true)}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      {renderSymbol(size, variant === 'transparent', false)}
    </div>
  );
}
