import { afterEach, describe, expect, it, vi } from 'vitest';
import { readStorage, writeStorage } from './storage';

describe('storage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('menyimpan dan membaca nilai', () => {
    writeStorage('theme', 'light');
    expect(readStorage('theme')).toBe('light');
  });

  it('mengembalikan null bila key belum ada', () => {
    expect(readStorage('lang')).toBeNull();
  });

  it('tidak melempar error saat localStorage diblokir (mode privat)', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });

    expect(() => writeStorage('theme', 'light')).not.toThrow();
    expect(readStorage('theme')).toBeNull();
  });
});
