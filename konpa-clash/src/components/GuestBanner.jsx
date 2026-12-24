import { useT } from '../lib/i18n.jsx';

export function GuestBanner({ onSignIn }) {
  const t = useT();
  return (
    <div className="guest-banner" role="status">
      <span className="guest-banner-msg">{t('guest.message')}</span>
      <button className="guest-banner-btn" onClick={onSignIn} type="button">
        {t('guest.cta')}
      </button>
    </div>
  );
}
