// SVG badge icons. Replaces the earlier emoji so unearned/earned states
// can share a design language and we can tint them per state. Each icon
// uses currentColor so the parent controls the color.

export function BadgeIcon({ kind, className = 'badge-svg' }) {
  switch (kind) {
    case 'first_win':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          {/* Trophy */}
          <path d="M16 10h16v8a8 8 0 0 1-16 0zM10 12h4v4a4 4 0 0 1-4 0zm24 0h4v4a4 4 0 0 1-4 0z" fill="currentColor"/>
          <rect x="20" y="28" width="8" height="8" fill="currentColor"/>
          <rect x="14" y="36" width="20" height="4" rx="1" fill="currentColor"/>
          <text x="24" y="22" fontFamily="Fraunces, serif" fontWeight="900" fontSize="9" textAnchor="middle" fill="#fff" opacity="0.9">1</text>
        </svg>
      );
    case 'ten_wins':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="currentColor"/>
          <text x="24" y="30" fontFamily="Fraunces, serif" fontWeight="900" fontSize="18" textAnchor="middle" fill="#fff">10</text>
        </svg>
      );
    case 'hundred_wins':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="currentColor"/>
          <circle cx="24" cy="24" r="14" fill="none" stroke="#fff" strokeWidth="1" opacity="0.6"/>
          <text x="24" y="29" fontFamily="Fraunces, serif" fontWeight="900" fontSize="13" textAnchor="middle" fill="#fff">100</text>
        </svg>
      );
    case 'streak_5':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          {/* Flame shape */}
          <path d="M24 6c-2 6-8 8-8 18a8 8 0 1 0 16 0c0-4-2-6-4-10 1 4-1 6-3 6-4 0-3-8-1-14z" fill="currentColor"/>
          <text x="24" y="42" fontFamily="Fraunces, serif" fontWeight="900" fontSize="9" textAnchor="middle" fill="currentColor">5</text>
        </svg>
      );
    case 'streak_10':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          <path d="M14 26 L22 10 L20 22 L30 22 L24 42 L26 28 L16 28 Z" fill="currentColor"/>
          <text x="38" y="14" fontFamily="Fraunces, serif" fontWeight="900" fontSize="9" textAnchor="middle" fill="currentColor">10</text>
        </svg>
      );
    case 'giant_slayer':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          {/* Sword */}
          <path d="M24 4 L28 24 L26 36 L22 36 L20 24 Z" fill="currentColor"/>
          <rect x="16" y="30" width="16" height="3" fill="currentColor"/>
          <rect x="22" y="33" width="4" height="12" fill="currentColor"/>
        </svg>
      );
    case 'daily_champ':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          <rect x="8" y="12" width="32" height="28" rx="3" fill="currentColor" opacity="0.2"/>
          <rect x="8" y="12" width="32" height="8" fill="currentColor"/>
          <rect x="14" y="7" width="3" height="10" fill="currentColor"/>
          <rect x="31" y="7" width="3" height="10" fill="currentColor"/>
          <text x="24" y="33" fontFamily="Fraunces, serif" fontWeight="900" fontSize="12" textAnchor="middle" fill="currentColor">★</text>
        </svg>
      );
    case 'diaspora_champ':
      return (
        <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 24h32M24 8c6 6 6 26 0 32M24 8c-6 6-6 26 0 32" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="24" cy="24" r="4" fill="currentColor"/>
        </svg>
      );
    default:
      return <svg className={className} viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="12" fill="currentColor"/></svg>;
  }
}
