// Circular 15s countdown. Pulses red when ≤ 5 seconds left.

const R = 28;
const C = 2 * Math.PI * R;

export function Timer({ seconds, total = 15 }) {
  const clamped = Math.max(0, Math.min(seconds, total));
  const dashOffset = C * (1 - clamped / total);
  const low = clamped <= 5 && clamped > 0;

  return (
    <div className="timer-wrap">
      <div className={`timer${low ? ' low' : ''}`} role="timer" aria-live="polite">
        <svg viewBox="0 0 66 66">
          <circle className="track" cx="33" cy="33" r={R} fill="none" strokeWidth="5" />
          <circle
            className="prog"
            cx="33"
            cy="33"
            r={R}
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="timer-num">{clamped}s</div>
      </div>
      <div className="equalizer" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bar" />
        ))}
      </div>
    </div>
  );
}
