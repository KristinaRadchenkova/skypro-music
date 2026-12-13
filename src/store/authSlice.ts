import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { TokenPair, User } from '@/types';

interface AuthState {
  user: User | null;
  access: string | null;
  refresh: string | null;
}

const initialState: AuthState = {
  user: null,
  access: null,
  refresh: null,
};

export interface AuthPayload {
  user: User;
  tokens: TokenPair;
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<AuthPayload>) => {
      state.user = action.payload.user;
      state.access = action.payload.tokens.access;
      state.refresh = action.payload.tokens.refresh;
    },
    clearAuth: (state) => {
      state.user = null;
      state.access = null;
      state.refresh = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;

export default authSlice.reducer;
