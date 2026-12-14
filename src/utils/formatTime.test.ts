import { describe, expect, it } from 'vitest';
import { formatTime } from './formatTime';

describe('formatTime', () => {
  it('округляет секунды до целого и добавляет ноль', () => {
    expect(formatTime(65.7)).toBe('1:05');
  });

  it('форматирует ноль', () => {
    expect(formatTime(0)).toBe('0:00');
  });

  it('форматирует длительность больше часа', () => {
    expect(formatTime(3725)).toBe('62:05');
  });

  it('не добавляет ноль для секунд от 10', () => {
    expect(formatTime(75)).toBe('1:15');
  });

  it('возвращает 0:00 для отрицательного значения', () => {
    expect(formatTime(-10)).toBe('0:00');
  });

  it('возвращает 0:00 для NaN и Infinity', () => {
    expect(formatTime(Number.NaN)).toBe('0:00');
    expect(formatTime(Number.POSITIVE_INFINITY)).toBe('0:00');
  });
});
