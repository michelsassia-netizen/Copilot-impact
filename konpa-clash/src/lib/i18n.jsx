// Trilingual framework.
// Three languages: Kreyòl (kw, default), Français (fr), English (en).
// Only the UI chrome translates — game questions stay in Kreyòl per the
// spec's "Questions are in Haitian Creole" rule.
//
// Usage:
//   import { useT } from '../lib/i18n.jsx';
//   const t = useT();
//   <button>{t('home.play')}</button>
//
// Missing keys fall back to the Kreyòl value so nothing crashes mid-copy.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { TRANSLATIONS } from './translations.js';

const LANG_KEY = 'konpa_clash_lang';
const DEFAULT_LANG = 'kw';
const SUPPORTED = ['kw', 'fr', 'en'];

const LangContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_LANG;
    const stored = localStorage.getItem(LANG_KEY);
    return SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
  });

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return;
    localStorage.setItem(LANG_KEY, next);
    setLangState(next);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      // Set html lang for screen readers + fonts
      document.documentElement.lang = lang === 'kw' ? 'ht' : lang;
    }
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
      let v = dict[key];
      if (v === undefined) {
        v = TRANSLATIONS[DEFAULT_LANG][key];
      }
      if (v === undefined) return key;
      if (vars) {
        return v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : `{${k}}`));
      }
      return v;
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  return useContext(LangContext).t;
}

export const LANG_OPTIONS = [
  { code: 'kw', label: 'KW', full: 'Kreyòl',  flag: '🇭🇹' },
  { code: 'fr', label: 'FR', full: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'EN', full: 'English',  flag: '🇺🇸' },
];
