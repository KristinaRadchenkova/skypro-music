import classNames from 'classnames';
import styles from './NowPlaying.module.css';
import { getFavoriteLabel } from '@/utils/labels';
import type { Track } from '@/types';

interface NowPlayingProps {
  track: Track | null;
  isFavorite: boolean;
  isLikeDisabled: boolean;
  onToggleLike: () => void;
}

export default function NowPlaying({
  track,
  isFavorite,
  isLikeDisabled,
  onToggleLike,
}: NowPlayingProps) {
  const likeLabel = getFavoriteLabel(isFavorite);

  return (
    <div className={styles.nowPlaying}>
      <div className={styles.info}>
        <div className={styles.cover}>
          <svg className={styles.coverIcon}>
            <use xlinkHref="/img/icon/sprite.svg#icon-note"></use>
          </svg>
        </div>
        <div className={styles.title}>
          <span className={styles.titleText}>
            {track?.name ?? 'Не выбрано'}
          </span>
        </div>
        <div className={styles.album}>
          <span className={styles.albumText}>{track?.author ?? '—'}</span>
        </div>
      </div>

      <button
        type="button"
        className={classNames(styles.like, {
          [styles.like_active]: isFavorite,
        })}
        onClick={onToggleLike}
        disabled={isLikeDisabled}
        aria-pressed={isFavorite}
        aria-label={likeLabel}
        title={likeLabel}
      >
        <svg className={styles.likeIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-like"></use>
        </svg>
      </button>
    </div>
  );
}
