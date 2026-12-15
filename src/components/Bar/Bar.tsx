import { useCallback } from 'react';
import type { ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Bar.module.css';
import ProgressBar from '../ProgressBar/ProgressBar';
import PlayerControls from '../PlayerControls/PlayerControls';
import NowPlaying from '../NowPlaying/NowPlaying';
import VolumeControl from '../VolumeControl/VolumeControl';
import type { AppDispatch, RootState } from '@/store/store';
import {
  playNext,
  playPrev,
  seekTo,
  setVolume,
  togglePlay,
  toggleRepeat,
  toggleShuffle,
} from '@/store/playerSlice';
import { useFavorite } from '@/hooks/useFavorite';
import { formatTime } from '@/utils/formatTime';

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
  const { isFavorite, isPending, toggle } = useFavorite(currentTrack);

  const hasTrack = currentTrack !== null;
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (duration === 0) return;

      const time = (parseFloat(event.target.value) / 100) * duration;
      dispatch(seekTo(time));
    },
    [dispatch, duration],
  );

  const handleVolumeChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      dispatch(setVolume(parseFloat(event.target.value)));
    },
    [dispatch],
  );

  const handleTogglePlay = useCallback(() => {
    dispatch(togglePlay());
  }, [dispatch]);

  const handleNext = useCallback(() => {
    dispatch(playNext());
  }, [dispatch]);

  const handlePrev = useCallback(() => {
    dispatch(playPrev());
  }, [dispatch]);

  const handleToggleRepeat = useCallback(() => {
    dispatch(toggleRepeat());
  }, [dispatch]);

  const handleToggleShuffle = useCallback(() => {
    dispatch(toggleShuffle());
  }, [dispatch]);

  return (
    <div className={styles.bar}>
      <div className={styles.bar__content}>
        <ProgressBar
          percent={progressPercent}
          disabled={!hasTrack}
          onChange={handleProgressChange}
        />
        <div className={styles.bar__playerBlock}>
          <div className={styles.bar__player}>
            <PlayerControls
              isPlaying={isPlaying}
              isRepeat={isRepeat}
              isShuffle={isShuffle}
              disabled={!hasTrack}
              onTogglePlay={handleTogglePlay}
              onNext={handleNext}
              onPrev={handlePrev}
              onToggleRepeat={handleToggleRepeat}
              onToggleShuffle={handleToggleShuffle}
            />
            <NowPlaying
              track={currentTrack}
              isFavorite={isFavorite}
              isLikeDisabled={!hasTrack || isPending}
              onToggleLike={toggle}
            />
            <div className={styles.bar__time}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
          <VolumeControl volume={volume} onChange={handleVolumeChange} />
        </div>
      </div>
    </div>
  );
}
