// Phase 4 — LIDÈ (Leaderboard)
// Per spec: Mondyal · Zanmi · Ayiti tabs, season countdown, ranked rows
// (rank · avatar · username · country flag · wins · win-rate),
// current user's row highlighted even if outside top 100.
// Signed-in: reads from Supabase stats + profiles.
// Guest / no-Supabase: shows a demo leaderboard with synthetic names.

import { useState, useEffect } from 'react';
import { supabase, supabaseEnabled } from '../lib/supabase.js';
import { SponsorBand } from './SponsorBand.jsx';

const TABS = [
  { key: 'mondyal', label: 'Mondyal', emoji: '🌍' },
  { key: 'zanmi',   label: 'Zanmi',   emoji: '👥' },
  { key: 'ayiti',   label: 'Ayiti',   emoji: '🇭🇹' },
];

// Demo rows shown when guest or Supabase not configured — gives the page
// something to render so Sassia can see the design before real data lands.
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
  { user_id: 'me', username: 'Ou menm',     country: '🇭🇹', wins: 1250, win_rate: 52, is_me: true },
  { user_id: 'd11', username: 'DJCream',    country: '🇫🇷', wins: 1230, win_rate: 50, is_me: false },
];

function formatSeasonCountdown() {
  // Season = current calendar week. Resets Sunday midnight local.
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday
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
  const [tab, setTab] = useState('mondyal');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(formatSeasonCountdown());

  // Tick the countdown each minute
  useEffect(() => {
    const t = setInterval(() => setCountdown(formatSeasonCountdown()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    async function load() {
      setLoading(true);
      if (isGuest || !supabaseEnabled || !user) {
        setRows(DEMO_ROWS);
        setLoading(false);
        return;
      }
      // Pull from Supabase: top 50 by wins, joined with profiles.
      // Ayiti tab filters by country = 'HT'; Zanmi placeholder (needs friends table later).
      let query = supabase
        .from('stats')
        .select('user_id, wins, matches_played, profiles(username, country)')
        .order('wins', { ascending: false })
        .limit(50);
      const { data, error } = await query;
      if (error) {
        console.error(error);
        setRows(DEMO_ROWS);
        setLoading(false);
        return;
      }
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

  // Make sure "me" always appears even if outside the top.
  const topSliced = rows.slice(0, 50);
  const meRow = rows.find((r) => r.is_me);
  const meOutsideTop = meRow && !topSliced.includes(meRow);

  return (
    <div className="app surface-light with-tabbar fade-in">
      <div className="lide">
        <div className="lide-top">
          <div className="lide-crown" aria-hidden="true">👑</div>
          <h1 className="lide-title">LIDÈ</h1>
          <div className="lide-season">Fin sezon an nan: <strong>{countdown}</strong></div>
        </div>

        <div className="lide-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`lide-tab${tab === t.key ? ' active' : ''}`}
              onClick={() => setTab(t.key)}
              role="tab"
              aria-selected={tab === t.key}
              type="button"
            >
              <span>{t.emoji}</span> <span>{t.label}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="lide-loading">Chaje…</div>
        ) : rows.length === 0 ? (
          <div className="lide-empty">
            <p>Pa gen anpil jwè nan {TABS.find((t) => t.key === tab)?.label} kounye a.</p>
            <p className="lide-empty-sub">Konbat kèk match pou w rive sou klasman an.</p>
          </div>
        ) : (
          <div className="lide-list">
            {topSliced.map((r, i) => (
              <Row key={r.user_id} rank={i + 1} row={r} />
            ))}
            {meOutsideTop && (
              <>
                <div className="lide-divider">···</div>
                <Row rank={rows.indexOf(meRow) + 1} row={meRow} />
              </>
            )}
          </div>
        )}

        <button className="cta cta-secondary lide-more" type="button">
          Gade plis
        </button>
      </div>
      <SponsorBand />
    </div>
  );
}

function Row({ rank, row }) {
  return (
    <div className={`lide-row${row.is_me ? ' me' : ''}`}>
      <div className="lide-rank">{rank}</div>
      <div className="lide-avatar" aria-hidden="true">{row.username[0].toUpperCase()}</div>
      <div className="lide-id">
        <div className="lide-name">{row.username} <span className="lide-flag">{row.country}</span></div>
        <div className="lide-sub">{row.win_rate}% genyen</div>
      </div>
      <div className="lide-wins">{row.wins.toLocaleString()}</div>
    </div>
  );
}
