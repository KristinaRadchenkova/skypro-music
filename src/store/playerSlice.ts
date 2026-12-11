import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Track } from '@/types';

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isRepeat: boolean;
  isShuffle: boolean;
}

export interface PlayTrackPayload {
  track: Track;
  queue?: Track[];
}

const initialState: PlayerState = {
  currentTrack: null,
  queue: [],
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.5,
  isRepeat: false,
  isShuffle: false,
};

const getRandomTrack = (queue: Track[], currentTrack: Track | null) => {
  const availableTracks = queue.filter(
    (track) => track._id !== currentTrack?._id,
  );
  if (availableTracks.length === 0) return queue[0];
  const randomIndex = Math.floor(Math.random() * availableTracks.length);
  return availableTracks[randomIndex];
};

const getNextTrack = (
  queue: Track[],
  currentTrack: Track | null,
  isShuffle: boolean,
) => {
  if (!currentTrack || queue.length === 0) return null;

  if (isShuffle) {
    return getRandomTrack(queue, currentTrack);
  }

  const currentIndex = queue.findIndex((t) => t._id === currentTrack._id);
  const nextIndex = (currentIndex + 1) % queue.length;
  return queue[nextIndex];
};

const getPrevTrack = (
  queue: Track[],
  currentTrack: Track | null,
  isShuffle: boolean,
) => {
  if (!currentTrack || queue.length === 0) return null;

  if (isShuffle) {
    return getRandomTrack(queue, currentTrack);
  }

  const currentIndex = queue.findIndex((t) => t._id === currentTrack._id);
  const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
  return queue[prevIndex];
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setQueue: (state, action: PayloadAction<Track[]>) => {
      state.queue = action.payload;
    },
    playTrack: (state, action: PayloadAction<PlayTrackPayload>) => {
      const { track, queue } = action.payload;

      if (queue && queue.length > 0) {
        state.queue = queue;
      }

      state.currentTrack = track;
      state.isPlaying = true;
      state.currentTime = 0;
      state.duration = 0;
    },
    togglePlay: (state) => {
      if (state.currentTrack) {
        state.isPlaying = !state.isPlaying;
      }
    },
    pauseTrack: (state) => {
      state.isPlaying = false;
    },
    resumeTrack: (state) => {
      state.isPlaying = true;
    },
    setProgress: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload;
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
    seekTo: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    toggleRepeat: (state) => {
      state.isRepeat = !state.isRepeat;
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },
    playNext: (state) => {
      if (state.currentTrack && state.queue.length > 0) {
        const nextTrack = getNextTrack(
          state.queue,
          state.currentTrack,
          state.isShuffle,
        );
        if (nextTrack) {
          state.currentTrack = nextTrack;
          state.isPlaying = true;
          state.currentTime = 0;
          state.duration = 0;
        }
      }
    },
    playPrev: (state) => {
      if (state.currentTrack && state.queue.length > 0) {
        const prevTrack = getPrevTrack(
          state.queue,
          state.currentTrack,
          state.isShuffle,
        );
        if (prevTrack) {
          state.currentTrack = prevTrack;
          state.isPlaying = true;
          state.currentTime = 0;
          state.duration = 0;
        }
      }
    },
  },
});

export const {
  setQueue,
  playTrack,
  togglePlay,
  pauseTrack,
  resumeTrack,
  setProgress,
  setDuration,
  setVolume,
  seekTo,
  toggleRepeat,
  toggleShuffle,
  playNext,
  playPrev,
} = playerSlice.actions;

export default playerSlice.reducer;
