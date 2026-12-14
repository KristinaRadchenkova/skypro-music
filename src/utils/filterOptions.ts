import type { Track } from '@/types';
import { parseReleaseDate } from './sortTracksByDate';

export function getAuthors(tracks: Track[]): string[] {
  return [...new Set(tracks.map((track) => track.author))]
    .filter((author) => author.trim() !== '' && author !== '-')
    .sort((a, b) => a.localeCompare(b));
}

export function getYears(tracks: Track[]): number[] {
  const years = tracks
    .map((track) => parseReleaseDate(track.release_date))
    .filter((time): time is number => time !== null)
    .map((time) => new Date(time).getFullYear());

  return [...new Set(years)].sort((a, b) => b - a);
}

export function getGenres(tracks: Track[]): string[] {
  return [...new Set(tracks.flatMap((track) => track.genre))]
    .filter((genre) => genre.trim() !== '')
    .sort((a, b) => a.localeCompare(b));
}
