import { describe, expect, it } from 'vitest';
import { en } from './en';
import { id } from './id';

describe('kamus teks antarmuka (NFR-11)', () => {
  it('ID dan EN punya key yang sama persis', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(id).sort());
  });

  it('tidak ada teks kosong', () => {
    for (const dict of [id, en]) {
      for (const [key, value] of Object.entries(dict)) {
        expect(value.trim(), `key ${key}`).not.toBe('');
      }
    }
  });

  it('penanda {nama} di EN sama dengan di ID', () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const key of Object.keys(id) as (keyof typeof id)[]) {
      expect(placeholders(en[key]), `key ${key}`).toEqual(placeholders(id[key]));
    }
  });
});
