// Screen C — Reward (light cream). Trilingual chrome.

import { Confetti } from './Confetti.jsx';
import { SponsorBand } from './SponsorBand.jsx';
import { useT } from '../lib/i18n.jsx';

export function RewardScreen({
  correct, timedOut, skipped,
  question, earnedPwen,
  index, total, correctCount, totalPwen,
  onContinue, isLast,
}) {
  const t = useT();
  const showConfetti = correct;

  let title, sub;
  if (correct) { title = t('reward.bravo'); sub = t('reward.correct_sub'); }
  else if (skipped) { title = t('reward.skipped'); sub = t('reward.skipped_sub'); }
  else if (timedOut) { title = t('reward.timeout'); sub = t('reward.timeout_sub'); }
  else { title = t('reward.wrong'); sub = t('reward.wrong_sub'); }

  return (
    <div className="app surface-light">
      {showConfetti && <Confetti />}
      <div className="reward">
        <h1 className={`reward-title${correct ? '' : ' wrong'}`}>{title}</h1>
        <div className="reward-sub">{sub}</div>

        {!correct && !skipped && !timedOut && (
          <div className="reward-correct-note">
            <strong>{question.options[question.correctIndex]}</strong>
          </div>
        )}

        <div className={`reward-coin${correct ? '' : ' wrong'}`}>
          <div className="reward-coin-num">{correct ? `+${earnedPwen}` : '+0'}</div>
          <div className="reward-coin-label">{t('reward.pwen')}</div>
        </div>

        <div className="reward-stats">
          <div className="reward-stat">
            <div className="reward-stat-label">{t('reward.stat_kesyon')}</div>
            <div className="reward-stat-val">{index + 1}/{total}</div>
          </div>
          <div className="reward-stat">
            <div className="reward-stat-label">{t('reward.stat_bon')}</div>
            <div className="reward-stat-val">{correctCount}</div>
          </div>
          <div className="reward-stat">
            <div className="reward-stat-label">{t('reward.stat_pwen_total')}</div>
            <div className="reward-stat-val">{totalPwen}</div>
          </div>
        </div>

        <button className="cta cta-primary reward-cta" onClick={onContinue} type="button">
          {isLast ? t('reward.see_result') : t('reward.kontinye')}
        </button>
      </div>
      <SponsorBand />
    </div>
  );
}
