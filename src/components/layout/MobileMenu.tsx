'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { NavItem } from '@/data/nav';
import { siteConfig } from '@/data/site';
import { LeadEdgeLogo } from '@/components/brand/LeadEdgeLogo';
import { X, ChevronDown, ArrowRight, ArrowUpRight } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  currentPath: string;
}

const SERVICES_ITEMS = [
  { title: 'All Growth Services', href: '/services', cue: 'Full-Funnel Growth' },
  { title: 'Search Engine Optimization', href: '/services/seo', cue: 'Discoverability' },
  { title: 'Pay-Per-Click Advertising', href: '/services/ppc', cue: 'Paid Acquisition' },
  { title: 'Social Media Marketing', href: '/services/social-media', cue: 'Brand Presence' },
  { title: 'Website Design & Dev', href: '/services/web-development', cue: 'Custom Next.js' },
  { title: 'Email Marketing', href: '/services/email-marketing', cue: 'Lifecycle Flows' },
  { title: 'Video & Photo Production', href: '/services/video-photo', cue: 'Creative Studio' },
];

export function MobileMenu({ isOpen, onClose, navItems, currentPath }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    firstFocusableRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      ref={menuRef}
      className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0B0B0B]/98 backdrop-blur-2xl px-6 py-6 overflow-y-auto text-white animate-in fade-in duration-200"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/[0.09] pb-4">
        <LeadEdgeLogo variant="horizontal" size="sm" />
        <button
          ref={firstFocusableRef}
          type="button"
          onClick={onClose}
          className="p-2.5 rounded-lg bg-[#171717] hover:bg-[#242424] border border-white/[0.09] text-white min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
          aria-label="Close menu"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="py-8 flex flex-col gap-5 flex-1">
        {navItems.map((item) => {
          const isServices = item.hasDropdown;
          const isActive =
            item.href === '/' ? currentPath === '/' : currentPath.startsWith(item.href);

          if (isServices) {
            return (
              <div key={item.title} className="flex flex-col border-b border-white/[0.07] pb-4">
                <button
                  type="button"
                  onClick={() => setServicesExpanded(!servicesExpanded)}
                  className="flex items-center justify-between w-full text-left font-display font-bold text-2xl tracking-tight text-white py-2"
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C8FF32] transition-transform duration-200 ${
                      servicesExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {servicesExpanded && (
                  <div className="flex flex-col gap-2.5 mt-3 pl-3 border-l border-[#C8FF32]/40">
                    {SERVICES_ITEMS.map((sub) => (
                      <Link
                        key={sub.href + sub.title}
                        href={sub.href}
                        onClick={onClose}
                        className="flex items-center justify-between py-1.5 text-sm text-[#A1A1A1] hover:text-[#C8FF32] transition-colors"
                      >
                        <span className="font-medium">{sub.title}</span>
                        <span className="text-[11px] font-mono text-[#777777]">{sub.cue}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
              className={`font-display font-bold text-2xl tracking-tight py-2 border-b border-white/[0.07] flex items-center justify-between transition-colors ${
                isActive ? 'text-[#C8FF32]' : 'text-white hover:text-[#C8FF32]'
              }`}
            >
              <span>{item.title}</span>
              <ArrowRight className="w-4 h-4 text-[#777777]" />
            </Link>
          );
        })}
      </div>

      {/* Bottom CTA & Contact */}
      <div className="pt-4 border-t border-white/[0.09] flex flex-col gap-4">
        <Link
          href="/contact"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-base transition-all"
        >
          <span>Let&apos;s Grow Together</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-between text-xs text-[#777777]">
          <span>{siteConfig.contact.email}</span>
          <span>{siteConfig.descriptor}</span>
        </div>
      </div>
    </div>
  );
}
