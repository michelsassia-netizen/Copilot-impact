// Screen: magic-link login (cream). Trilingual chrome.

import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { TanbouRays } from './TanbouRays.jsx';
import { BottomWave } from './BottomWave.jsx';
import { SponsorBand } from './SponsorBand.jsx';
import { LangSwitcher } from './LangSwitcher.jsx';
import { useT } from '../lib/i18n.jsx';

export function LoginScreen({ onGuest }) {
  const t = useT();
  const { signInWithEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const [errMsg, setErrMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setState('sending');
    try {
      await signInWithEmail(email.trim());
      setState('sent');
    } catch (err) {
      setState('error');
      setErrMsg(err?.message || t('login.error_generic'));
    }
  }

  return (
    <div className="app surface-light">
      <div className="login">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <LangSwitcher compact />
        </div>
        <div className="login-hero">
          <TanbouRays />
        </div>

        <h1 className="login-title">{t('login.title')}</h1>
        <p className="login-sub">
          {t('login.sub_pre')} <strong>{t('login.sub_streak')}</strong>
          {t('login.sub_mid')} <strong>{t('login.sub_leaderboard')}</strong>
          {t('login.sub_post')}
        </p>

        {state === 'sent' ? (
          <div className="login-sent">
            <div className="login-emoji" aria-hidden="true">✉️</div>
            <p className="login-sent-title">{t('login.sent_title')}</p>
            <p className="login-note">
              {t('login.sent_body_pre')} <strong>{email}</strong>{t('login.sent_body_post')}
            </p>
            <button
              className="cta cta-secondary"
              type="button"
              onClick={() => { setState('idle'); setEmail(''); }}
            >
              {t('login.use_other_email')}
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={t('login.email_placeholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="login-input"
              disabled={state === 'sending'}
            />
            {state === 'error' && <p className="login-error">{errMsg}</p>}
            <button
              className="cta cta-primary"
              type="submit"
              disabled={state === 'sending' || !email}
            >
              {state === 'sending' ? t('login.sending') : t('login.send_link')}
            </button>
          </form>
        )}

        <div className="login-divider"><span>{t('login.or')}</span></div>

        <button className="cta cta-secondary" onClick={onGuest} type="button">
          {t('login.guest_play')}
        </button>
        <p className="login-guest-note">{t('login.guest_note')}</p>
      </div>
      <BottomWave />
      <SponsorBand />
    </div>
  );
}
