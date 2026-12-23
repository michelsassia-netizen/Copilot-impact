// Three-way language chip: KW · FR · EN. Persists via LanguageProvider.
// Compact enough to fit in the home header top-right.

import { useLang, LANG_OPTIONS } from '../lib/i18n.jsx';

export function LangSwitcher({ compact = false }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`lang-switch${compact ? ' compact' : ''}`} role="radiogroup" aria-label="Language">
      {LANG_OPTIONS.map((opt) => (
        <button
          key={opt.code}
          className={`lang-chip${lang === opt.code ? ' active' : ''}`}
          onClick={() => setLang(opt.code)}
          type="button"
          role="radio"
          aria-checked={lang === opt.code}
          title={opt.full}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
