import classNames from 'classnames';
import styles from './PlayerControls.module.css';
import { getPlayLabel } from '@/utils/labels';

interface PlayerControlsProps {
  isPlaying: boolean;
  isRepeat: boolean;
  isShuffle: boolean;
  disabled: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onToggleRepeat: () => void;
  onToggleShuffle: () => void;
}

export default function PlayerControls({
  isPlaying,
  isRepeat,
  isShuffle,
  disabled,
  onTogglePlay,
  onNext,
  onPrev,
  onToggleRepeat,
  onToggleShuffle,
}: PlayerControlsProps) {
  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={classNames(styles.button, styles.button_prev)}
        onClick={onPrev}
        disabled={disabled}
        aria-label="Предыдущий трек"
      >
        <svg className={styles.button_prevIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-prev"></use>
        </svg>
      </button>
      <button
        type="button"
        className={classNames(styles.button, styles.button_play)}
        onClick={onTogglePlay}
        disabled={disabled}
        aria-label={getPlayLabel(isPlaying)}
      >
        <svg className={styles.button_playIcon}>
          <use
            xlinkHref={`/img/icon/sprite.svg#${
              isPlaying ? 'icon-pause' : 'icon-play'
            }`}
          ></use>
        </svg>
      </button>
      <button
        type="button"
        className={classNames(styles.button, styles.button_next)}
        onClick={onNext}
        disabled={disabled}
        aria-label="Следующий трек"
      >
        <svg className={styles.button_nextIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-next"></use>
        </svg>
      </button>
      <button
        type="button"
        className={classNames(styles.button, styles.button_toggle, {
          [styles.button_active]: isRepeat,
        })}
        onClick={onToggleRepeat}
        aria-label="Повтор трека"
        aria-pressed={isRepeat}
      >
        <svg className={styles.button_repeatIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-repeat"></use>
        </svg>
      </button>
      <button
        type="button"
        className={classNames(styles.button, styles.button_toggle, {
          [styles.button_active]: isShuffle,
        })}
        onClick={onToggleShuffle}
        aria-label="Перемешать треки"
        aria-pressed={isShuffle}
      >
        <svg className={styles.button_shuffleIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-shuffle"></use>
        </svg>
      </button>
    </div>
  );
}
