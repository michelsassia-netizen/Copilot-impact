// Minimal spiritual mark — a thin vèvè-inspired ring with four cardinal
// sacred-point dots, a stripped-down tanbou silhouette, and a single
// music note rising from the drum head as "the beat ascending."
// Stays monochrome (uses currentColor) so it tints with the parent.

export function TanbouRays() {
  return (
    <svg
      className="tanbou-rays"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer vèvè ring */}
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />

      {/* Inner dotted sacred-geometry ring */}
      <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1.5 4" opacity="0.35" />

      {/* Faint cardinal cross — barely there */}
      <line x1="60" y1="10" x2="60" y2="22" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="60" y1="98" x2="60" y2="110" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="10" y1="60" x2="22" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="98" y1="60" x2="110" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />

      {/* Four vèvè sacred-point dots on the ring */}
      <circle cx="60" cy="5"   r="1.3" fill="currentColor" />
      <circle cx="60" cy="115" r="1.3" fill="currentColor" />
      <circle cx="5"  cy="60"  r="1.3" fill="currentColor" />
      <circle cx="115" cy="60" r="1.3" fill="currentColor" />

      {/* Small diagonal flourishes — spiritual dots */}
      <circle cx="21" cy="21" r="0.9" fill="currentColor" opacity="0.55" />
      <circle cx="99" cy="21" r="0.9" fill="currentColor" opacity="0.55" />
      <circle cx="21" cy="99" r="0.9" fill="currentColor" opacity="0.55" />
      <circle cx="99" cy="99" r="0.9" fill="currentColor" opacity="0.55" />

      {/* Tanbou — stripped to essentials: head + tapered body */}
      <ellipse cx="60" cy="56" rx="13" ry="2.8" fill="currentColor" opacity="0.95" />
      <path d="M 47 56 L 50 88 L 70 88 L 73 56 Z" fill="currentColor" />
      {/* One hairline rope-wrap for the drum detail */}
      <line x1="49.5" y1="70" x2="70.5" y2="70" stroke="#000" strokeWidth="0.4" opacity="0.35" />

      {/* Music note — stem rising from the drum head, note head tilted */}
      <line x1="60" y1="56" x2="60" y2="30" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="56.5" cy="31.5" rx="3.6" ry="2.6" fill="currentColor" transform="rotate(-18 56.5 31.5)" />
    </svg>
  );
}
