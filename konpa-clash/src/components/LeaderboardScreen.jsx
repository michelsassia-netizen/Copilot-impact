// LIDÈ with trilingual chrome.

import { useState, useEffect } from 'react';
import { supabase, supabaseEnabled } from '../lib/supabase.js';
import { SponsorBand } from './SponsorBand.jsx';
import { useT } from '../lib/i18n.jsx';

const TAB_KEYS = [
  { key: 'mondyal', labelKey: 'lide.tab_global', emoji: '🌍' },
  { key: 'zanmi',   labelKey: 'lide.tab_friends', emoji: '👥' },
  { key: 'ayiti',   labelKey: 'lide.tab_haiti', emoji: '🇭🇹' },
];

const DEMO_ROWS = [
  { user_id: 'd1', username: 'KingKompa',   country: '🇭🇹', wins: 5450, win_rate: 78, is_me: false },
  { user_id: 'd2', username: 'QueenK',      country: '🇺🇸', wins: 4820, win_rate: 74, is_me: false },
  { user_id: 'd3', username: 'KonpaLove',   country: '🇨🇦', wins: 4100, win_rate: 72, is_me: false },
  { user_id: 'd4', username: 'MisterTabou', country: '🇫🇷', wins: 3870, win_rate: 69, is_me: false },
  { user_id: 'd5', username: 'DiasporaDJ',  country: '🇧🇪', wins: 3540, win_rate: 68, is_me: false },
  { user_id: 'd6', username: 'KarimiFanatik', country: '🇭🇹', wins: 3210, win_rate: 66, is_me: false },
  { user_id: 'd7', username: 'Djakout4Lyf', country: '🇭🇹', wins: 2980, win_rate: 65, is_me: false },
  { user_id: 'd8', username: 'TVicedis',    country: '🇺🇸', wins: 2770, win_rate: 63, is_me: false },
  { user_id: 'd9', username: 'HarmonikKid', country: '🇨🇦', wins: 2540, win_rate: 61, is_me: false },
  { user_id: 'd10', username: 'NuLookNu',   country: '🇭🇹', wins: 2380, win_rate: 60, is_me: false },
  { user_id: 'me', username: 'You',         country: '🇭🇹', wins: 1250, win_rate: 52, is_me: true },
  { user_id: 'd11', username: 'DJCream',    country: '🇫🇷', wins: 1230, win_rate: 50, is_me: false },
];

function formatSeasonCountdown() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const daysLeft = (7 - dayOfWeek) % 7 || 7;
  const end = new Date(now);
  end.setDate(now.getDate() + daysLeft);
  end.setHours(0, 0, 0, 0);
  const ms = end.getTime() - now.getTime();
  const days = Math.floor(ms / (24 * 60 * 60 * 1000));
  const hours = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const mins = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000));
  return `${days}j ${hours}h ${mins}m`;
}

export function LeaderboardScreen({ user, isGuest }) {
  const t = useT();
  const [tab, setTab] = useState('mondyal');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(formatSeasonCountdown());

  useEffect(() => {
    const id = setInterval(() => setCountdown(formatSeasonCountdown()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    async function load() {
      setLoading(true);
      if (isGuest || !supabaseEnabled || !user) {
        setRows(DEMO_ROWS);
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('stats')
        .select('user_id, wins, matches_played, profiles(username, country)')
        .order('wins', { ascending: false })
        .limit(50);
      if (error) { console.error(error); setRows(DEMO_ROWS); setLoading(false); return; }
      let mapped = (data || []).map((r) => ({
        user_id: r.user_id,
        username: r.profiles?.username || 'Jwè',
        country: r.profiles?.country === 'HT' ? '🇭🇹' :
                 r.profiles?.country === 'US' ? '🇺🇸' :
                 r.profiles?.country === 'CA' ? '🇨🇦' :
                 r.profiles?.country === 'FR' ? '🇫🇷' :
                 r.profiles?.country === 'BE' ? '🇧🇪' : '🌍',
        wins: r.wins || 0,
        win_rate: r.matches_played > 0 ? Math.round((r.wins / r.matches_played) * 100) : 0,
        is_me: r.user_id === user.id,
      }));
      if (tab === 'ayiti') mapped = mapped.filter((r) => r.country === '🇭🇹');
      setRows(mapped);
      setLoading(false);
    }
    load();
  }, [tab, user, isGuest]);

  const topSliced = rows.slice(0, 50);
  const meRow = rows.find((r) => r.is_me);
  const meOutsideTop = meRow && !topSliced.includes(meRow);
  const activeTabLabel = t(TAB_KEYS.find((x) => x.key === tab)?.labelKey || '');

  return (
    <div className="app surface-light with-tabbar fade-in">
      <div className="lide">
        <div className="lide-top">
          <div className="lide-crown" aria-hidden="true">👑</div>
          <h1 className="lide-title">{t('lide.title')}</h1>
          <div className="lide-season">{t('lide.season')} <strong>{countdown}</strong></div>
        </div>

        <div className="lide-tabs" role="tablist">
          {TAB_KEYS.map((x) => (
            <button
              key={x.key}
              className={`lide-tab${tab === x.key ? ' active' : ''}`}
              onClick={() => setTab(x.key)}
              role="tab"
              aria-selected={tab === x.key}
              type="button"
            >
              <span>{x.emoji}</span> <span>{t(x.labelKey)}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="lide-loading">{t('lide.loading')}</div>
        ) : rows.length === 0 ? (
          <div className="lide-empty">
            <p>{t('lide.empty_title', { tab: activeTabLabel })}</p>
            <p className="lide-empty-sub">{t('lide.empty_body')}</p>
          </div>
        ) : (
          <div className="lide-list">
            {topSliced.map((r, i) => <Row key={r.user_id} rank={i + 1} row={r} t={t} />)}
            {meOutsideTop && (
              <>
                <div className="lide-divider">···</div>
                <Row rank={rows.indexOf(meRow) + 1} row={meRow} t={t} />
              </>
            )}
          </div>
        )}

        <button className="cta cta-secondary lide-more" type="button">{t('lide.more')}</button>
      </div>
      <SponsorBand />
    </div>
  );
}

function Row({ rank, row, t }) {
  return (
    <div className={`lide-row${row.is_me ? ' me' : ''}`}>
      <div className="lide-rank">{rank}</div>
      <div className="lide-avatar" aria-hidden="true">{row.username[0].toUpperCase()}</div>
      <div className="lide-id">
        <div className="lide-name">{row.username} <span className="lide-flag">{row.country}</span></div>
        <div className="lide-sub">{row.win_rate}{t('lide.win_rate_suffix')}</div>
      </div>
      <div className="lide-wins">{row.wins.toLocaleString()}</div>
    </div>
  );
}
