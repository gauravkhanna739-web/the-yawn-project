import React from 'react';
import { BrandMarkSvg } from './BrandLogo';

interface BookMockup3DProps {
  size?: 'hero' | 'showcase';
}

export const BookMockup3D: React.FC<BookMockup3DProps> = ({ size = 'hero' }) => {
  const dimensions =
    size === 'hero'
      ? 'w-[260px] h-[390px] sm:w-[300px] sm:h-[450px] lg:w-[330px] lg:h-[495px]'
      : 'w-[240px] h-[360px] sm:w-[275px] sm:h-[412px]';

  return (
    <div className="relative flex flex-col items-center justify-center py-6">
      {/* Studio orange glow behind the book */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto my-auto h-72 w-72 rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,101,13,0.55) 0%, rgba(240,75,10,0.18) 55%, transparent 80%)',
        }}
      />

      <div className="book-stage relative z-10 cursor-default">
        <div className={`book-3d relative ${dimensions}`}>
          {/* Spine (Left edge) */}
          <div
            aria-hidden="true"
            className="book-spine absolute top-0 left-0 h-full w-10 bg-gradient-to-r from-[#040B0F] via-[#0B1B24] to-[#07151D] border-l border-white/10 flex flex-col items-center justify-between py-6"
          >
            <span className="h-5 w-full bg-[#F04B0A]" />
            <span
              className="text-[10px] font-serif tracking-[0.28em] text-white/90 uppercase whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              THE YAWN · SUJESH MARUTHINTHOTATHIL
            </span>
            <span className="h-2 w-5 bg-[#FF650D]" />
          </div>

          {/* Paper Page Edges (Right edge) */}
          <div
            aria-hidden="true"
            className="book-pages absolute top-[6px] right-0 h-[calc(100%-12px)] w-9 bg-gradient-to-r from-[#E5DFD5] via-[#FAF9F6] to-[#D6CFC3] border-y border-[#D6CFC3]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(7,21,29,0.06) 0px, rgba(7,21,29,0.06) 1px, transparent 1px, transparent 3px)',
            }}
          />

          {/* Front Hardcover Jacket */}
          <div className="relative h-full w-full overflow-hidden bg-[#07151D] border border-white/15 shadow-[28px_36px_70px_-15px_rgba(0,0,0,0.75)] flex flex-col justify-between p-7 sm:p-8">
            {/* Subtle architectural studio light sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 80% 15%, rgba(255,101,13,0.16) 0%, transparent 52%), linear-gradient(155deg, rgba(255,255,255,0.07) 0%, transparent 38%, rgba(0,0,0,0.35) 100%)',
              }}
            />

            {/* Hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 border border-white/10"
            />

            {/* Top Crest */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[9px] tracking-[0.32em] uppercase text-white/60">
                THE YAWN SERIES · BOOK 01
              </span>
              <span className="h-1.5 w-8 bg-[#F04B0A]" />
            </div>

            {/* Center Emblem & Title */}
            <div className="relative z-10 flex flex-col items-center text-center my-auto py-4">
              <BrandMarkSvg variant="light" className="h-16 w-16 sm:h-20 sm:w-20 mb-5" />
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-px w-6 bg-[#F04B0A]" />
                <span className="text-[10px] tracking-[0.35em] text-white/80 uppercase">THE</span>
                <span className="h-px w-6 bg-[#F04B0A]" />
              </div>
              <h3 className="font-serif text-4xl sm:text-5xl font-bold tracking-[0.06em] text-white leading-none">
                YAWN
              </h3>
              <p className="mt-4 text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#FF650D] leading-relaxed">
                Why Performance Is Contagious
              </p>
              <div className="mt-5 h-px w-20 bg-white/15" />
              <p className="mt-3 text-[10px] tracking-[0.14em] text-white/65">
                People. Behaviour. Environments.
              </p>
            </div>

            {/* Bottom Author Lockup */}
            <div className="relative z-10 text-center border-t border-white/10 pt-4">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/90">
                Sujesh Maruthinthotathil
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact shadow under book */}
      <div
        aria-hidden="true"
        className="mt-4 h-4 w-52 sm:w-64 rounded-full bg-black/50 blur-xl"
      />
    </div>
  );
};

interface SeriesBookCoverProps {
  volume: string;
  title: string;
  subtitle: string;
  isAvailable: boolean;
}

export const SeriesBookCover: React.FC<SeriesBookCoverProps> = ({
  volume,
  title,
  subtitle,
  isAvailable,
}) => {
  if (isAvailable) {
    return (
      <div className="relative mx-auto w-48 h-72 bg-[#07151D] border border-white/15 shadow-xl flex flex-col justify-between p-5 overflow-hidden transition-transform duration-300 group-hover:-translate-y-1.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 18%, rgba(255,101,13,0.18) 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[8px] tracking-[0.28em] uppercase text-white/65">{volume}</span>
          <span className="h-1 w-5 bg-[#F04B0A]" />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <BrandMarkSvg variant="light" className="h-11 w-11 mb-3" />
          <span className="font-serif text-2xl font-bold tracking-[0.06em] text-white leading-none">
            {title}
          </span>
          <span className="mt-2 text-[9px] tracking-[0.18em] uppercase text-[#FF650D]">
            {subtitle}
          </span>
        </div>
        <div className="relative z-10 border-t border-white/10 pt-2.5 text-center">
          <span className="text-[8px] tracking-[0.18em] uppercase text-white/75">
            Sujesh Maruthinthotathil
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-48 h-72 bg-[#111820] border border-[#25313D] shadow-lg flex flex-col justify-between p-5 overflow-hidden transition-transform duration-300 group-hover:-translate-y-1.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-white/10"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[8px] tracking-[0.28em] uppercase text-white/55">{volume}</span>
        <span className="h-1 w-5 bg-white/25" />
      </div>
      <div className="relative z-10 flex flex-col items-center text-center my-auto px-2">
        <div className="h-10 w-10 border border-[#F04B0A]/50 flex items-center justify-center mb-4">
          <span className="font-serif text-base text-[#FF650D] font-semibold">Y</span>
        </div>
        <span className="font-serif text-lg font-medium text-white leading-snug">{title}</span>
        <span className="mt-2 text-[10px] text-white/60 leading-relaxed">{subtitle}</span>
      </div>
      <div className="relative z-10 border-t border-white/10 pt-2.5 text-center">
        <span className="text-[8px] tracking-[0.24em] uppercase text-[#FF650D]">
          Coming Soon
        </span>
      </div>
    </div>
  );
};
