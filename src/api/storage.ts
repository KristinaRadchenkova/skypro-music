import type { TokenPair, User } from '@/types';

const ACCESS_KEY = 'skypro-music:access';
const REFRESH_KEY = 'skypro-music:refresh';
const USER_KEY = 'skypro-music:user';

export interface Session {
  tokens: TokenPair | null;
  user: User | null;
}

function isBrowser() {
  return typeof window !== 'undefined';
}

export function saveSession(tokens: TokenPair, user: User): void {
  if (!isBrowser()) return;

  window.localStorage.setItem(ACCESS_KEY, tokens.access);
  window.localStorage.setItem(REFRESH_KEY, tokens.refresh);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function saveTokens(access: string, refresh: string): void {
  if (!isBrowser()) return;

  window.localStorage.setItem(ACCESS_KEY, access);
  window.localStorage.setItem(REFRESH_KEY, refresh);
}

export function loadSession(): Session {
  if (!isBrowser()) return { tokens: null, user: null };

  const access = window.localStorage.getItem(ACCESS_KEY);
  const refresh = window.localStorage.getItem(REFRESH_KEY);
  const rawUser = window.localStorage.getItem(USER_KEY);

  let user: User | null = null;

  if (rawUser) {
    try {
      user = JSON.parse(rawUser) as User;
    } catch {
      user = null;
    }
  }

  return {
    tokens: access && refresh ? { access, refresh } : null,
    user,
  };
}

export function clearSession(): void {
  if (!isBrowser()) return;

  window.localStorage.removeItem(ACCESS_KEY);
  window.localStorage.removeItem(REFRESH_KEY);
  window.localStorage.removeItem(USER_KEY);
}

export function getAccessToken(): string | null {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(ACCESS_KEY);
}
