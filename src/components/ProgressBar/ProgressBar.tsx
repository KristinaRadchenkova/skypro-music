import { useCallback } from 'react';
import type { ChangeEvent } from 'react';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  percent: number;
  disabled: boolean;
  onSeek: (percent: number) => void;
}

export default function ProgressBar({
  percent,
  disabled,
  onSeek,
}: ProgressBarProps) {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onSeek(Number(event.target.value));
    },
    [onSeek],
  );

  return (
    <div className={styles.progress}>
      <input
        type="range"
        className={styles.progress__line}
        value={percent}
        onChange={handleChange}
        min="0"
        max="100"
        step="0.1"
        aria-label="Прогресс трека"
        disabled={disabled}
        style={{
          backgroundImage: `linear-gradient(to right, #b672ff ${percent}%, #2e2e2e ${percent}%)`,
        }}
      />
    </div>
  );
}
