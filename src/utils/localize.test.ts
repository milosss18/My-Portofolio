import { describe, expect, it } from 'vitest';
import { formatMonth, interpolate, localize } from './localize';

describe('localize', () => {
  it('memilih teks sesuai bahasa aktif', () => {
    const value = { id: 'Proyek', en: 'Projects' };
    expect(localize(value, 'id')).toBe('Proyek');
    expect(localize(value, 'en')).toBe('Projects');
  });
});

describe('interpolate', () => {
  it('mengganti penanda dengan nilai', () => {
    expect(interpolate('Diperbarui {month}', { month: 'Desember 2026' })).toBe(
      'Diperbarui Desember 2026',
    );
  });

  it('membiarkan penanda yang tidak punya nilai', () => {
    expect(interpolate('Halaman {path} terbuka')).toBe('Halaman {path} terbuka');
  });

  it('menerima angka', () => {
    expect(interpolate('{n} skenario', { n: 321 })).toBe('321 skenario');
  });
});

describe('formatMonth', () => {
  it('menulis bulan dalam bahasa Indonesia dan Inggris', () => {
    expect(formatMonth('2026-12', 'id')).toBe('Desember 2026');
    expect(formatMonth('2026-12', 'en')).toBe('December 2026');
  });

  it('mengembalikan nilai asli bila format salah', () => {
    expect(formatMonth('desember', 'id')).toBe('desember');
  });
});
