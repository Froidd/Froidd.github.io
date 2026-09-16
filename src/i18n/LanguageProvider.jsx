import React, { useState, useEffect, useMemo } from 'react';
import { LanguageContext } from './context';
import { DICT, LANGS, DEFAULT_LANG } from './translations';

const STORAGE_KEY = 'froid.lang';

// Saved preference → browser language → default.
const detectLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* storage unavailable */ }
  const browser = (navigator.language || '').slice(0, 2).toLowerCase();
  return LANGS.includes(browser) ? browser : DEFAULT_LANG;
};

const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(detectLang);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    document.documentElement.lang = lang;
    document.title = DICT[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', DICT[lang].meta.description);
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: DICT[lang],
    // Resolves { es, en } objects to the active language; passes strings through.
    pick: (v) => (v && typeof v === 'object' ? (v[lang] ?? v[DEFAULT_LANG]) : v),
  }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
