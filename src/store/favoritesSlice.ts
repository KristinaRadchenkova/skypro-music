import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Track } from '@/types';
import { ApiError } from '@/api/http';
import {
  addFavorite,
  getFavoriteTracks,
  removeFavorite,
} from '@/api/favorites';
import { withReAuth } from '@/api/withReAuth';
import { clearSession } from '@/api/storage';
import { clearAuth } from './authSlice';
import type { RootState } from './store';

const NEED_AUTH = 'Войдите в аккаунт, чтобы добавлять треки в избранное.';
const LOAD_ERROR = 'Не удалось загрузить избранное. Попробуйте позже.';
const UPDATE_ERROR = 'Не удалось обновить избранное. Попробуйте позже.';

export type FavoritesStatus = 'idle' | 'loading' | 'ready' | 'error';

interface FavoritesState {
  ids: number[];
  tracks: Track[];
  status: FavoritesStatus;
  error: string | null;
  notice: string | null;
  pendingIds: number[];
}

const initialState: FavoritesState = {
  ids: [],
  tracks: [],
  status: 'idle',
  error: null,
  notice: null,
  pendingIds: [],
};

function describeError(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    return error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}

interface ThunkConfig {
  state: RootState;
  rejectValue: string;
}

export const loadFavorites = createAsyncThunk<Track[], void, ThunkConfig>(
  'favorites/load',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      return await withReAuth((access) => getFavoriteTracks(access));
    } catch (error) {
      if (error instanceof ApiError && error.code === 'session_expired') {
        clearSession();
        dispatch(clearAuth());
      }

      return rejectWithValue(describeError(error, LOAD_ERROR));
    }
  },
);

export const toggleFavorite = createAsyncThunk<void, Track, ThunkConfig>(
  'favorites/toggle',
  async (track, { dispatch, getState, rejectWithValue }) => {
    const { auth } = getState();

    if (!auth.user) return rejectWithValue(NEED_AUTH);

    const wasFavorite = getState().favorites.ids.includes(track._id);

    dispatch(setFavorite({ track, isFavorite: !wasFavorite }));

    try {
      await withReAuth((access) =>
        wasFavorite
          ? removeFavorite(track._id, access)
          : addFavorite(track._id, access),
      );
    } catch (error) {
      dispatch(setFavorite({ track, isFavorite: wasFavorite }));

      if (error instanceof ApiError && error.code === 'session_expired') {
        clearSession();
        dispatch(clearAuth());
      }

      return rejectWithValue(describeError(error, UPDATE_ERROR));
    }

    return undefined;
  },
);

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorite: (
      state,
      action: PayloadAction<{ track: Track; isFavorite: boolean }>,
    ) => {
      const { track, isFavorite } = action.payload;

      if (isFavorite) {
        if (!state.ids.includes(track._id)) state.ids.push(track._id);
        if (!state.tracks.some((item) => item._id === track._id)) {
          state.tracks.push(track);
        }
        return;
      }

      state.ids = state.ids.filter((id) => id !== track._id);
      state.tracks = state.tracks.filter((item) => item._id !== track._id);
    },
    setNotice: (state, action: PayloadAction<string | null>) => {
      state.notice = action.payload;
    },
    clearFavorites: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.status = 'ready';
        state.error = null;
        state.tracks = action.payload;
        state.ids = action.payload.map((track) => track._id);
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload ?? LOAD_ERROR;
      })
      .addCase(toggleFavorite.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg._id);
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.pendingIds = state.pendingIds.filter(
          (id) => id !== action.meta.arg._id,
        );
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter(
          (id) => id !== action.meta.arg._id,
        );
        state.notice = action.payload ?? UPDATE_ERROR;
      });
  },
});

export const { setFavorite, setNotice, clearFavorites } =
  favoritesSlice.actions;

export const selectIsFavorite = (state: RootState, id: number): boolean =>
  state.favorites.ids.includes(id);

export const selectIsFavoritePending = (
  state: RootState,
  id: number,
): boolean => state.favorites.pendingIds.includes(id);

export default favoritesSlice.reducer;
