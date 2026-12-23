// Screen A — Home / Splash (cream). Polished: richer wordmark, premium
// album-cover frame around the couple slot with inner gold hairline +
// corner fleurons; everything fades in on mount.

import { TanbouRays } from './TanbouRays.jsx';
import { BottomWave } from './BottomWave.jsx';
import { SponsorBand } from './SponsorBand.jsx';
import { GuestBanner } from './GuestBanner.jsx';
import { UserChip } from './UserChip.jsx';

export function HomeScreen({ onStart, onAbout, user, isGuest, onSignIn, onSignOut, heroSrc }) {
  return (
    <div className="app surface-light fade-in">
      <div className="home">
        <div className="home-top">
          <div className="flag-roundel" aria-label="Ayiti">🇭🇹</div>
          {user ? (
            <UserChip user={user} onSignOut={onSignOut} />
          ) : (
            <button className="home-menu" type="button" aria-label="Meni">☰</button>
          )}
        </div>

        {isGuest && <GuestBanner onSignIn={onSignIn} />}

        <div className="home-hero">
          <TanbouRays />
          <div className="wordmark">
            <div className="wordmark-konpa">konpa</div>
            <div className="wordmark-clash-row">
              <span className="wordmark-clash-dash" aria-hidden="true" />
              <span className="wordmark-clash">clash</span>
              <span className="wordmark-clash-dash" aria-hidden="true" />
            </div>
            <div className="wordmark-tagline">Aprann · Jwe · Selebre</div>
          </div>
        </div>

        {/* Album-cover frame for the couple art */}
        <div className="album-frame" role="img" aria-label="Espas pou ilistrasyon koupl la">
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
                <div className="album-pl-title">Konpa Royal</div>
                <div className="album-pl-sub">Upload yon imaj isit la</div>
              </div>
            )}
          </div>
        </div>

        <div className="home-ctas">
          <button className="cta cta-primary with-ripple" onClick={onStart} type="button">
            <span>Jwe kounye a</span>
            <span className="cta-arrow" aria-hidden="true">▶</span>
          </button>
          <button className="cta cta-secondary with-ripple" onClick={onAbout} type="button">
            <span>Aprann plis</span>
            <span className="cta-book" aria-hidden="true">📖</span>
          </button>
        </div>
      </div>

      <BottomWave />
      <SponsorBand />
    </div>
  );
}
