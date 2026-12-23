// Richer tanbou (Haitian hand drum) with radiating rays.
// Polished version for the home hero — more detail in the rope wrap,
// subtle lighting on the drum body, more rays with varying lengths.

export function TanbouRays() {
  return (
    <svg
      className="tanbou-rays"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="drum-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4c76a" />
          <stop offset="0.6" stopColor="currentColor" />
          <stop offset="1" stopColor="#a67418" />
        </linearGradient>
        <linearGradient id="head-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2b3" />
          <stop offset="1" stopColor="#d9a63b" />
        </linearGradient>
      </defs>

      {/* Rays — varying lengths, staggered for dynamism */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <line x1="60" y1="2" x2="60" y2="18" />
        <line x1="40" y1="6" x2="44" y2="20" opacity="0.8" />
        <line x1="80" y1="6" x2="76" y2="20" opacity="0.8" />
        <line x1="22" y1="16" x2="32" y2="26" opacity="0.7" />
        <line x1="98" y1="16" x2="88" y2="26" opacity="0.7" />
        <line x1="12" y1="34" x2="24" y2="38" opacity="0.6" />
        <line x1="108" y1="34" x2="96" y2="38" opacity="0.6" />
      </g>

      {/* Stars dusted between the rays */}
      <g fill="currentColor" opacity="0.7">
        <circle cx="30" cy="12" r="1.2" />
        <circle cx="90" cy="14" r="1" />
        <circle cx="16" cy="28" r="1" />
        <circle cx="104" cy="28" r="1.2" />
        <circle cx="60" cy="30" r="1" />
      </g>

      {/* Drum head */}
      <ellipse cx="60" cy="48" rx="28" ry="7" fill="url(#head-grad)" stroke="#a67418" strokeWidth="1" />
      <ellipse cx="60" cy="47" rx="24" ry="4" fill="none" stroke="#a67418" strokeWidth="0.5" opacity="0.6" />

      {/* Drum body (trapezoidal) */}
      <path
        d="M 32 48 L 38 118 L 82 118 L 88 48 Z"
        fill="url(#drum-grad)"
        stroke="#815818"
        strokeWidth="1"
      />

      {/* Rope wraps */}
      <g stroke="#5a3b10" strokeWidth="0.9" fill="none">
        <path d="M 33 60 Q 60 62 87 60" />
        <path d="M 34 76 Q 60 78 86 76" />
        <path d="M 35 92 Q 60 94 85 92" />
        <path d="M 36 108 Q 60 110 84 108" />
      </g>

      {/* Vertical lacing suggestions */}
      <g stroke="#5a3b10" strokeWidth="0.6" opacity="0.6">
        <line x1="42" y1="48" x2="44" y2="118" />
        <line x1="54" y1="48" x2="53" y2="118" />
        <line x1="66" y1="48" x2="67" y2="118" />
        <line x1="78" y1="48" x2="76" y2="118" />
      </g>

      {/* Subtle highlight on the drum body */}
      <path d="M 36 54 L 40 114 L 44 114 L 40 54 Z" fill="#fff" opacity="0.25" />
    </svg>
  );
}
