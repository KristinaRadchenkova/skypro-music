import type { Selection, Track } from '@/types';
import { request } from './http';

interface DataResponse<T> {
  success: boolean;
  data: T;
}

export async function getTracks(): Promise<Track[]> {
  const response = await request<DataResponse<Track[]>>('/catalog/track/all/');
  return response.data;
}

export async function getSelection(id: number | string): Promise<Selection> {
  const response = await request<DataResponse<Selection | null>>(
    `/catalog/selection/${id}/`,
  );

  if (!response.data) {
    throw new Error('Подборка не найдена');
  }

  return response.data;
}

export async function getSelections(): Promise<Selection[]> {
  const response = await request<DataResponse<Selection[]>>(
    '/catalog/selection/all',
  );
  return response.data;
}
