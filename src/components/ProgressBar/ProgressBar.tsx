import type { ChangeEvent } from 'react';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  percent: number;
  disabled: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function ProgressBar({
  percent,
  disabled,
  onChange,
}: ProgressBarProps) {
  return (
    <div className={styles.progress}>
      <input
        type="range"
        className={styles.progress__line}
        value={percent}
        onChange={onChange}
        min="0"
        max="100"
        step="0.1"
        aria-label="Прогресс трека"
        disabled={disabled}
        style={{
          background: `linear-gradient(to right, #b672ff ${percent}%, #2e2e2e ${percent}%)`,
        }}
      />
    </div>
  );
}
