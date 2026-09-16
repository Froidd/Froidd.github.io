import { createContext, useContext } from 'react';

export const LanguageContext = createContext(null);

/** Returns { lang, setLang, t, pick } — see LanguageProvider. */
export const useLang = () => useContext(LanguageContext);
