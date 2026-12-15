import classNames from 'classnames';
import styles from './TrackList.module.css';
import PlaylistItem from '../PlaylistItem/PlaylistItem';
import TrackListSkeleton from '../TrackListSkeleton/TrackListSkeleton';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import type { Track } from '@/types';

interface TrackListProps {
  tracks: Track[];
  queue: Track[];
  isLoading?: boolean;
  error?: string | null;
  emptyText?: string;
}

export default function TrackList({
  tracks,
  queue,
  isLoading = false,
  error = null,
  emptyText = 'Нет подходящих треков',
}: TrackListProps) {
  const renderBody = () => {
    if (isLoading) return <TrackListSkeleton />;

    if (error) return <ErrorMessage message={error} />;

    if (tracks.length === 0) {
      return <div className={styles.playlist__empty}>{emptyText}</div>;
    }

    return (
      <div className={styles.content__playlist}>
        {tracks.map((track) => (
          <PlaylistItem key={track._id} track={track} queue={queue} />
        ))}
      </div>
    );
  };

  return (
    <div className={styles.content}>
      <div className={styles.content__title}>
        <div className={classNames(styles.playlistTitle__col, styles.col01)}>
          <span className={styles.col01__text}>Трек</span>
        </div>
        <div className={classNames(styles.playlistTitle__col, styles.col02)}>
          Исполнитель
        </div>
        <div className={classNames(styles.playlistTitle__col, styles.col03)}>
          Альбом
        </div>
        <div className={classNames(styles.playlistTitle__col, styles.col04)}>
          <span className={styles.col04__icon}>
            <svg className={styles.playlistTitle__svg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch"></use>
            </svg>
          </span>
        </div>
      </div>
      {renderBody()}
    </div>
  );
}
