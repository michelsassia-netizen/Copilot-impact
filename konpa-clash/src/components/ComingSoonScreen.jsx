import { SponsorBand } from './SponsorBand.jsx';
import { useT } from '../lib/i18n.jsx';

export function ComingSoonScreen({ icon, title, phase, blurbKey }) {
  const t = useT();
  return (
    <div className="app surface-light with-tabbar">
      <div className="coming-soon">
        <div className="coming-icon" aria-hidden="true">{icon}</div>
        <h1 className="coming-title">{title}</h1>
        <div className="coming-phase">{t('coming.coming')} {phase}</div>
        <p className="coming-blurb">{t(blurbKey)}</p>
      </div>
      <SponsorBand />
    </div>
  );
}
