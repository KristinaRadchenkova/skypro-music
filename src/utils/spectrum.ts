export const BAND_COUNT = 16;
export const BAND_WIDTH_PX = 16;
export const BAND_GAP_PX = 2;
export const MIN_FREQUENCY_HZ = 20;
export const MAX_FREQUENCY_HZ = 20000;

export interface BandRange {
  from: number;
  to: number;
}

export interface LogBandOptions {
  bandCount: number;
  minHz: number;
  maxHz: number;
  binCount: number;
  sampleRate: number;
}

const MAX_BYTE = 255;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export function createLogBandRanges({
  bandCount,
  minHz,
  maxHz,
  binCount,
  sampleRate,
}: LogBandOptions): BandRange[] {
  const lastBin = Math.max(1, binCount - 1);
  const binHz = sampleRate / 2 / binCount;
  const ratio = (maxHz / minHz) ** (1 / bandCount);

  return Array.from({ length: bandCount }, (_, index) => {
    const lowHz = minHz * ratio ** index;
    const highHz = lowHz * ratio;
    const from = clamp(Math.round(lowHz / binHz), 1, lastBin);
    const to = clamp(Math.round(highHz / binHz), from, lastBin);

    return { from, to };
  });
}

export function computeBandLevels(
  data: Uint8Array,
  ranges: readonly BandRange[],
): number[] {
  return ranges.map(({ from, to }) => {
    let sum = 0;

    for (let index = from; index <= to; index += 1) {
      sum += data[index] ?? 0;
    }

    return sum / (to - from + 1) / MAX_BYTE;
  });
}

export function getBandFrequencyLabel(
  index: number,
  bandCount: number,
  minHz: number,
  maxHz: number,
): string {
  const ratio = (maxHz / minHz) ** (1 / bandCount);
  const hz = minHz * ratio ** index;

  return hz >= 1000 ? `${(hz / 1000).toFixed(1)} кГц` : `${Math.round(hz)} Гц`;
}
