import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/store/store';
import {
  selectIsFavorite,
  selectIsFavoritePending,
  toggleFavorite,
} from '@/store/favoritesSlice';
import type { Track } from '@/types';

interface UseFavoriteResult {
  isFavorite: boolean;
  isPending: boolean;
  toggle: () => void;
}

export function useFavorite(track: Track | null): UseFavoriteResult {
  const dispatch = useDispatch<AppDispatch>();
  const isFavorite = useSelector((state: RootState) =>
    track ? selectIsFavorite(state, track._id) : false,
  );
  const isPending = useSelector((state: RootState) =>
    track ? selectIsFavoritePending(state, track._id) : false,
  );

  const toggle = useCallback(() => {
    if (track) void dispatch(toggleFavorite(track));
  }, [dispatch, track]);

  return { isFavorite, isPending, toggle };
}
