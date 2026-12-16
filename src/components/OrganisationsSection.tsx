import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, TRAINING_FOCUS_AREAS } from '../content/siteContent';

interface OrganisationsSectionProps {
  onOpenCorporateEnquiry: () => void;
}

export const OrganisationsSection: React.FC<OrganisationsSectionProps> = ({
  onOpenCorporateEnquiry,
}) => {
  return (
    <section
      id="organisations"
      className="relative bg-[#07151D] text-white py-20 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 88% 20%, rgba(240,75,10,0.14) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#FF650D] mb-4">
              For Organisations · Corporate Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-[1.15]">
              From individual performance to organisational excellence.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed">
              &ldquo;Understanding performance is the first step. Building environments where
              performance becomes contagious is the next.&rdquo;
            </p>

            <div className="mt-7 p-6 bg-[#111820] border border-white/10">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FF650D]">
                Leadership Training Program · In Development
              </p>
              <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                Grounded in the research and concepts of THE YAWN, our structured Leadership
                Training Program is currently in development ahead of formal launch. Organisations
                looking to strengthen leadership effectiveness and workplace culture are welcome to
                initiate early advisory discussions.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCorporateEnquiry}
                className="inline-flex items-center justify-center gap-2.5 bg-orange-brand-gradient px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white shadow-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss Corporate Training</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={getWhatsAppUrl(
                  'Hello, I would like to discuss corporate leadership training under THE YAWN SERIES.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase text-white/85 hover:border-[#FF650D] hover:text-[#FF650D] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right 6 Focus Areas */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {TRAINING_FOCUS_AREAS.map((area, idx) => (
              <div
                key={area.title}
                className="bg-[#0B1B24] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium tracking-[0.2em] text-[#FF650D] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
