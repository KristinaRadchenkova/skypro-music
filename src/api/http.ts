import { API_URL } from './config';

export interface ApiErrorBody {
  message?: string;
  detail?: string;
  code?: string;
}

export class ApiError extends Error {
  readonly status: number;

  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const DEFAULT_ERROR = 'Не удалось выполнить запрос. Попробуйте позже.';

export async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        ...(init.body ? { 'content-type': 'application/json' } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Нет связи с сервером. Проверьте подключение.', 0);
  }

  const isJson = response.headers
    .get('content-type')
    ?.includes('application/json');
  const body: unknown = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = (body ?? {}) as ApiErrorBody;
    throw new ApiError(
      error.message || error.detail || DEFAULT_ERROR,
      response.status,
      error.code,
    );
  }

  return body as T;
}
