'use client';

import { createContext, useContext, useMemo } from 'react';
import { localePath } from './config';

const LanguageContext = createContext(null);

export default function LanguageProvider({ lang, dictionary, children }) {
  const value = useMemo(() => ({
    lang,
    t: dictionary,
    href: (path) => localePath(lang, path),
  }), [lang, dictionary]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage harus dipakai di dalam LanguageProvider');
  return value;
}
