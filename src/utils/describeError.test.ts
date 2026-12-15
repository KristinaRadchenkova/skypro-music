import { describe, expect, it } from 'vitest';
import { describeError } from './describeError';
import { ApiError } from '@/api/http';

const FALLBACK = 'Не удалось выполнить запрос. Попробуйте позже.';

describe('describeError', () => {
  it('возвращает сообщение ApiError', () => {
    expect(describeError(new ApiError('Трек не найден', 404), FALLBACK)).toBe(
      'Трек не найден',
    );
  });

  it('возвращает сообщение обычной ошибки', () => {
    expect(describeError(new Error('Нет связи'), FALLBACK)).toBe('Нет связи');
  });

  it('возвращает запасной текст для пустого сообщения', () => {
    expect(describeError(new Error(''), FALLBACK)).toBe(FALLBACK);
  });

  it('возвращает запасной текст для неизвестного значения', () => {
    expect(describeError('строка', FALLBACK)).toBe(FALLBACK);
    expect(describeError(null, FALLBACK)).toBe(FALLBACK);
    expect(describeError(undefined, FALLBACK)).toBe(FALLBACK);
  });
});
