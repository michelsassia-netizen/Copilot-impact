// Animated confetti burst. Renders a fixed-position layer of ~24 pieces
// that drop + rotate using CSS animations. Each piece gets a randomized
// start x/delay/duration to feel organic. One-shot per mount.

const COLORS = ['#e8b74a', '#b0202f', '#12235e', '#2fa969', '#d6303f', '#c8952f'];
const SHAPES = ['sq', 'rect', 'tri'];

function makePieces(seed) {
  const pieces = [];
  // Deterministic-ish from seed so React doesn't jitter between renders
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < 28; i++) {
    pieces.push({
      x: rnd() * 100,
      dx: (rnd() - 0.5) * 60,
      delay: rnd() * 350,
      dur: 1600 + rnd() * 1800,
      rot: Math.floor(rnd() * 720 - 360),
      size: 6 + Math.floor(rnd() * 10),
      color: COLORS[Math.floor(rnd() * COLORS.length)],
      shape: SHAPES[Math.floor(rnd() * SHAPES.length)],
    });
  }
  return pieces;
}

export function Confetti({ seed = 1, full = false }) {
  const pieces = makePieces(seed);
  return (
    <div className={`confetti-burst ${full ? 'full' : ''}`} aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`cp cp-${p.shape}`}
          style={{
            left: `${p.x}%`,
            background: p.color,
            width: p.shape === 'rect' ? `${p.size * 1.6}px` : `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}ms`,
            animationDuration: `${p.dur}ms`,
            '--dx': `${p.dx}px`,
            '--rot': `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}
