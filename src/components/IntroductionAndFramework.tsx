import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { BookMockup3D } from './BookMockup3D';
import { OfficialLogoPlate } from './BrandLogo';
import { BOOK_DETAILS, CORE_PILLARS } from '../content/siteContent';

interface IntroductionAndFrameworkProps {
  onOpenDiscoverBook: () => void;
  onOpenBuyBook: () => void;
}

export const IntroductionAndFramework: React.FC<IntroductionAndFrameworkProps> = ({
  onOpenDiscoverBook,
  onOpenBuyBook,
}) => {
  const [expandedPillar, setExpandedPillar] = useState<string>('people');

  return (
    <>
      {/* Section 2: Brand Introduction */}
      <section className="bg-[#FAF9F6] text-[#111820] py-20 lg:py-28 border-b border-[#EDEAE5]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-4">
                The Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.16]">
                Performance is never an isolated act.
              </h2>
              <div className="mt-8 hidden lg:block">
                <OfficialLogoPlate />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-serif text-xl sm:text-2xl text-[#111820] leading-relaxed italic">
                &ldquo;Why do some people bring out the best in others, while some environments
                hold them back? What makes high performance spread from one individual to an entire
                team?&rdquo;
              </p>

              <p className="mt-6 text-base text-[#3D464F] leading-relaxed max-w-2xl">
                THE YAWN SERIES is a research-driven leadership and organisational behaviour
                platform dedicated to understanding the human currents beneath business results.
                Rather than treating high performance as a solitary trait, our work examines how
                everyday conduct, unspoken norms, and deliberate workplace design shape collective
                capability.
              </p>

              {/* Three Visual Editorial Concepts: People, Behaviour, Environments */}
              <div className="mt-12 divide-y divide-[#EDEAE5] border-t border-b border-[#EDEAE5]">
                {CORE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.key}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#F04B0A] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="font-serif text-xl font-semibold uppercase tracking-[0.06em] text-[#07151D]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-8 text-[15px] text-[#3D464F] leading-relaxed">
                      {pillar.lead}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Introducing The Book */}
      <section id="the-book" className="bg-[#111820] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Book Showcase Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <BookMockup3D size="showcase" />
              <div className="mt-4 text-center">
                <p className="text-xs tracking-[0.2em] uppercase text-white/60">
                  Available Editions
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/90">
                  {BOOK_DETAILS.formats.join('  ·  ')}
                </p>
              </div>
            </div>

            {/* Editorial Copy Column */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#FF650D] mb-4">
                Introducing the Book
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-[1.16]">
                The book that explores the contagion of performance.
              </h2>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-serif text-2xl font-bold tracking-[0.04em] text-white">
                  {BOOK_DETAILS.title}
                </span>
                <span className="text-white/40" aria-hidden="true">
                  /
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF650D]">
                  {BOOK_DETAILS.subtitle}
                </span>
              </div>

              <p className="mt-6 text-base text-white/80 leading-relaxed max-w-2xl">
                {BOOK_DETAILS.overview}
              </p>

              {/* Structured Editorial Specifications */}
              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF650D] mb-2">
                    Central Concept
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {BOOK_DETAILS.centralConcept}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF650D] mb-2">
                    Research Foundation
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {BOOK_DETAILS.researchFoundation}
                  </p>
                </div>
              </div>

              {/* Key Themes */}
              <div className="mt-8 border-t border-white/10 pt-7">
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white/60 mb-4">
                  Key Themes Explored
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {BOOK_DETAILS.keyThemes.map((theme, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                      <span className="mt-2 h-1.5 w-1.5 bg-[#F04B0A] shrink-0" aria-hidden="true" />
                      <span className="leading-relaxed">{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenDiscoverBook}
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:border-[#FF650D] hover:text-[#FF650D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Discover the Book</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBuyBook}
                  className="inline-flex items-center justify-center gap-2.5 bg-orange-brand-gradient px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white shadow-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Buy the Book</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Key Ideas & Framework */}
      <section className="bg-white text-[#111820] py-20 lg:py-28 border-b border-[#EDEAE5]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
              The YAWN Framework
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.16]">
              What makes performance contagious?
            </h2>
            <p className="mt-4 text-base text-[#4A535C] leading-relaxed">
              Organisational momentum emerges where three forces reinforce one another daily.
              Select any pillar below to examine its role in shaping team effectiveness.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CORE_PILLARS.map((pillar) => {
              const isSelected = expandedPillar === pillar.key;
              return (
                <button
                  key={pillar.key}
                  type="button"
                  onClick={() => setExpandedPillar(pillar.key)}
                  aria-expanded={isSelected}
                  className={`group text-left p-8 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#07151D] text-white border-[#07151D] shadow-xl'
                      : 'bg-[#FAF9F6] text-[#111820] border-[#EDEAE5] hover:border-[#F04B0A]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className={`text-xs font-semibold tracking-[0.22em] tabular-nums ${
                          isSelected ? 'text-[#FF650D]' : 'text-[#F04B0A]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span
                        className={`h-[2px] w-10 transition-all duration-300 ${
                          isSelected ? 'bg-[#FF650D] w-14' : 'bg-[#D93608]/40 group-hover:bg-[#F04B0A]'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-serif text-2xl font-semibold uppercase tracking-[0.06em] ${
                        isSelected ? 'text-white' : 'text-[#07151D]'
                      }`}
                    >
                      {pillar.title}
                    </h3>

                    <p
                      className={`mt-4 text-[15px] leading-relaxed ${
                        isSelected ? 'text-white/85' : 'text-[#4A535C]'
                      }`}
                    >
                      {pillar.cardDescription}
                    </p>

                    <div
                      className={`mt-6 pt-5 border-t ${
                        isSelected ? 'border-white/15' : 'border-[#EDEAE5]'
                      }`}
                    >
                      <p
                        className={`text-sm leading-relaxed ${
                          isSelected ? 'text-white/75' : 'text-[#5E6770]'
                        }`}
                      >
                        {pillar.detail}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-8 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase ${
                      isSelected ? 'text-[#FF650D]' : 'text-[#07151D] group-hover:text-[#F04B0A]'
                    }`}
                  >
                    <span>{isSelected ? 'Active Pillar' : 'Examine Pillar'}</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
