'use client';

import React from 'react';
import Link from 'next/link';
import {
  Instagram,
  Linkedin,
  Youtube,
  ArrowUpRight,
} from 'lucide-react';
import { LeadEdgeLogo } from '@/components/brand/LeadEdgeLogo';
import { siteConfig } from '@/data/site';

function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SERVICES_LINKS = [
  { label: 'Search Engine Optimization (SEO)', href: '/services/seo' },
  { label: 'Paid Advertising & PPC', href: '/services/ppc' },
  { label: 'Social Media Marketing', href: '/services/social-media' },
  { label: 'Web Development & Architecture', href: '/services/web-development' },
  { label: 'Video & Photo Production', href: '/services/video-photo' },
];

const COMPANY_LINKS = [
  { label: 'About LeadEdge', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Growth Strategies', href: '/marketing' },
  { label: 'Insights & Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#050505] text-white border-t border-white/[0.09] select-none relative overflow-hidden font-sans">
      {/* Subtle Metallic Curved Silhouette Detail */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 right-0 w-full h-72 pointer-events-none opacity-60"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="footerCurveLime" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8FF32" stopOpacity="0" />
            <stop offset="60%" stopColor="#C8FF32" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C8FF32" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 600 320 C 980 280 1260 190 1440 40 L 1440 320 Z"
          fill="#0F0F10"
        />
        <path
          d="M 600 320 C 980 280 1260 190 1440 40"
          fill="none"
          stroke="url(#footerCurveLime)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Thin Electric-Lime Accent Top Line */}
      <div
        className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C8FF32]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-12">
        {/* Top CTA Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 mb-12 border-b border-white/[0.09]">
          <div>
            <span className="text-[11px] font-grotesk uppercase tracking-[0.22em] text-[#C8FF32] font-semibold block mb-2">
              READY TO SCALE
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
              Built to lead your market.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(200,255,50,0.08)] hover:shadow-[0_8px_28px_rgba(200,255,50,0.18)] w-fit group"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Brand Identity + 3 Directory Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/[0.09]">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col justify-between max-w-md">
            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="mb-5 text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] rounded-lg"
                aria-label="Scroll to top"
              >
                <LeadEdgeLogo variant="horizontal" size="md" />
              </button>

              <p className="text-sm font-sans text-[#A1A1A1] leading-relaxed mb-6">
                {siteConfig.description}
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com/company/lead-edge-marketing"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32] text-[#A1A1A1] hover:text-[#C8FF32] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/leadedgeagency"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32] text-[#A1A1A1] hover:text-[#C8FF32] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/leadedgeagency"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-full bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32] text-[#A1A1A1] hover:text-[#C8FF32] flex items-center justify-center transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32] text-[#A1A1A1] hover:text-[#C8FF32] flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:pl-6">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-grotesk font-semibold text-white uppercase tracking-wider">
                Services
              </span>
              <ul className="flex flex-col gap-2.5">
                {SERVICES_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-sans text-[#A1A1A1] hover:text-[#C8FF32] transition-colors duration-200 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-xs font-grotesk font-semibold text-white uppercase tracking-wider">
                Agency
              </span>
              <ul className="flex flex-col gap-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-sans text-[#A1A1A1] hover:text-[#C8FF32] transition-colors duration-200 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-xs font-grotesk font-semibold text-white uppercase tracking-wider">
                Contact
              </span>
              <ul className="flex flex-col gap-2.5 text-sm text-[#A1A1A1]">
                <li>
                  <Link
                    href="/contact"
                    className="text-[#C8FF32] hover:underline font-medium inline-flex items-center gap-1"
                  >
                    Book a 15-Min Call
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="text-[#777777] text-xs leading-relaxed">
                  {siteConfig.contact.address}
                </li>
                <li className="text-[#777777] text-xs">{siteConfig.contact.hours}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#777777]">
          <p>
            © {new Date().getFullYear()} LeadEdge Marketing Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
