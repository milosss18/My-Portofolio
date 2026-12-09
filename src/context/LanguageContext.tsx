import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from '../i18n/en';
import { id, type TranslationKey } from '../i18n/id';
import type { Lang } from '../types/content';
import { interpolate } from '../utils/localize';
import { softTransition } from '../utils/softTransition';
import { readStorage, writeStorage } from '../utils/storage';

const STORAGE_KEY = 'lang';
const dictionaries: Record<Lang, Record<TranslationKey, string>> = { id, en };

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLang(): Lang {
  return readStorage(STORAGE_KEY) === 'en' ? 'en' : 'id';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    writeStorage(STORAGE_KEY, next);
    softTransition(() => setLangState(next));
  }, []);

  const t = useCallback<LanguageContextValue['t']>(
    (key, vars) => interpolate(dictionaries[lang][key], vars),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
