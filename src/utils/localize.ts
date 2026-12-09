import type { Lang, Localized } from '../types/content';

/** Memilih teks konten sesuai bahasa aktif. */
export function localize(value: Localized, lang: Lang): string {
  return value[lang];
}

/** Mengganti penanda {nama} di teks dengan nilai yang diberikan. */
export function interpolate(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

/** Mengubah 'YYYY-MM' menjadi nama bulan dan tahun sesuai bahasa, misalnya "Desember 2026". */
export function formatMonth(yearMonth: string, lang: Lang): string {
  const [year, month] = yearMonth.split('-').map(Number);
  if (!year || !month) return yearMonth;
  const locale = lang === 'id' ? 'id-ID' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
