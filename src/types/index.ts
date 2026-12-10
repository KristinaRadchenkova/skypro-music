export interface Track {
  _id: number;
  name: string;
  author: string;
  album: string;
  duration_in_seconds: number;
  release_date: string;
  genre: string[];
  logo: string | null;
  track_file: string;
  stared_user: number[];
}

export type FilterType = 'author' | 'year' | 'genre';

export type FilterValue = string | number;
