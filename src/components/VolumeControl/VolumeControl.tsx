import type { ChangeEvent } from 'react';
import styles from './VolumeControl.module.css';

interface VolumeControlProps {
  volume: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function VolumeControl({
  volume,
  onChange,
}: VolumeControlProps) {
  return (
    <div className={styles.block}>
      <div className={styles.content}>
        <div className={styles.icon}>
          <svg className={styles.iconSvg}>
            <use xlinkHref="/img/icon/sprite.svg#icon-volume"></use>
          </svg>
        </div>
        <div className={styles.progress}>
          <input
            className={styles.progressLine}
            type="range"
            name="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={onChange}
            aria-label="Громкость"
          />
        </div>
      </div>
    </div>
  );
}
