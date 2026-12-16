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
  seekToken: number;
  seekTarget: number;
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
  seekToken: 0,
  seekTarget: 0,
};

const pickRandomTrack = (queue: Track[], currentTrack: Track | null): Track => {
  const candidates = queue.filter((track) => track._id !== currentTrack?._id);

  if (candidates.length === 0) return queue[0];

  return candidates[Math.floor(Math.random() * candidates.length)];
};

const moveInQueue = (
  queue: Track[],
  currentTrack: Track | null,
  isShuffle: boolean,
  step: 1 | -1,
): Track | null => {
  if (!currentTrack || queue.length === 0) return null;

  if (isShuffle) return pickRandomTrack(queue, currentTrack);

  const currentIndex = queue.findIndex((t) => t._id === currentTrack._id);
  const nextIndex = (currentIndex + step + queue.length) % queue.length;

  return queue[nextIndex];
};

const startTrack = (state: PlayerState, track: Track): void => {
  state.currentTrack = track;
  state.isPlaying = true;
  state.currentTime = 0;
  state.duration = 0;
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

      startTrack(state, track);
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
      state.seekTarget = action.payload;
      state.seekToken += 1;
    },
    toggleRepeat: (state) => {
      state.isRepeat = !state.isRepeat;
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },
    playNext: (state) => {
      const nextTrack = moveInQueue(
        state.queue,
        state.currentTrack,
        state.isShuffle,
        1,
      );

      if (nextTrack) startTrack(state, nextTrack);
    },
    playPrev: (state) => {
      const prevTrack = moveInQueue(
        state.queue,
        state.currentTrack,
        state.isShuffle,
        -1,
      );

      if (prevTrack) startTrack(state, prevTrack);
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
