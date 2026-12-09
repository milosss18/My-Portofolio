import type { TranslationKey } from '../../i18n/id';

export interface NavItem {
  /** id section di beranda, dipakai sebagai anchor (/#hasil). */
  id: string;
  labelKey: TranslationKey;
}

/** 6 link navigasi; urutannya sama dengan urutan section di beranda. */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'tentang', labelKey: 'nav.about' },
  { id: 'hasil', labelKey: 'nav.results' },
  { id: 'proyek', labelKey: 'nav.projects' },
  { id: 'pengalaman', labelKey: 'nav.experience' },
  { id: 'keahlian', labelKey: 'nav.skills' },
  { id: 'kontak', labelKey: 'nav.contact' },
];
