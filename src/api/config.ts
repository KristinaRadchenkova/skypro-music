const FALLBACK_API_URL = 'https://webdev-music-003b5b991590.herokuapp.com';

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || FALLBACK_API_URL
).replace(/\/$/, '');
