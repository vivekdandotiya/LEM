import React from 'react';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { Mail, MapPin, Clock, Phone } from 'lucide-react';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact Us — LeadEdge Marketing Agency',
  description:
    'Get in touch with LeadEdge Marketing Agency. Share your website and goals, and our team will reply within one business day.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="pt-28 sm:pt-36 pb-24 sm:pb-32 bg-[#0B0B0B] text-white min-h-screen select-none border-b border-white/[0.09] relative overflow-hidden">
      <MetallicEnvironment />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT 5 COLS: Simple, Clear Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="w-2 h-2 bg-[#C8FF32]" aria-hidden="true" />
                <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF32]">
                  CONTACT US
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-[1.06] mb-5">
                Let&apos;s talk about your{' '}
                <span className="text-[#C8FF32]">growth.</span>
              </h1>

              <p className="text-base sm:text-lg font-sans text-[#A1A1A1] leading-relaxed">
                Share a few details about your business and what you need help with. Our team will review your message and reply within 24 business hours.
              </p>
            </div>

            {/* Clean Direct Contact Details */}
            <div className="space-y-4 pt-4 border-t border-white/[0.09] text-sm font-sans">
              <div className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-[#C8FF32] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-white hover:text-[#C8FF32] transition-colors font-medium"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[#C8FF32] shrink-0" />
                <span className="text-[#D4D4D4]">{siteConfig.contact.phone}</span>
              </div>

              <div className="flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-[#C8FF32] shrink-0" />
                <span className="text-[#D4D4D4]">{siteConfig.contact.address}</span>
              </div>

              <div className="flex items-center gap-3.5">
                <Clock className="w-4 h-4 text-[#C8FF32] shrink-0" />
                <span className="text-[#A1A1A1]">{siteConfig.contact.hours}</span>
              </div>
            </div>

            {/* Simple 3-Step Next Steps */}
            <div className="pt-4 border-t border-white/[0.09] space-y-2.5">
              <p className="text-xs font-grotesk font-bold uppercase tracking-[0.18em] text-[#777777]">
                What happens next
              </p>
              <ol className="space-y-2 text-sm text-[#A1A1A1] font-sans list-decimal pl-4 marker:text-[#C8FF32]">
                <li>We review your website and current goals.</li>
                <li>We send you a clear reply within 1 business day.</li>
                <li>If it&apos;s a fit, we hop on a quick 15-minute call—zero pressure.</li>
              </ol>
            </div>
          </div>

          {/* RIGHT 7 COLS: Clean, Simple Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
