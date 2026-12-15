import { describe, expect, it } from 'vitest';
import { getFavoriteLabel, getPlayLabel } from './labels';

describe('getFavoriteLabel', () => {
  it('предлагает убрать трек, если он в избранном', () => {
    expect(getFavoriteLabel(true)).toBe('Убрать трек из избранного');
  });

  it('предлагает добавить трек, если его нет в избранном', () => {
    expect(getFavoriteLabel(false)).toBe('Добавить трек в избранное');
  });
});

describe('getPlayLabel', () => {
  it('называет кнопку «Пауза» во время воспроизведения', () => {
    expect(getPlayLabel(true)).toBe('Пауза');
  });

  it('называет кнопку «Играть», когда трек на паузе', () => {
    expect(getPlayLabel(false)).toBe('Играть');
  });
});
