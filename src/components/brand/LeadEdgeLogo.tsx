import React from 'react';

export interface LeadEdgeLogoProps {
  variant?: 'horizontal' | 'stacked' | 'monogram';
  colorMode?: 'default' | 'white' | 'black';
  showDescriptor?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const MONOGRAM_SIZES = {
  xs: 26,
  sm: 34,
  md: 44,
  lg: 64,
  xl: 96,
};

/**
 * Geometric LE Monogram SVG matching the exact brand identity:
 * - Upper-left bold geometric uppercase L
 * - Lower-right bold geometric uppercase E with 45-degree beveled shoulder
 * - Razor-sharp electric-lime diagonal blade separating both letters
 */
export function LeadEdgeMonogram({
  size = 36,
  colorMode = 'default',
  className = '',
}: {
  size?: number;
  colorMode?: 'default' | 'white' | 'black';
  className?: string;
}) {
  const letterFill = colorMode === 'black' ? '#050505' : '#FFFFFF';
  const bladeFill =
    colorMode === 'black'
      ? '#050505'
      : colorMode === 'white'
      ? '#FFFFFF'
      : '#C8FF32';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Bold Geometric Upper-Left L */}
      <path
        d="M20 14H40V40H58L42 56H20V14Z"
        fill={letterFill}
      />

      {/* Sharp Diagonal Electric-Lime Blade */}
      <path
        d="M14 94L50 51L96 12L57 58L14 94Z"
        fill={bladeFill}
      />

      {/* Bold Geometric Lower-Right E with Parallel Diagonal Bevel */}
      <path
        d="M72 44H102V59H75V68H97V82H75V91H102V106H57V59L72 44Z"
        fill={letterFill}
      />
    </svg>
  );
}

export function LeadEdgeLogo({
  variant = 'horizontal',
  colorMode = 'default',
  showDescriptor = true,
  size = 'sm',
  className = '',
}: LeadEdgeLogoProps) {
  const iconSize = MONOGRAM_SIZES[size];
  const leadColor = colorMode === 'black' ? 'text-[#050505]' : 'text-white';
  const edgeColor =
    colorMode === 'black'
      ? 'text-[#050505]'
      : colorMode === 'white'
      ? 'text-white'
      : 'text-[#C8FF32]';
  const descriptorColor =
    colorMode === 'black' ? 'text-[#050505]/70' : 'text-[#A1A1A1]';

  if (variant === 'monogram') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <LeadEdgeMonogram size={iconSize} colorMode={colorMode} />
      </span>
    );
  }

  if (variant === 'stacked') {
    const wordSize =
      size === 'xl'
        ? 'text-4xl sm:text-5xl'
        : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : size === 'md'
        ? 'text-2xl'
        : 'text-xl';

    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <LeadEdgeMonogram size={iconSize} colorMode={colorMode} className="mb-2.5" />
        <div className={`font-display font-extrabold tracking-[-0.03em] leading-none ${wordSize}`}>
          <span className={leadColor}>Lead</span>
          <span className={edgeColor}>Edge</span>
        </div>
        {showDescriptor && (
          <span
            className={`font-sans font-medium uppercase tracking-[0.28em] text-[10px] sm:text-[11px] mt-1.5 leading-none ${descriptorColor}`}
          >
            MARKETING AGENCY
          </span>
        )}
      </div>
    );
  }

  // Horizontal lockup (Navbar / Footer / Contact)
  const wordSize =
    size === 'lg'
      ? 'text-2xl sm:text-[1.65rem]'
      : size === 'md'
      ? 'text-xl sm:text-[1.35rem]'
      : 'text-lg sm:text-[1.22rem]';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none shrink-0 ${className}`}>
      <LeadEdgeMonogram size={iconSize} colorMode={colorMode} />
      <div className="flex flex-col text-left justify-center">
        <div className={`font-display font-extrabold tracking-[-0.03em] leading-none ${wordSize}`}>
          <span className={leadColor}>Lead</span>
          <span className={edgeColor}>Edge</span>
        </div>
        {showDescriptor && (
          <span
            className={`font-sans font-semibold uppercase tracking-[0.24em] text-[9px] sm:text-[9.5px] mt-1 leading-none ${descriptorColor}`}
          >
            MARKETING AGENCY
          </span>
        )}
      </div>
    </div>
  );
}
