import { useEffect, useRef, useState } from 'react';
import styles from './SpectrumAnalyser.module.css';
import {
  BAND_COUNT,
  BAND_GAP_PX,
  BAND_WIDTH_PX,
  MAX_FREQUENCY_HZ,
  MIN_FREQUENCY_HZ,
  computeBandLevels,
  createLogBandRanges,
} from '@/utils/spectrum';
import type { BandRange } from '@/utils/spectrum';
import {
  getSpectrumAnalyser,
  subscribeSpectrum,
} from '@/audio/spectrumChannel';

const DECAY = 0.86;

interface SpectrumFrame {
  analyser: AnalyserNode;
  ranges: BandRange[];
  buffer: Uint8Array<ArrayBuffer>;
}

function createFrame(analyser: AnalyserNode): SpectrumFrame {
  const { frequencyBinCount, context } = analyser;

  return {
    analyser,
    buffer: new Uint8Array(new ArrayBuffer(frequencyBinCount)),
    ranges: createLogBandRanges({
      bandCount: BAND_COUNT,
      minHz: MIN_FREQUENCY_HZ,
      maxHz: MAX_FREQUENCY_HZ,
      binCount: frequencyBinCount,
      sampleRate: context.sampleRate,
    }),
  };
}

export default function SpectrumAnalyser() {
  const bandsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);

  useEffect(() => {
    setAnalyser(getSpectrumAnalyser());

    return subscribeSpectrum(setAnalyser);
  }, []);

  useEffect(() => {
    if (!analyser) return undefined;

    const frame: SpectrumFrame = createFrame(analyser);
    const levels = new Float32Array(BAND_COUNT);
    let rafId = 0;

    const paint = () => {
      frame.analyser.getByteFrequencyData(frame.buffer);

      const targets = computeBandLevels(frame.buffer, frame.ranges);

      for (let index = 0; index < BAND_COUNT; index += 1) {
        const target = targets[index];
        const current = levels[index];
        const next = target > current ? target : current * DECAY;

        levels[index] = next;

        const band = bandsRef.current[index];

        if (band) band.style.setProperty('--level', next.toFixed(3));
      }

      rafId = requestAnimationFrame(paint);
    };

    rafId = requestAnimationFrame(paint);

    return () => {
      cancelAnimationFrame(rafId);

      bandsRef.current.forEach((band) => {
        if (band) band.style.setProperty('--level', '0');
      });
    };
  }, [analyser]);

  return (
    <div className={styles.analyser} aria-hidden="true">
      {Array.from({ length: BAND_COUNT }, (_, index) => (
        <span
          key={index}
          className={styles.band}
          style={{
            width: BAND_WIDTH_PX,
            marginRight: index === BAND_COUNT - 1 ? 0 : BAND_GAP_PX,
          }}
          ref={(element) => {
            bandsRef.current[index] = element;
          }}
        />
      ))}
    </div>
  );
}
