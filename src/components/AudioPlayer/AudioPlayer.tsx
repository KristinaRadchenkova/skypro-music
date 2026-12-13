import { useEffect, useRef } from 'react';
import styles from './AudioPlayer.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { setProgress, setDuration, playNext } from '@/store/playerSlice';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { currentTrack, isPlaying, volume, isRepeat } = useSelector(
    (state: RootState) => state.player,
  );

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

    if (isPlaying) {
      audio.play().catch((err: unknown) => {
        console.warn('Не удалось воспроизвести трек:', err);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      dispatch(setProgress(audioRef.current.currentTime));
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      dispatch(setDuration(audioRef.current.duration));
    }
  };

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isRepeat) {
      audio.currentTime = 0;
      audio.play().catch((err: unknown) => {
        console.warn('Не удалось повторить трек:', err);
      });
      return;
    }

    dispatch(playNext());
  };

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={handleEnded}
      className={styles.audio}
      preload="auto"
    />
  );
}
