import { describe, expect, it } from 'vitest';
import { dictionary, locales } from '@/lib/i18n/dictionary';

describe('translation dictionary', () => {
  it('has an identical key set across every locale', () => {
    const [first, ...rest] = locales;
    const referenceKeys = Object.keys(dictionary[first]).sort();

    for (const locale of rest) {
      const keys = Object.keys(dictionary[locale]).sort();
      expect(keys, `locale "${locale}" is missing or has extra keys vs "${first}"`).toEqual(referenceKeys);
    }
  });

  it('has no empty translation values', () => {
    for (const locale of locales) {
      for (const [key, value] of Object.entries(dictionary[locale])) {
        expect(value.trim(), `${locale}.${key} is empty`).not.toBe('');
      }
    }
  });
});
