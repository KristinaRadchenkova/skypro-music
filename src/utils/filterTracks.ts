import type { FilterType, FilterValue, Track } from '@/types';

const SEPARATORS = /[^\p{L}\p{N}]+/u;

export function splitIntoWords(value: string): string[] {
  return value
    .toLowerCase()
    .split(SEPARATORS)
    .filter((word) => word.length > 0);
}

export function matchesSearch(track: Track, query: string): boolean {
  const words = splitIntoWords(query);
  if (words.length === 0) return true;

  const nameWords = splitIntoWords(track.name);

  return words.every((queryWord) =>
    nameWords.some((nameWord) => nameWord.startsWith(queryWord)),
  );
}

export function matchesFilter(
  track: Track,
  filter: FilterType,
  value: FilterValue,
): boolean {
  if (filter === 'author') return track.author === value;

  if (filter === 'year') {
    const time = Date.parse(track.release_date);
    if (Number.isNaN(time)) return false;

    return new Date(time).getFullYear() === value;
  }

  return track.genre.includes(String(value));
}

interface FilterOptions {
  query?: string;
  filter?: FilterType | null;
  value?: FilterValue | null;
}

export function filterTracks(tracks: Track[], options: FilterOptions): Track[] {
  const { query = '', filter = null, value = null } = options;

  return tracks.filter((track) => {
    if (!matchesSearch(track, query)) return false;
    if (!filter || value === null) return true;

    return matchesFilter(track, filter, value);
  });
}
