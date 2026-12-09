import { useCallback } from 'react';
import type { Localized } from '../types/content';
import { interpolate, localize } from '../utils/localize';
import { useLanguage } from './useLanguage';

/**
 * Mengembalikan fungsi yang memilih teks konten sesuai bahasa aktif dan mengisi penanda {nama}.
 * `vars` sebaiknya objek yang stabil (misalnya contentNumbers) agar fungsi tidak dibuat ulang.
 */
export function useLocalized(vars?: Record<string, string | number>) {
  const { lang } = useLanguage();
  return useCallback((value: Localized) => interpolate(localize(value, lang), vars), [lang, vars]);
}
