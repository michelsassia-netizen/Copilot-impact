import { useT } from '../lib/i18n.jsx';

export function PowerUps({ used, onUse, disabled }) {
  const t = useT();
  return (
    <div className="powerups" role="group">
      <button className="power" onClick={() => onUse('5050')} disabled={disabled || used['5050']} type="button">
        <span className="power-icon">50/50</span>
        <span className="power-label">{t('q.power_5050')}</span>
      </button>
      <button className="power" onClick={() => onUse('skip')} disabled={disabled || used['skip']} type="button">
        <span className="power-icon">»»</span>
        <span className="power-label">{t('q.power_skip')}</span>
      </button>
      <button className="power" onClick={() => onUse('addTime')} disabled={disabled || used['addTime']} type="button">
        <span className="power-icon">+15s</span>
        <span className="power-label">{t('q.power_time')}</span>
      </button>
    </div>
  );
}
