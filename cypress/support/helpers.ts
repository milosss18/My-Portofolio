/** Beranda (satu-satunya halaman isi) dan satu alamat tak dikenal untuk 404. */
export const PAGES = ['/', '/alamat-tidak-ada'] as const;

/** Membuka halaman dengan preferensi yang sudah tersimpan, seperti kunjungan ulang. */
export function visitWithPrefs(
  path: string,
  prefs: { theme?: 'dark' | 'light'; lang?: 'id' | 'en' } = {},
) {
  cy.visit(path, {
    onBeforeLoad(win) {
      if (prefs.theme) win.localStorage.setItem('theme', prefs.theme);
      if (prefs.lang) win.localStorage.setItem('lang', prefs.lang);
    },
  });
}
