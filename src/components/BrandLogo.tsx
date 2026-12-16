import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const BrandMarkSvg: React.FC<{ variant?: 'light' | 'dark'; className?: string }> = ({
  variant = 'light',
  className = 'h-9 w-9',
}) => {
  const armFill = variant === 'light' ? '#FFFFFF' : '#07151D';
  const uid = React.useId();

  return (
    <svg
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`yawn-orange-a-${uid}`} x1="35" y1="6" x2="82" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF650D" />
          <stop offset="55%" stopColor="#F04B0A" />
          <stop offset="100%" stopColor="#D93608" />
        </linearGradient>
        <linearGradient id={`yawn-orange-b-${uid}`} x1="42" y1="22" x2="72" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A24" />
          <stop offset="100%" stopColor="#D93608" />
        </linearGradient>
      </defs>
      {/* Left arm */}
      <polygon points="10,6 37,6 45,62 10,6" fill={armFill} opacity="0.96" />
      <polygon points="10,6 37,6 45,58 34,58" fill={armFill} />
      {/* Right arm */}
      <polygon points="83,6 110,6 75,68 62,46" fill={armFill} />
      {/* Faceted orange pillar */}
      <polygon points="37,6 68,54 75,68 75,106 42,106 42,60" fill={`url(#yawn-orange-a-${uid})`} />
      <polygon points="37,6 54,48 75,106 42,106 42,60" fill={`url(#yawn-orange-b-${uid})`} />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#07151D]';
  const subColor = variant === 'light' ? 'text-white/80' : 'text-[#111820]/80';

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <BrandMarkSvg variant={variant} className="h-8 w-8 shrink-0" />
        <span className="flex flex-col leading-none">
          <span className={`font-serif text-[17px] font-semibold tracking-[0.06em] ${textColor}`}>
            THE YAWN
          </span>
          <span className={`text-[9px] font-medium tracking-[0.34em] uppercase mt-1 ${subColor}`}>
            SERIES
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <BrandMarkSvg variant={variant} className="h-14 w-14 mb-2" />
      <span className="flex items-center gap-2.5">
        <span className="h-[1.5px] w-7 bg-[#F04B0A]" />
        <span className={`text-[10px] font-semibold tracking-[0.35em] ${textColor}`}>THE</span>
        <span className="h-[1.5px] w-7 bg-[#F04B0A]" />
      </span>
      <span className={`font-serif text-3xl font-bold tracking-[0.08em] leading-none mt-1 ${textColor}`}>
        YAWN
      </span>
      <span className={`text-[11px] font-medium tracking-[0.42em] mt-1.5 ${subColor}`}>
        SERIES
      </span>
      <span className="h-[2px] w-28 bg-[#F04B0A] mt-2" />
    </span>
  );
};

export const OfficialLogoPlate: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`inline-flex items-center justify-center bg-white p-3 border border-[#EDEAE5] shadow-sm ${className}`}
  >
    <img
      src="/assets/aistudio/1000208893_fbb1dc19.jpg"
      alt="THE YAWN SERIES official brand logo"
      className="h-20 w-20 object-contain"
      referrerPolicy="no-referrer"
    />
  </div>
);
