import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-[#0B0B0B] text-white flex flex-col justify-center items-center px-4 select-none">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#171717] border border-white/[0.09] text-xs font-grotesk uppercase tracking-[0.2em] text-[#A1A1A1] mb-8">
          <Compass className="w-3.5 h-3.5 text-[#C8FF32]" />
          <span>Error 404 · Route Not Found</span>
        </div>

        <div className="text-8xl sm:text-9xl font-display font-extrabold tracking-tighter text-white mb-4 leading-none select-none">
          4<span className="text-[#C8FF32]">0</span>4
        </div>

        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight mb-4">
          Page Not Located.
        </h1>

        <p className="text-base sm:text-lg font-sans text-[#A1A1A1] max-w-md mx-auto mb-10 leading-relaxed">
          The requested route does not exist or has moved. Explore our core capabilities or return to the LeadEdge home page.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#171717] text-white border border-white/[0.12] hover:border-[#C8FF32] font-sans font-medium text-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4 text-[#C8FF32]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
