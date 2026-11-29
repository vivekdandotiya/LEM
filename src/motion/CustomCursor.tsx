'use client';

import React, { useEffect, useRef } from 'react';
import { initTitaniumCursor } from './cursor';

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    return initTitaniumCursor(outer, inner);
  }, []);

  return (
    <div
      ref={outerRef}
      className="titanium-cursor"
      data-state="hidden"
      aria-hidden="true"
    >
      <div ref={innerRef} className="titanium-cursor__inner">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="titanium-cursor__svg"
        >
          <defs>
            <linearGradient id="te-graphite-grad" x1="2" y1="2" x2="29" y2="19" gradientUnits="userSpaceOnUse">
              <stop className="te-stop-top" offset="0%" stopColor="#BFC5CC" />
              <stop className="te-stop-mid" offset="46%" stopColor="#81858D" />
              <stop className="te-stop-bot" offset="100%" stopColor="#35383F" />
            </linearGradient>

            <linearGradient id="te-lime-grad" x1="2" y1="3" x2="12" y2="30" gradientUnits="userSpaceOnUse">
              <stop className="te-lime-top" offset="0%" stopColor="#DFFF80" />
              <stop className="te-lime-mid" offset="54%" stopColor="#C8FF32" />
              <stop className="te-lime-bot" offset="100%" stopColor="#8EB51D" />
            </linearGradient>

            <linearGradient id="te-sheen-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle dark outline for crisp contrast on both dark & white surfaces */}
          <path
            d="M2 2L30 16.8L17.2 19.6L12 30L2 2Z"
            fill="#101010"
            stroke="#101010"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />

          {/* 1. Titanium Graphite Metallic Upper Surface */}
          <path
            className="te-graphite-face"
            d="M2 2L30 16.8L15.2 16.6L2 2Z"
            fill="url(#te-graphite-grad)"
          />

          {/* Metallic Sheen Reflection Overlay on Hover */}
          <path
            className="te-graphite-sheen"
            d="M2 2L30 16.8L15.2 16.6L2 2Z"
            fill="url(#te-sheen-grad)"
          />

          {/* Deep Graphite Underside Bevel */}
          <path
            d="M15.2 16.6L30 16.8L17.2 19.6L12 30L15.2 16.6Z"
            fill="#35383F"
          />

          {/* 2. Narrow Pure White Internal Highlight */}
          <path
            d="M2 2L15.2 16.6L12 30L10.2 19L2 2Z"
            fill="#FFFFFF"
          />

          {/* 3. Electric Lime Lower Blade */}
          <path
            className="te-lime-face"
            d="M2 2L10.2 19L12 30L2 2Z"
            fill="url(#te-lime-grad)"
          />

          {/* Precision Spine Edge */}
          <path
            d="M2 2L15.2 16.6"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="0.65"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
