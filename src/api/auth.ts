import type { TokenPair, User } from '@/types';
import { request } from './http';

export interface SignupPayload {
  email: string;
  password: string;
  username: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

interface SignupResponse {
  message: string;
  result: User;
  success: boolean;
}

export function signup(payload: SignupPayload): Promise<SignupResponse> {
  return request<SignupResponse>('/user/signup/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function login(payload: LoginPayload): Promise<User> {
  return request<User>('/user/login/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getTokens(payload: LoginPayload): Promise<TokenPair> {
  return request<TokenPair>('/user/token/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function refreshAccessToken(
  refresh: string,
): Promise<{ access: string }> {
  return request<{ access: string }>('/user/token/refresh/', {
    method: 'POST',
    body: JSON.stringify({ refresh }),
  });
}
