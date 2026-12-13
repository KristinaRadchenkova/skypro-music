import styles from './SelectionBlock.module.css';
import TrackList from '../TrackList/TrackList';
import type { Track } from '@/types';

interface SelectionBlockProps {
  title: string;
  tracks: Track[];
  isLoading: boolean;
  error: string | null;
}

export default function SelectionBlock({
  title,
  tracks,
  isLoading,
  error,
}: SelectionBlockProps) {
  return (
    <div className={styles.selection}>
      <h2 className={styles.selection__title}>{title}</h2>
      <TrackList
        tracks={tracks}
        queue={tracks}
        isLoading={isLoading}
        error={error}
        emptyText="В этой подборке пока нет треков."
      />
    </div>
  );
}
