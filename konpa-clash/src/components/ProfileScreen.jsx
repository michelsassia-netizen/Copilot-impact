// Screen: Profile. Trilingual chrome; level titles come from translations.

import { useStats } from '../hooks/useStats.js';
import { levelFromXp, BADGE_META } from '../data/levels.js';
import { SponsorBand } from './SponsorBand.jsx';
import { BadgeIcon } from './BadgeIcon.jsx';
import { useT } from '../lib/i18n.jsx';

export function ProfileScreen({ user, isGuest, onSignIn, onSignOut, refreshKey }) {
  const t = useT();
  const { stats, profile, badges, loading } = useStats({ user, isGuest, refreshKey });
  const lvl = levelFromXp(stats.xp);
  const winRate = stats.matches_played > 0 ? Math.round((stats.wins / stats.matches_played) * 100) : 0;

  return (
    <div className="app surface-light with-tabbar fade-in">
      <div className="profile">
        <div className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar" aria-hidden="true">
              {(profile?.username?.[0] || 'W').toUpperCase()}
            </div>
            <div className="profile-id">
              <div className="profile-name">
                {profile?.username || t('profile.guest_name')} <span className="profile-flag">🇭🇹</span>
              </div>
              <div className="profile-level">
                {t('profile.nivo')} {lvl.level} · {t(`level.${lvl.level}`)}
              </div>
            </div>
          </div>

          <div className="xp-bar">
            <div className="xp-bar-fill" style={{ width: `${Math.round((lvl.into / lvl.span) * 100)}%` }} />
          </div>
          <div className="xp-label">{lvl.label}</div>

          <div className="profile-stats">
            <div className="profile-stat">
              <div className="profile-stat-val">{stats.coins.toLocaleString()}</div>
              <div className="profile-stat-label">{t('profile.pwen')}</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-val">{stats.wins}</div>
              <div className="profile-stat-label">{t('profile.kouwon')}</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-val">—</div>
              <div className="profile-stat-label">{t('profile.pozisyon')}</div>
            </div>
          </div>
        </div>

        <div className="profile-secondary">
          <div className="profile-secondary-tile">
            <div className="profile-secondary-val">🔥 {stats.win_streak}</div>
            <div className="profile-secondary-label">{t('profile.streak_current')}</div>
          </div>
          <div className="profile-secondary-tile">
            <div className="profile-secondary-val">🏅 {stats.best_win_streak}</div>
            <div className="profile-secondary-label">{t('profile.streak_best')}</div>
          </div>
          <div className="profile-secondary-tile">
            <div className="profile-secondary-val">{stats.matches_played}</div>
            <div className="profile-secondary-label">{t('profile.matches')}</div>
          </div>
          <div className="profile-secondary-tile">
            <div className="profile-secondary-val">{winRate}%</div>
            <div className="profile-secondary-label">{t('profile.win_rate')}</div>
          </div>
        </div>

        <h3 className="profile-section-title">{t('profile.badges')}</h3>
        <div className="badges-grid">
          {Object.keys(BADGE_META).map((k) => {
            const has = badges.includes(k);
            return (
              <div key={k} className={`badge${has ? ' earned' : ''}`}>
                <BadgeIcon kind={k} />
                <span className="badge-label">{t(`badge.${k}`)}</span>
              </div>
            );
          })}
        </div>

        {isGuest && (
          <div className="guest-cta">
            <p className="guest-cta-title">{t('profile.guest_cta_title')}</p>
            <p className="guest-cta-body">{t('profile.guest_cta_body')}</p>
            <button className="cta cta-primary" onClick={onSignIn} type="button">
              {t('profile.guest_cta_action')}
            </button>
          </div>
        )}

        {!isGuest && user && (
          <button className="cta cta-secondary profile-signout" onClick={onSignOut} type="button">
            {t('profile.signout')}
          </button>
        )}

        {loading && <div className="profile-loading">{t('profile.loading')}</div>}
      </div>
      <SponsorBand />
    </div>
  );
}
