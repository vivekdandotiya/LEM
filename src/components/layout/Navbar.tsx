'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primaryNavItems } from '@/data/nav';
import { MEGAMENU_COLUMNS } from '@/data/megamenu';
import { LeadEdgeLogo } from '@/components/brand/LeadEdgeLogo';
import { MobileMenu } from '@/components/layout/MobileMenu';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Zap,
  Sparkles,
  Layout,
  Mail,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const dropdownTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 24);

      if (currentScrollY > 140) {
        if (currentScrollY > lastScrollYRef.current + 12) {
          setIsVisible(false);
          setIsServicesOpen(false);
        } else if (currentScrollY < lastScrollYRef.current - 12) {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  const handleServicesMouseEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setIsServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 200);
  };

  const serviceColumns = MEGAMENU_COLUMNS.filter((col) => col.id !== 'team');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-editorial ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-[#0B0B0B]/85 backdrop-blur-md border-b border-white/[0.09] shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between"
        >
          {/* 1. Brand Logo (Exact LE Monogram + LeadEdge MARKETING AGENCY) */}
          <Link
            href="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] rounded-lg transition-opacity hover:opacity-90"
            aria-label="LeadEdge Marketing Agency - Home"
          >
            <LeadEdgeLogo variant="horizontal" size="sm" />
          </Link>

          {/* 2. Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {primaryNavItems.map((item) => {
              const isServices = item.hasDropdown;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              if (isServices) {
                return (
                  <div
                    key={item.title}
                    className="relative"
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                      className={`group flex items-center gap-1.5 py-2 text-[14.5px] font-sans font-medium tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] rounded ${
                        isServicesOpen || isActive
                          ? 'text-white'
                          : 'text-[#A1A1A1] hover:text-white'
                      }`}
                    >
                      <span className="relative">
                        {item.title}
                        {(isActive || isServicesOpen) && (
                          <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#C8FF32]" />
                        )}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isServicesOpen
                            ? 'rotate-180 text-[#C8FF32]'
                            : 'text-[#777777] group-hover:text-[#C8FF32]'
                        }`}
                      />
                    </button>

                    {/* Dark Metallic 5-Column Megamenu */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[980px] max-w-[94vw] rounded-[20px] bg-[#121212] border border-white/[0.12] shadow-[0_28px_72px_rgba(0,0,0,0.92)] p-7 transition-all duration-200 z-50 ${
                        isServicesOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                    >
                      <div className="grid grid-cols-5 gap-5 xl:gap-6">
                        {serviceColumns.map((col) => (
                          <div key={col.id} className="flex flex-col">
                            <div className="flex items-center gap-2.5 mb-3.5 pb-2.5 border-b border-white/[0.08]">
                              <span className="w-6 h-6 rounded-md bg-[#242424] border border-white/[0.08] text-[#C8FF32] flex items-center justify-center shrink-0">
                                {col.id === 'seo' && <Search className="w-3.5 h-3.5" />}
                                {col.id === 'ppc' && <Zap className="w-3.5 h-3.5" />}
                                {col.id === 'social' && <Sparkles className="w-3.5 h-3.5" />}
                                {col.id === 'web-design' && <Layout className="w-3.5 h-3.5" />}
                                {col.id === 'email' && <Mail className="w-3.5 h-3.5" />}
                              </span>
                              <h3 className="font-display font-bold text-white text-[13.5px] tracking-tight">
                                {col.title}
                              </h3>
                            </div>

                            <ul className="flex flex-col gap-1">
                              {col.items.map((subItem) => (
                                <li key={subItem.label}>
                                  <Link
                                    href={subItem.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className="group/sub flex items-center justify-between text-[13.5px] font-sans font-normal text-[#D4D4D4] hover:text-[#C8FF32] hover:bg-white/[0.06] px-2.5 py-1.5 -mx-2.5 rounded-lg transition-all duration-150"
                                  >
                                    <span>{subItem.label}</span>
                                    {subItem.isNew ? (
                                      <span className="px-1.5 py-0.5 rounded bg-[#C8FF32]/15 text-[#C8FF32] text-[9px] font-semibold uppercase tracking-wider">
                                        New
                                      </span>
                                    ) : (
                                      <ChevronRight className="w-3 h-3 text-[#C8FF32] opacity-0 group-hover/sub:opacity-100 group-hover/sub:translate-x-0.5 transition-all" />
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`relative py-2 text-[14.5px] font-sans tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] rounded ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#A1A1A1] hover:text-white font-medium'
                  }`}
                >
                  <span>{item.title}</span>
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[#C8FF32]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* 3. Right Action: Electric-Lime Primary CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(200,255,50,0.08)] hover:shadow-[0_8px_28px_rgba(200,255,50,0.18)] group"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg text-white hover:bg-white/[0.06] border border-white/[0.09] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={primaryNavItems}
        currentPath={pathname}
      />
    </>
  );
}
