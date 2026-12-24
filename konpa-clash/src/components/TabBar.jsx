import { useT } from '../lib/i18n.jsx';

const TAB_KEYS = {
  home: 'nav.akey',
  lide: 'nav.lide',
  boutik: 'nav.boutik',
  profil: 'nav.profil',
};

const ICONS = { home: '🏠', lide: '🏆', boutik: '🛍️', profil: '👤' };

export function TabBar({ active, onChange }) {
  const t = useT();
  const tabs = ['home', 'lide', 'boutik', 'profil'];
  return (
    <nav className="tabbar" role="navigation" aria-label="Main navigation">
      {tabs.map((key) => (
        <button
          key={key}
          className={`tab${active === key ? ' active' : ''}`}
          onClick={() => onChange(key)}
          type="button"
        >
          <span className="tab-icon" aria-hidden="true">{ICONS[key]}</span>
          <span className="tab-label">{t(TAB_KEYS[key])}</span>
        </button>
      ))}
    </nav>
  );
}
