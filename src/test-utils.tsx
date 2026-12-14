import type { ReactElement } from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import playerReducer from '@/store/playerSlice';
import authReducer from '@/store/authSlice';
import favoritesReducer from '@/store/favoritesSlice';
import type { Track } from '@/types';

export function makeStore() {
  return configureStore({
    reducer: {
      player: playerReducer,
      auth: authReducer,
      favorites: favoritesReducer,
    },
  });
}

export function renderWithStore(ui: ReactElement) {
  const store = makeStore();

  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
}

export function makeTrack(overrides: Partial<Track> = {}): Track {
  return {
    _id: 1,
    name: 'Hard Metal Intro',
    author: 'Metal Blast',
    album: 'Metal',
    duration_in_seconds: 120,
    release_date: '2020-01-01',
    genre: ['Рок музыка'],
    logo: null,
    track_file: 'https://example.com/1.mp3',
    staredUser: [],
    ...overrides,
  };
}
