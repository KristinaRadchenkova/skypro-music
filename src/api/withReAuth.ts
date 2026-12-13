import { ApiError } from './http';
import { refreshAccessToken } from './auth';
import { clearSession, loadSession, saveTokens } from './storage';

export const SESSION_EXPIRED_MESSAGE = 'Сессия истекла. Войдите снова.';

type TokensListener = (access: string, refresh: string) => void;

let onTokensRefreshed: TokensListener | null = null;
let refreshInFlight: Promise<string> | null = null;

export function setTokensListener(listener: TokensListener | null): void {
  onTokensRefreshed = listener;
}

function sessionExpired(): ApiError {
  return new ApiError(SESSION_EXPIRED_MESSAGE, 401, 'session_expired');
}

async function refreshAccess(): Promise<string> {
  const { tokens } = loadSession();

  if (!tokens) throw sessionExpired();

  if (!refreshInFlight) {
    refreshInFlight = refreshAccessToken(tokens.refresh)
      .then(({ access }) => {
        saveTokens(access, tokens.refresh);
        onTokensRefreshed?.(access, tokens.refresh);
        return access;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
}

export async function withReAuth<T>(
  makeRequest: (access: string) => Promise<T>,
): Promise<T> {
  const { tokens } = loadSession();

  if (!tokens) throw sessionExpired();

  try {
    return await makeRequest(tokens.access);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
  }

  let access: string;

  try {
    access = await refreshAccess();
  } catch {
    clearSession();
    throw sessionExpired();
  }

  return makeRequest(access);
}
