// Post-match title keys (resolved by i18n at render time).
// Returns { emoji, name, quip } where name/quip are translation keys.

export function titleKeyForScore(score, total = 10) {
  const pct = score / total;
  if (pct >= 1)    return { emoji: '👑', name: 'title.6.name', quip: 'title.6.quip' };
  if (pct >= 0.83) return { emoji: '🎧', name: 'title.5.name', quip: 'title.5.quip' };
  if (pct >= 0.66) return { emoji: '💃', name: 'title.4.name', quip: 'title.4.quip' };
  if (pct >= 0.5)  return { emoji: '🎶', name: 'title.3.name', quip: 'title.3.quip' };
  if (pct >= 0.33) return { emoji: '😅', name: 'title.2.name', quip: 'title.2.quip' };
  return { emoji: '🚨', name: 'title.1.name', quip: 'title.1.quip' };
}
