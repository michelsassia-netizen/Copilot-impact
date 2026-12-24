// End-of-match result (cream). Trilingual chrome; score title + quip
// pulled from translations keyed by score tier.

import { titleKeyForScore } from '../data/titles.js';
import { BADGE_META } from '../data/levels.js';
import { SponsorBand } from './SponsorBand.jsx';
import { useT } from '../lib/i18n.jsx';

export function ResultScreen({
  playerScore, opponent, opponentScore, total, results,
  totalPwen, settled, onReplay,
}) {
  const t = useT();
  const key = titleKeyForScore(playerScore, total);

  let verdictClass = 'draw';
  let verdictText = `${t('result.draw')} — ${playerScore}-${opponentScore}`;
  if (playerScore > opponentScore) {
    verdictClass = 'win';
    verdictText = t('result.win');
  } else if (playerScore < opponentScore) {
    verdictClass = 'lose';
    verdictText = `${opponent.name} ${t('result.lose_post')}`;
  }

  const emoji = results.map((r) => (r ? '🟨' : '⬛')).join('');
  const newBadges = settled?.newBadges || [];

  return (
    <div className="app surface-light">
      <div className="final">
        <div style={{ fontSize: 44 }} aria-hidden="true">{key.emoji}</div>
        <h1 className="final-title">{t(key.name)}</h1>
        <div className="final-quip">{t(key.quip)}</div>

        <div className="final-score">
          <div className={`final-side${playerScore > opponentScore ? ' win' : ''}`}>
            <div className="who">{t('result.you')} 🇭🇹</div>
            <div className="val">{playerScore}<span style={{ fontSize: 18, opacity: 0.5 }}>/{total}</span></div>
          </div>
          <div className="final-versus">{t('result.vs')}</div>
          <div className={`final-side${opponentScore > playerScore ? ' win' : ''}`}>
            <div className="who">{opponent.name} {opponent.country}</div>
            <div className="val">{opponentScore}<span style={{ fontSize: 18, opacity: 0.5 }}>/{total}</span></div>
          </div>
        </div>

        <div className={`final-verdict ${verdictClass}`}>{verdictText}</div>

        <div className="final-emoji" aria-label={`${playerScore}/${total}`}>{emoji}</div>

        <div className="settled">
          <div className="settled-row">
            <span className="settled-key">{t('result.row_pwen_earned')}</span>
            <span className="settled-val">+{settled?.coinsEarned ?? totalPwen}</span>
          </div>
          {settled && (
            <>
              <div className="settled-row">
                <span className="settled-key">{t('result.row_xp_earned')}</span>
                <span className="settled-val">+{settled.xpEarned}</span>
              </div>
              <div className="settled-row">
                <span className="settled-key">{t('result.row_total_wins')}</span>
                <span className="settled-val">🏆 {settled.stats?.wins ?? 0}</span>
              </div>
              <div className="settled-row">
                <span className="settled-key">{t('result.row_streak')}</span>
                <span className="settled-val">🔥 {settled.stats?.win_streak ?? 0}</span>
              </div>
            </>
          )}
          {!settled && (
            <div className="settled-row settled-hint">
              <span className="settled-key">{t('result.settling')}</span>
            </div>
          )}
        </div>

        {newBadges.length > 0 && (
          <div className="new-badges">
            <div className="new-badges-title">{t('result.new_badges_title')}</div>
            <div className="new-badges-row">
              {newBadges.map((k) => {
                const meta = BADGE_META[k];
                if (!meta) return null;
                return (
                  <span key={k} className="new-badge">
                    <span className="new-badge-emoji">{meta.emoji}</span>
                    <span className="new-badge-label">{t(`badge.${k}`)}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <button className="cta cta-primary reward-cta" onClick={onReplay} type="button">
          {t('result.replay')}
        </button>
      </div>
      <SponsorBand />
    </div>
  );
}
