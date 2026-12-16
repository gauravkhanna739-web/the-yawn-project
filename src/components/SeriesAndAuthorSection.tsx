import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SeriesBookCover } from './BookMockup3D';
import {
  BRAND_CONTACT,
  CAREER_HIGHLIGHTS,
  PERSPECTIVES_CAROUSEL,
  SERIES_BOOKS,
} from '../content/siteContent';

interface SeriesAndAuthorSectionProps {
  onNotifyBook: (bookTitle: string) => void;
}

export const SeriesAndAuthorSection: React.FC<SeriesAndAuthorSectionProps> = ({
  onNotifyBook,
}) => {
  const [perspectiveIdx, setPerspectiveIdx] = useState(0);

  const handlePrev = () => {
    setPerspectiveIdx((prev) =>
      prev === 0 ? PERSPECTIVES_CAROUSEL.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setPerspectiveIdx((prev) =>
      prev === PERSPECTIVES_CAROUSEL.length - 1 ? 0 : prev + 1,
    );
  };

  const currentPerspective = PERSPECTIVES_CAROUSEL[perspectiveIdx];

  return (
    <>
      {/* Section 7: The YAWN Series – Upcoming Books */}
      <section id="series" className="bg-[#EDEAE5] text-[#111820] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
                The Publishing Collection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.15]">
                One idea. A series of perspectives.
              </h2>
            </div>
            <p className="text-sm text-[#4A535C] max-w-md leading-relaxed">
              Conceived as an enduring library of leadership inquiry, THE YAWN SERIES explores how
              human dynamics shape enterprise performance across chapters and eras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERIES_BOOKS.map((book) => (
              <div
                key={book.id}
                className="group bg-[#FAF9F6] border border-[#DED8CE] p-8 flex flex-col justify-between transition-colors hover:border-[#F04B0A]/60"
              >
                <div>
                  <div className="mb-8 py-4 flex justify-center bg-[#EDEAE5]/60">
                    <SeriesBookCover
                      volume={book.volume}
                      title={book.title}
                      subtitle={book.subtitle}
                      isAvailable={book.isAvailable}
                    />
                  </div>

                  {/* Clean unboxed metadata */}
                  <div className="flex items-center gap-2 text-xs text-[#777777] mb-2">
                    <span className="font-semibold text-[#F04B0A] tracking-[0.14em]">
                      {book.volume}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{book.status}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#07151D]">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] uppercase text-[#777777]">
                    {book.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-[#4A535C] leading-relaxed">
                    {book.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#EDEAE5]">
                  {book.isAvailable ? (
                    <a
                      href="#the-book"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#07151D] hover:text-[#F04B0A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore Edition</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNotifyBook(`${book.volume} — ${book.title}`)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#F04B0A] hover:text-[#D93608] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Notify Me</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: About the Author */}
      <section id="author" className="bg-white text-[#111820] py-20 lg:py-28 border-b border-[#EDEAE5]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Author Editorial Monograph Plate (awaiting client-supplied portrait) */}
            <div className="lg:col-span-5">
              <div className="relative bg-[#07151D] text-white p-9 sm:p-11 border border-[#1E2B36] shadow-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-white/10"
                />
                <div className="relative z-10 flex flex-col justify-between min-h-[380px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.28em] uppercase text-[#FF650D]">
                      Author Profile
                    </span>
                    <span className="h-[2px] w-10 bg-[#F04B0A]" />
                  </div>

                  <div className="my-10">
                    <div className="h-20 w-20 border border-[#F04B0A]/60 flex items-center justify-center mb-6">
                      <span className="font-serif text-3xl font-semibold text-white tracking-wider">
                        SM
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-white leading-tight">
                      Sujesh Maruthinthotathil
                    </h3>
                    <p className="mt-2.5 text-sm text-[#FF650D] font-medium">
                      Chief Human Resources Officer · Bhima Jewels
                    </p>
                    <p className="mt-4 text-sm text-white/70 leading-relaxed">
                      Over three decades of executive Human Resources leadership across Retail,
                      Consumer Businesses, Manufacturing, and Engineering.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-white/60">Author · THE YAWN SERIES</span>
                    <a
                      href={BRAND_CONTACT.authorLinkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:text-[#FF650D] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Author Biography & Career Journey */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
                About the Author
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.15]">
                The thinking behind THE YAWN.
              </h2>

              <p className="mt-6 text-base sm:text-lg text-[#111820] leading-relaxed">
                <strong>Sujesh Maruthinthotathil</strong> is a senior Human Resources leader with
                over three decades of experience across Retail, Consumer Businesses, Manufacturing,
                and Engineering industries. He currently serves as the{' '}
                <strong>Chief Human Resources Officer at Bhima Jewels</strong>.
              </p>

              <p className="mt-4 text-base text-[#4A535C] leading-relaxed">
                Throughout his professional journey, his work has centred on talent development,
                organisational transformation, and leadership effectiveness. His inquiry into
                organisational performance revolves around a single enduring question:
              </p>

              <blockquote className="my-8 py-6 border-y border-[#EDEAE5]">
                <p className="font-serif text-xl sm:text-2xl italic text-[#07151D] leading-relaxed">
                  &ldquo;Why do some people bring out the best in others, while some environments
                  hold them back?&rdquo;
                </p>
              </blockquote>

              {/* Career Highlights */}
              <div>
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#777777] mb-4">
                  Leadership Journey Across Organisations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {CAREER_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.organisation}
                      className="py-3 border-b border-[#EDEAE5] flex flex-col"
                    >
                      <span className="font-serif text-base font-semibold text-[#07151D]">
                        {item.organisation}
                      </span>
                      <span className="text-xs text-[#777777] mt-0.5">{item.context}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#the-book"
                  className="inline-flex items-center gap-2.5 bg-orange-brand-gradient px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white shadow-md hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore the Book</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_CONTACT.authorLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#111820]/20 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#07151D] hover:border-[#F04B0A] hover:text-[#F04B0A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Perspectives That Matter (Tasteful Testimonial / Endorsement Frame) */}
      <section className="bg-[#FAF9F6] text-[#111820] py-20 lg:py-24 border-b border-[#EDEAE5]">
        <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-2">
                Endorsements &amp; Reflections
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#07151D]">
                Perspectives that matter.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous perspective"
                className="h-10 w-10 border border-[#DED8CE] bg-white flex items-center justify-center text-[#07151D] hover:border-[#F04B0A] hover:text-[#F04B0A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next perspective"
                className="h-10 w-10 border border-[#DED8CE] bg-white flex items-center justify-center text-[#07151D] hover:border-[#F04B0A] hover:text-[#F04B0A] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#EDEAE5] p-8 sm:p-12">
            <p className="font-serif text-xl sm:text-2xl italic text-[#07151D] leading-relaxed">
              &ldquo;{currentPerspective.quote}&rdquo;
            </p>

            <div className="mt-8 pt-6 border-t border-[#EDEAE5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#07151D]">{currentPerspective.name}</p>
                <p className="text-xs text-[#777777] mt-0.5">
                  {currentPerspective.designation} · {currentPerspective.organisation}
                </p>
              </div>

              <div className="flex items-center gap-2" aria-label="Slide indicators">
                {PERSPECTIVES_CAROUSEL.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPerspectiveIdx(idx)}
                    aria-label={`View perspective ${idx + 1}`}
                    className={`h-1.5 transition-all cursor-pointer ${
                      idx === perspectiveIdx ? 'w-8 bg-[#F04B0A]' : 'w-3 bg-[#DED8CE]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
