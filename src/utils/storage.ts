/**
 * Pembungkus localStorage. Di mode privat atau saat storage diblokir, akses localStorage
 * bisa melempar error; situs tetap jalan dengan nilai default.
 */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage tidak tersedia: pilihan hanya berlaku sampai halaman ditutup.
  }
}
