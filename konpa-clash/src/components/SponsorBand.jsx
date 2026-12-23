import { SPONSOR_OF_DAY } from '../data/sponsor.js';
import { useT } from '../lib/i18n.jsx';

export function SponsorBand() {
  const t = useT();
  const s = SPONSOR_OF_DAY;
  return (
    <div className="sponsor-band" aria-hidden={s.isPlaceholder ? 'true' : undefined}>
      <div className="band-stripe" />
      <div className="band-inner">
        <span className="band-label">{t('sponsor.label')}</span>
        <span className="band-logo">
          {s.isPlaceholder ? t('sponsor.logo_slot') : s.brand}
        </span>
        <span className="band-tagline">
          {s.isPlaceholder ? t('sponsor.tagline') : s.tagline}
        </span>
      </div>
    </div>
  );
}
