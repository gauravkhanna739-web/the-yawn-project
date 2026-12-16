import React from 'react';

interface ResearchDiagramSvgProps {
  type: 'contagion' | 'behaviour' | 'environment' | 'projecty';
}

export const ResearchDiagramSvg: React.FC<ResearchDiagramSvgProps> = ({ type }) => {
  if (type === 'contagion') {
    return (
      <svg
        viewBox="0 0 480 280"
        className="w-full h-full bg-[#07151D]"
        role="img"
        aria-label="Diagram illustrating performance contagion across People, Behaviour, and Environments"
      >
        <defs>
          <radialGradient id="diag-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF650D" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#07151D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="280" fill="#07151D" />
        <circle cx="240" cy="140" r="120" fill="url(#diag-glow-1)" />
        <circle cx="240" cy="140" r="96" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" fill="none" />
        <circle cx="240" cy="140" r="64" stroke="#F04B0A" strokeOpacity="0.45" strokeWidth="1" fill="none" />
        <circle cx="240" cy="140" r="30" stroke="#FF650D" strokeWidth="1.5" fill="#111820" />
        <circle cx="240" cy="140" r="6" fill="#FF650D" />
        {/* Triad nodes */}
        <line x1="240" y1="44" x2="156" y2="188" stroke="#FFFFFF" strokeOpacity="0.2" />
        <line x1="240" y1="44" x2="324" y2="188" stroke="#FFFFFF" strokeOpacity="0.2" />
        <line x1="156" y1="188" x2="324" y2="188" stroke="#FFFFFF" strokeOpacity="0.2" />
        <circle cx="240" cy="44" r="5" fill="#FFFFFF" />
        <circle cx="156" cy="188" r="5" fill="#F04B0A" />
        <circle cx="324" cy="188" r="5" fill="#FF650D" />
        <text x="240" y="30" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.75" fontSize="9" letterSpacing="2">
          PEOPLE
        </text>
        <text x="148" y="210" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.75" fontSize="9" letterSpacing="2">
          BEHAVIOUR
        </text>
        <text x="332" y="210" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.75" fontSize="9" letterSpacing="2">
          ENVIRONMENTS
        </text>
      </svg>
    );
  }

  if (type === 'behaviour') {
    return (
      <svg
        viewBox="0 0 480 280"
        className="w-full h-full bg-[#111820]"
        role="img"
        aria-label="Diagram illustrating behavioural consistency and standard setting"
      >
        <rect width="480" height="280" fill="#111820" />
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <line x1="60" y1="60" x2="420" y2="60" />
          <line x1="60" y1="115" x2="420" y2="115" />
          <line x1="60" y1="170" x2="420" y2="170" />
          <line x1="60" y1="225" x2="420" y2="225" />
        </g>
        <path
          d="M 70 205 C 145 205, 165 135, 240 135 C 315 135, 335 72, 410 72"
          stroke="#F04B0A"
          strokeWidth="2.5"
          fill="none"
        />
        <circle cx="70" cy="205" r="5" fill="#FFFFFF" />
        <circle cx="240" cy="135" r="6" fill="#FF650D" />
        <circle cx="410" cy="72" r="5" fill="#FFFFFF" />
        <text x="70" y="238" fill="#FFFFFF" fillOpacity="0.65" fontSize="9" letterSpacing="1.8">
          DAILY SIGNAL
        </text>
        <text x="240" y="158" textAnchor="middle" fill="#FF650D" fontSize="9" letterSpacing="1.8">
          TEAM NORM
        </text>
        <text x="410" y="54" textAnchor="end" fill="#FFFFFF" fillOpacity="0.8" fontSize="9" letterSpacing="1.8">
          SHARED STANDARD
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 280"
      className="w-full h-full bg-[#07151D]"
      role="img"
      aria-label="Diagram illustrating enabling workplace environments"
    >
      <rect width="480" height="280" fill="#07151D" />
      <rect x="80" y="48" width="320" height="184" stroke="#FFFFFF" strokeOpacity="0.14" fill="none" />
      <rect x="120" y="76" width="240" height="128" stroke="#F04B0A" strokeOpacity="0.45" fill="none" />
      <rect x="168" y="106" width="144" height="68" stroke="#FF650D" strokeWidth="1.5" fill="#111820" />
      <line x1="240" y1="48" x2="240" y2="106" stroke="#FFFFFF" strokeOpacity="0.2" />
      <line x1="240" y1="174" x2="240" y2="232" stroke="#FFFFFF" strokeOpacity="0.2" />
      <text x="240" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="10" letterSpacing="2.4">
        ENABLING CLIMATE
      </text>
      <text x="240" y="34" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.6" fontSize="9" letterSpacing="2">
        CLARITY · FAIRNESS · TRUST
      </text>
    </svg>
  );
};
