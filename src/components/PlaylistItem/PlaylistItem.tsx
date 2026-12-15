import styles from './PlaylistItem.module.css';
import { memo, useCallback } from 'react';
import type { MouseEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import classNames from 'classnames';
import type { AppDispatch, RootState } from '@/store/store';
import { playTrack, togglePlay } from '@/store/playerSlice';
import { useFavorite } from '@/hooks/useFavorite';
import type { Track } from '@/types';
import { formatTime } from '@/utils/formatTime';
import { getFavoriteLabel } from '@/utils/labels';

interface PlaylistItemProps {
  track: Track;
  queue: Track[];
}

function PlaylistItem({ track, queue }: PlaylistItemProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { currentTrack, isPlaying } = useSelector(
    (state: RootState) => state.player,
  );
  const { isFavorite, isPending, toggle } = useFavorite(track);

  const isActive = currentTrack?._id === track._id;
  const isPulsing = isActive && isPlaying;

  const handleClick = useCallback(() => {
    if (isActive) {
      dispatch(togglePlay());
      return;
    }

    dispatch(playTrack({ track, queue }));
  }, [dispatch, isActive, track, queue]);

  const handleLike = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      toggle();
    },
    [toggle],
  );

  const likeLabel = getFavoriteLabel(isFavorite);

  return (
    <div
      className={classNames(styles.playlist__item, {
        [styles.active]: isActive,
      })}
      onClick={handleClick}
    >
      <div className={styles.playlist__track}>
        <div className={styles.track__icon_wrapper}>
          {isPulsing ? (
            <div className={classNames(styles.playlist__dot, styles.pulse)} />
          ) : (
            <svg className={styles.track__icon}>
              <use xlinkHref="/img/icon/sprite.svg#icon-note"></use>
            </svg>
          )}
        </div>
        <div className={styles.playlist__title} data-testid="track-title">
          {track.name}
        </div>
      </div>
      <div className={styles.playlist__author}>{track.author}</div>
      <div className={styles.playlist__album}>{track.album}</div>
      <div className={styles.playlist__time}>
        <button
          type="button"
          className={classNames(styles.time__like, {
            [styles.time__like_active]: isFavorite,
          })}
          onClick={handleLike}
          aria-pressed={isFavorite}
          aria-label={likeLabel}
          title={likeLabel}
          disabled={isPending}
        >
          <svg className={styles.time__likeSvg}>
            <use xlinkHref="/img/icon/sprite.svg#icon-like"></use>
          </svg>
        </button>
        <span className={styles.time__text}>
          {formatTime(track.duration_in_seconds)}
        </span>
      </div>
    </div>
  );
}

export default memo(PlaylistItem);
