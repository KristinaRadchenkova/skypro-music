import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './AudioPlayer.module.css';
import type { AppDispatch, RootState } from '@/store/store';
import { playNext, setDuration, setProgress } from '@/store/playerSlice';
import { notifyError } from '@/notifications/toast';

const PLAY_ERROR =
  'Не удалось воспроизвести трек. Попробуйте выбрать его заново.';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { currentTrack, isPlaying, volume, isRepeat, seekToken } = useSelector(
    (state: RootState) => state.player,
  );
  const seekTime = useSelector((state: RootState) => state.player.currentTime);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      return;
    }

    if (audio.src !== currentTrack.track_file) {
      audio.src = currentTrack.track_file;
      audio.load();
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (!isPlaying) {
      audio.pause();
      return;
    }

    void audio.play().catch(() => notifyError(PLAY_ERROR));
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || seekToken === 0) return;

    audio.currentTime = seekTime;
  }, [seekToken, seekTime]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;

    dispatch(setProgress(audio.currentTime));
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;

    dispatch(setDuration(audio.duration));
  };

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isRepeat) {
      audio.currentTime = 0;
      void audio.play().catch(() => notifyError(PLAY_ERROR));
      return;
    }

    dispatch(playNext());
  };

  const handleError = () => notifyError(PLAY_ERROR);

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={handleEnded}
      onError={handleError}
      className={styles.audio}
      preload="auto"
    />
  );
}
