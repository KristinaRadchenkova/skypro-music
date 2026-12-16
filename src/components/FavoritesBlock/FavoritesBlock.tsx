import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FavoritesBlock.module.css';
import TrackList from '../TrackList/TrackList';
import type { AppDispatch, RootState } from '@/store/store';
import { loadFavorites } from '@/store/favoritesSlice';
import { pluralizeTracks } from '@/utils/pluralizeTracks';

export default function FavoritesBlock() {
  const dispatch = useDispatch<AppDispatch>();
  const { tracks, ids, status, error } = useSelector(
    (state: RootState) => state.favorites,
  );

  useEffect(() => {
    if (status === 'idle') void dispatch(loadFavorites());
  }, [status, dispatch]);

  const favoriteTracks = useMemo(
    () => tracks.filter((track) => ids.includes(track._id)),
    [tracks, ids],
  );

  const countText = useMemo(
    () => pluralizeTracks(favoriteTracks.length),
    [favoriteTracks.length],
  );

  return (
    <div className={styles.favorites}>
      <h2 className={styles.favorites__title}>Мои треки</h2>
      <p className={styles.favorites__count}>{countText}</p>
      <TrackList
        tracks={favoriteTracks}
        queue={favoriteTracks}
        isLoading={status === 'loading' || status === 'idle'}
        error={status === 'error' ? error : null}
        emptyText="Пока нет избранных треков. Отметьте трек сердечком в списке."
      />
    </div>
  );
}
