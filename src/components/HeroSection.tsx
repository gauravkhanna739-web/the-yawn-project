import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BookMockup3D } from './BookMockup3D';
import { BRAND_CONTACT } from '../content/siteContent';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] bg-[#07151D] text-white pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden flex items-center"
    >
      {/* Subtle architectural dark-to-orange atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 76% 45%, rgba(240,75,10,0.18) 0%, rgba(17,24,32,0.4) 55%, transparent 100%), radial-gradient(ellipse 40% 45% at 15% 85%, rgba(255,101,13,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Subtle hairline editorial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 max-w-2xl reveal-visible">
            <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#FF650D] mb-5">
              A New Perspective on Leadership
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[0.04em] text-white leading-[1.03]">
              THE YAWN
            </h1>

            <p className="mt-3 text-base sm:text-lg font-medium tracking-[0.22em] uppercase text-white/85">
              Why Performance Is Contagious
            </p>

            <div className="mt-7 h-px w-24 bg-[#F04B0A]" />

            <p className="mt-7 text-lg sm:text-xl text-white/85 leading-relaxed font-normal max-w-xl">
              &ldquo;Great performance rarely happens in isolation. It spreads through everyday
              behaviour, shared standards and the environments leaders create.&rdquo;
            </p>

            <p className="mt-6 text-sm sm:text-base font-medium tracking-[0.06em] text-[#FF650D]">
              {BRAND_CONTACT.tagline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#the-book"
                className="inline-flex items-center justify-center gap-2.5 bg-orange-brand-gradient px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white shadow-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF650D]"
              >
                <span>Explore the Book</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#research"
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/[0.03] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:border-[#FF650D] hover:text-[#FF650D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF650D]"
              >
                <span>Discover the Research</span>
              </a>
            </div>
          </div>

          {/* Right Content: Realistic 3D Book Mockup */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <BookMockup3D size="hero" />
          </div>
        </div>
      </div>
    </section>
  );
};
