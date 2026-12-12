export interface TrackLogo {
  type: string;
  data: number[];
}

export interface Track {
  _id: number;
  name: string;
  author: string;
  album: string;
  duration_in_seconds: number;
  release_date: string;
  genre: string[];
  logo: TrackLogo | null;
  track_file: string;
  staredUser: number[];
}

export interface Selection {
  _id: number;
  name: string;
  items: number[];
  owner: number[];
}

export interface User {
  _id: number;
  email: string;
  username: string;
}

export interface TokenPair {
  access: string;
  refresh: string;
}

export type FilterType = 'author' | 'year' | 'genre';

export type FilterValue = string | number;
