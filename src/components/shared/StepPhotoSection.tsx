'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ResponsiveImage } from '@/data/media';
import { ArrowRight, Layers, Eye, Smartphone, Monitor, Video } from 'lucide-react';

export type StepTransitionStyle = 'lens' | 'feed' | 'stories' | 'browser' | 'iris';

export interface StepItem {
  number: string;
  name: string;
  description: string;
  image: {
    src: string;
    alt: string;
    avifSrcSet?: string;
    webpSrcSet?: string;
    aspectRatio?: string;
  };
  deliverable: string;
}

export interface StepPhotoSectionProps {
  style: StepTransitionStyle;
  serviceTitle: string;
  steps: StepItem[];
  className?: string;
}

export function StepPhotoSection({
  style,
  serviceTitle,
  steps,
  className = '',
}: StepPhotoSectionProps) {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep] || steps[0];

  const getStyleBadge = () => {
    switch (style) {
      case 'lens':
        return { label: 'Lens Focus Mode', icon: Eye };
      case 'feed':
        return { label: 'Ad Feed Stream', icon: Layers };
      case 'stories':
        return { label: 'Vertical Story Flow', icon: Smartphone };
      case 'browser':
        return { label: 'Interactive Canvas', icon: Monitor };
      case 'iris':
        return { label: 'Cinematic Shutter', icon: Video };
    }
  };

  const badge = getStyleBadge();
  const Icon = badge.icon;

  return (
    <section className={`py-20 sm:py-28 border-b border-white/[0.09] bg-[#0B0B0B] text-white select-none ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-white/[0.09] mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-[#C8FF32]" aria-hidden="true" />
              <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#A1A1A1] font-semibold">
                HOW WE DELIVER
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              {serviceTitle} roadmap.
            </h2>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-white/[0.09] text-xs font-mono text-[#A1A1A1]">
            <Icon className="w-3.5 h-3.5 text-[#C8FF32]" />
            <span>{badge.label}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 rounded-[18px] transition-all duration-300 border flex flex-col gap-1.5 ${
                    isActive
                      ? 'bg-[#171717] border-[#C8FF32]/50 shadow-[0_0_24px_rgba(200,255,50,0.08)]'
                      : 'bg-[#171717]/45 border-white/[0.07] hover:bg-[#171717] hover:border-white/20 text-[#A1A1A1]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-grotesk font-semibold ${
                        isActive ? 'text-[#C8FF32]' : 'text-[#777777]'
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#C8FF32]" />
                    )}
                  </div>
                  <h4
                    className={`text-base font-display font-bold ${
                      isActive ? 'text-white' : 'text-[#A1A1A1]'
                    }`}
                  >
                    {step.name}
                  </h4>
                  <p className="text-xs font-sans text-[#777777] line-clamp-2 leading-relaxed">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full rounded-[24px] overflow-hidden bg-[#171717] border border-white/[0.09] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              {style === 'lens' && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition-transform duration-700 ease-out scale-100 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider border border-white/10">
                    Focal Scan Active
                  </div>
                </div>
              )}

              {style === 'feed' && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider border border-white/10">
                    Paid Creative Stream
                  </div>
                </div>
              )}

              {style === 'stories' && (
                <div className="relative aspect-[16/10] overflow-hidden flex items-center justify-center bg-[#0B0B0B] p-6">
                  <div className="relative w-64 aspect-[9/16] rounded-[22px] overflow-hidden shadow-2xl border border-white/15">
                    <Image
                      src={current.image.src}
                      alt={current.image.alt}
                      fill
                      sizes="280px"
                      className="object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex gap-1">
                      {steps.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full ${
                            i === activeStep ? 'bg-[#C8FF32]' : 'bg-white/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {style === 'browser' && (
                <div className="relative aspect-[16/10] overflow-hidden flex flex-col bg-[#0B0B0B]">
                  <div className="h-9 bg-[#171717] border-b border-white/[0.09] flex items-center px-4 gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="mx-auto px-4 py-0.5 rounded-md bg-[#242424] text-xs font-mono text-[#A1A1A1]">
                      leadedge.agency/{current.number}
                    </div>
                  </div>
                  <div className="relative flex-1 overflow-hidden">
                    <Image
                      src={current.image.src}
                      alt={current.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 700px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              {style === 'iris' && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider border border-white/10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8FF32]" />
                    Editorial Aperture
                  </div>
                </div>
              )}

              <div className="p-5 sm:p-6 bg-[#171717] border-t border-white/[0.09] flex items-center justify-between">
                <div>
                  <div className="text-xs font-grotesk text-[#777777] uppercase tracking-widest">
                    Step Output
                  </div>
                  <div className="text-sm font-display font-bold text-white mt-0.5">
                    {current.deliverable}
                  </div>
                </div>
                <div className="text-xs font-mono font-bold text-[#C8FF32]">
                  0{activeStep + 1} / 0{steps.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
