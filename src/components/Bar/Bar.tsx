import styles from './Bar.module.css';
import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { ChangeEvent } from 'react';
import type { RootState, AppDispatch } from '@/store/store';
import {
  togglePlay,
  seekTo,
  setVolume,
  playNext,
  playPrev,
  toggleRepeat,
  toggleShuffle,
} from '@/store/playerSlice';
import { useFavorite } from '@/hooks/useFavorite';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function Bar() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isRepeat,
    isShuffle,
  } = useSelector((state: RootState) => state.player);
  const {
    isFavorite,
    isPending,
    toggle: toggleLike,
  } = useFavorite(currentTrack);

  const handleProgressChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (duration === 0) return;

      const time = (parseFloat(event.target.value) / 100) * duration;
      dispatch(seekTo(time));

      const audio = document.querySelector('audio');
      if (audio) audio.currentTime = time;
    },
    [dispatch, duration],
  );

  const handleVolumeChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      dispatch(setVolume(parseFloat(event.target.value)));
    },
    [dispatch],
  );

  const handleLike = useCallback(() => {
    toggleLike();
  }, [toggleLike]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const hasTrack = currentTrack !== null;
  const likeLabel = isFavorite
    ? 'Убрать трек из избранного'
    : 'Добавить трек в избранное';

  return (
    <div className={styles.bar}>
      <div className={styles.bar__content}>
        <div className={styles.bar__playerProgress}>
          <input
            type="range"
            className={styles.progressLine}
            value={progressPercent}
            onChange={handleProgressChange}
            min="0"
            max="100"
            step="0.1"
            aria-label="Прогресс трека"
            disabled={!hasTrack}
            style={{
              background: `linear-gradient(to right, #b672ff ${progressPercent}%, #2e2e2e ${progressPercent}%)`,
            }}
          />
        </div>
        <div className={styles.bar__playerBlock}>
          <div className={styles.bar__player}>
            <div className={styles.player__controls}>
              <button
                type="button"
                className={`${styles.player__btnPrev} ${styles.btn}`}
                onClick={() => dispatch(playPrev())}
                disabled={!hasTrack}
                aria-label="Предыдущий трек"
              >
                <svg className={styles.player__btnPrevSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-prev"></use>
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.player__btnPlay} ${styles.btn}`}
                onClick={() => dispatch(togglePlay())}
                disabled={!hasTrack}
                aria-label={isPlaying ? 'Пауза' : 'Играть'}
              >
                <svg className={styles.player__btnPlaySvg}>
                  <use
                    xlinkHref={`/img/icon/sprite.svg#${
                      isPlaying ? 'icon-pause' : 'icon-play'
                    }`}
                  ></use>
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.player__btnNext} ${styles.btn}`}
                onClick={() => dispatch(playNext())}
                disabled={!hasTrack}
                aria-label="Следующий трек"
              >
                <svg className={styles.player__btnNextSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-next"></use>
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.player__btnRepeat} ${styles.btn} ${
                  isRepeat ? styles.active : ''
                }`}
                onClick={() => dispatch(toggleRepeat())}
                aria-label="Повтор трека"
              >
                <svg className={styles.player__btnRepeatSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-repeat"></use>
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.player__btnShuffle} ${styles.btn} ${
                  isShuffle ? styles.active : ''
                }`}
                onClick={() => dispatch(toggleShuffle())}
                aria-label="Перемешать треки"
              >
                <svg className={styles.player__btnShuffleSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-shuffle"></use>
                </svg>
              </button>
            </div>

            <div className={styles.player__trackPlay}>
              <div className={styles.trackPlay__contain}>
                <div className={styles.trackPlay__image}>
                  <svg className={styles.trackPlay__svg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-note"></use>
                  </svg>
                </div>
                <div className={styles.trackPlay__author}>
                  <span className={styles.trackPlay__authorLink}>
                    {currentTrack?.name || 'Не выбрано'}
                  </span>
                </div>
                <div className={styles.trackPlay__album}>
                  <span className={styles.trackPlay__albumLink}>
                    {currentTrack?.author || '—'}
                  </span>
                </div>
              </div>

              <div className={styles.trackPlay__likeDis}>
                <button
                  type="button"
                  className={`${styles.trackPlay__like} ${styles.btnIcon} ${
                    isFavorite ? styles.trackPlay__like_active : ''
                  }`}
                  onClick={handleLike}
                  disabled={!hasTrack || isPending}
                  aria-pressed={isFavorite}
                  aria-label={likeLabel}
                  title={likeLabel}
                >
                  <svg className={styles.trackPlay__likeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-like"></use>
                  </svg>
                </button>
                <span
                  className={`${styles.trackPlay__dislike} ${styles.btnIcon}`}
                  aria-hidden="true"
                >
                  <svg className={styles.trackPlay__dislikeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-dislike"></use>
                  </svg>
                </span>
              </div>
            </div>

            <div className={styles.bar__time}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
          <div className={styles.bar__volumeBlock}>
            <div className={styles.volume__content}>
              <div className={styles.volume__image}>
                <svg className={styles.volume__svg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-volume"></use>
                </svg>
              </div>
              <div className={styles.volume__progress}>
                <input
                  className={styles.volume__progressLine}
                  type="range"
                  name="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Громкость"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
