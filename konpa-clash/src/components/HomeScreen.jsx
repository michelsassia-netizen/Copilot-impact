// Screen A — Home / Splash (cream). Trilingual chrome via useT().

import { TanbouRays } from './TanbouRays.jsx';
import { BottomWave } from './BottomWave.jsx';
import { SponsorBand } from './SponsorBand.jsx';
import { GuestBanner } from './GuestBanner.jsx';
import { UserChip } from './UserChip.jsx';
import { LangSwitcher } from './LangSwitcher.jsx';
import { useT } from '../lib/i18n.jsx';

export function HomeScreen({ onStart, onPlayAll, onAbout, user, isGuest, onSignIn, onSignOut, heroSrc }) {
  const t = useT();
  return (
    <div className="app surface-light fade-in">
      <div className="home">
        <div className="home-top">
          <div className="flag-roundel" aria-label={t('home.flag_label')}>🇭🇹</div>
          <LangSwitcher compact />
          {user ? (
            <UserChip user={user} onSignOut={onSignOut} />
          ) : (
            <button className="home-menu" type="button" aria-label={t('home.menu')}>☰</button>
          )}
        </div>

        {isGuest && <GuestBanner onSignIn={onSignIn} />}

        <div className="home-hero">
          <TanbouRays />
          <div className="wordmark">
            <div className="wordmark-konpa">{t('brand.konpa')}</div>
            <div className="wordmark-clash-row">
              <span className="wordmark-clash-dash" aria-hidden="true" />
              <span className="wordmark-clash">{t('brand.clash')}</span>
              <span className="wordmark-clash-dash" aria-hidden="true" />
            </div>
            <div className="wordmark-tagline">{t('brand.tagline')}</div>
          </div>
        </div>

        <div className="album-frame" role="img" aria-label={t('home.hero_alt')}>
          <div className="album-corner tl" aria-hidden="true">✦</div>
          <div className="album-corner tr" aria-hidden="true">✦</div>
          <div className="album-corner bl" aria-hidden="true">✦</div>
          <div className="album-corner br" aria-hidden="true">✦</div>
          <div className="album-inner">
            {heroSrc ? (
              <img src={heroSrc} alt="" className="album-img" />
            ) : (
              <div className="album-placeholder">
                <div className="album-pl-icon" aria-hidden="true">💃🕺</div>
                <div className="album-pl-title">{t('home.hero_cover_title')}</div>
                <div className="album-pl-sub">{t('home.hero_cover_sub')}</div>
              </div>
            )}
          </div>
        </div>

        <div className="home-ctas">
          <button className="cta cta-primary with-ripple" onClick={onStart} type="button">
            <span>{t('home.play')}</span>
            <span className="cta-arrow" aria-hidden="true">▶</span>
          </button>
          <button className="cta cta-play-all with-ripple" onClick={onPlayAll} type="button">
            <span>{t('home.play_all')}</span>
            <span className="cta-book" aria-hidden="true">∞</span>
          </button>
          <button className="cta cta-secondary with-ripple" onClick={onAbout} type="button">
            <span>{t('home.learn')}</span>
            <span className="cta-book" aria-hidden="true">📖</span>
          </button>
        </div>
      </div>

      <BottomWave />
      <SponsorBand />
    </div>
  );
}
