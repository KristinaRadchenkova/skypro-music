import type { Track } from '@/types';
import { request } from './http';

interface DataResponse<T> {
  success: boolean;
  data: T;
}

function authHeader(access: string): HeadersInit {
  return { authorization: `Bearer ${access}` };
}

export async function getFavoriteTracks(access: string): Promise<Track[]> {
  const response = await request<DataResponse<Track[]>>(
    '/catalog/track/favorite/all/',
    { headers: authHeader(access) },
  );

  return response.data ?? [];
}

export async function addFavorite(id: number, access: string): Promise<void> {
  await request<DataResponse<string>>(`/catalog/track/${id}/favorite/`, {
    method: 'POST',
    headers: authHeader(access),
  });
}

export async function removeFavorite(
  id: number,
  access: string,
): Promise<void> {
  await request<DataResponse<string>>(`/catalog/track/${id}/favorite/`, {
    method: 'DELETE',
    headers: authHeader(access),
  });
}
