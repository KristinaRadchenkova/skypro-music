import 'react-loading-skeleton/dist/skeleton.css';
import Skeleton from 'react-loading-skeleton';
import styles from './TrackListSkeleton.module.css';

interface TrackListSkeletonProps {
  rows?: number;
}

const SKELETON_ROWS = 8;
const COVER_SIZE = 51;
const LINE_HEIGHT = 16;
const TIME_WIDTH = 36;

export default function TrackListSkeleton({
  rows = SKELETON_ROWS,
}: TrackListSkeletonProps) {
  return (
    <div
      className={styles.skeleton}
      role="status"
      aria-live="polite"
      aria-label="Загрузка треков"
    >
      {Array.from({ length: rows }, (_, index) => (
        <div className={styles.row} key={index}>
          <div className={styles.track}>
            <div className={styles.cover}>
              <Skeleton width={COVER_SIZE} height={COVER_SIZE} />
            </div>
            <div className={styles.title}>
              <Skeleton height={LINE_HEIGHT} />
            </div>
          </div>
          <div className={styles.author}>
            <Skeleton height={LINE_HEIGHT} />
          </div>
          <div className={styles.album}>
            <Skeleton height={LINE_HEIGHT} />
          </div>
          <div className={styles.time}>
            <Skeleton width={TIME_WIDTH} height={LINE_HEIGHT} />
          </div>
        </div>
      ))}
    </div>
  );
}
