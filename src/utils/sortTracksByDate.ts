import type { Track } from '@/types';

export type SortOrder = 'default' | 'newest' | 'oldest';

export function parseReleaseDate(value: string): number | null {
  if (!value) return null;

  const time = Date.parse(value);
  return Number.isNaN(time) ? null : time;
}

export function sortTracksByDate(tracks: Track[], order: SortOrder): Track[] {
  if (order === 'default') return tracks;

  const direction = order === 'newest' ? -1 : 1;

  return [...tracks].sort((a, b) => {
    const aTime = parseReleaseDate(a.release_date);
    const bTime = parseReleaseDate(b.release_date);

    if (aTime === null && bTime === null) return 0;
    if (aTime === null) return 1;
    if (bTime === null) return -1;

    return (aTime - bTime) * direction;
  });
}
