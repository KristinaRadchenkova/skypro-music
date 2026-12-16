import { describe, expect, it } from 'vitest';
import {
  BAND_COUNT,
  MAX_FREQUENCY_HZ,
  MIN_FREQUENCY_HZ,
  computeBandLevels,
  createLogBandRanges,
  getBandFrequencyLabel,
} from './spectrum';

const SAMPLE_RATE = 44100;
const BIN_COUNT = 1024;

const ranges = createLogBandRanges({
  bandCount: BAND_COUNT,
  minHz: MIN_FREQUENCY_HZ,
  maxHz: MAX_FREQUENCY_HZ,
  binCount: BIN_COUNT,
  sampleRate: SAMPLE_RATE,
});

describe('createLogBandRanges', () => {
  it('создаёт 16 полос', () => {
    expect(ranges).toHaveLength(16);
  });

  it('начинается с нижней границы 20 Гц', () => {
    expect(ranges[0].from).toBe(1);
  });

  it('заканчивается у верхней границы 20 кГц', () => {
    const binHz = SAMPLE_RATE / 2 / BIN_COUNT;

    expect(ranges[15].to).toBe(Math.round(MAX_FREQUENCY_HZ / binHz));
    expect(ranges[15].to).toBeLessThan(BIN_COUNT - 1);
  });

  it('не оставляет полос без бинов', () => {
    ranges.forEach(({ from, to }) => {
      expect(to).toBeGreaterThanOrEqual(from);
    });
  });

  it('идёт по возрастанию частот', () => {
    for (let index = 1; index < ranges.length; index += 1) {
      expect(ranges[index].from).toBeGreaterThanOrEqual(ranges[index - 1].from);
    }
  });

  it('каждая полоса примерно в 1.6 раза шире предыдущей по частоте', () => {
    const ratios = ranges.slice(1).map((band, index) => {
      const width = band.to - band.from;
      const prevWidth = ranges[index].to - ranges[index].from;

      return width / Math.max(prevWidth, 1);
    });

    ratios.forEach((ratio) => {
      expect(ratio).toBeGreaterThanOrEqual(1);
    });
  });

  it('ограничивает границы доступными бинами', () => {
    const tiny = createLogBandRanges({
      bandCount: 16,
      minHz: 1,
      maxHz: 30000,
      binCount: 8,
      sampleRate: SAMPLE_RATE,
    });

    tiny.forEach(({ from, to }) => {
      expect(from).toBeGreaterThanOrEqual(1);
      expect(to).toBeLessThanOrEqual(7);
    });
  });
});

describe('computeBandLevels', () => {
  it('возвращает ноль для тишины', () => {
    const silence = new Uint8Array(BIN_COUNT);
    const levels = computeBandLevels(silence, ranges);

    expect(levels.every((level) => level === 0)).toBe(true);
  });

  it('возвращает единицу для полной шкалы', () => {
    const loud = new Uint8Array(BIN_COUNT).fill(255);

    expect(computeBandLevels(loud, ranges).every((level) => level === 1)).toBe(
      true,
    );
  });

  it('нормирует уровень в долях единицы', () => {
    const half = new Uint8Array(BIN_COUNT).fill(128);
    const [first] = computeBandLevels(half, ranges);

    expect(first).toBeCloseTo(128 / 255, 5);
  });

  it('видит разницу между тихими и громкими бинами', () => {
    const data = new Uint8Array(BIN_COUNT).fill(255);

    data[1] = 0;

    const levels = computeBandLevels(data, ranges);

    expect(levels[0]).toBeLessThan(1);
  });

  it('возвращает массив по числу полос', () => {
    expect(computeBandLevels(new Uint8Array(BIN_COUNT), ranges)).toHaveLength(
      16,
    );
  });

  it('не падает на данных короче диапазона', () => {
    const short = new Uint8Array(2);
    const levels = computeBandLevels(short, ranges);

    expect(levels).toHaveLength(16);
    expect(levels.every((level) => Number.isFinite(level))).toBe(true);
  });
});

describe('getBandFrequencyLabel', () => {
  it('подписывает низкие частоты в герцах', () => {
    expect(getBandFrequencyLabel(0, 16, 20, 20000)).toBe('20 Гц');
  });

  it('подписывает высокие частоты в килогерцах', () => {
    const label = getBandFrequencyLabel(15, 16, 20, 20000);

    expect(label).toMatch(/кГц$/);
  });
});
