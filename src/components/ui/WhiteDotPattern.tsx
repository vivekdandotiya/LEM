import React from 'react';

/**
 * Shared architectural white-canvas micro-dot grid matching HomeServicesCards and BrandPartnerMarquee.
 */
export function WhiteDotPattern() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at center, rgba(11, 11, 11, 0.12) 1px, transparent 1.2px)',
        backgroundSize: '22px 22px',
      }}
    />
  );
}
