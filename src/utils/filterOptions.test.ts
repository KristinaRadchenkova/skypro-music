import { describe, expect, it } from 'vitest';
import { getAuthors, getGenres, getYears } from './filterOptions';
import { makeTrack } from '@/test-utils';

const tracks = [
  makeTrack({
    _id: 1,
    author: 'Sneaky Snitch',
    release_date: '1991-09-06',
    genre: ['Рок музыка'],
  }),
  makeTrack({
    _id: 2,
    author: 'Metal Blast',
    release_date: '2019-06-12',
    genre: ['Классическая музыка', 'Рок музыка'],
  }),
  makeTrack({
    _id: 3,
    author: 'Sneaky Snitch',
    release_date: '',
    genre: ['Электронная музыка'],
  }),
  makeTrack({ _id: 4, author: '-', release_date: 'мусор', genre: [''] }),
  makeTrack({ _id: 5, author: '  ', release_date: '2022-07-12', genre: [] }),
];

describe('getAuthors', () => {
  it('возвращает уникальных исполнителей по алфавиту', () => {
    expect(getAuthors(tracks)).toEqual(['Metal Blast', 'Sneaky Snitch']);
  });

  it('исключает пустые значения и прочерк', () => {
    const authors = getAuthors(tracks);

    expect(authors).not.toContain('-');
    expect(authors).not.toContain('  ');
  });
});

describe('getYears', () => {
  it('возвращает уникальные годы по убыванию', () => {
    expect(getYears(tracks)).toEqual([2022, 2019, 1991]);
  });

  it('исключает треки с некорректной датой', () => {
    expect(getYears([])).toEqual([]);
  });
});

describe('getGenres', () => {
  it('возвращает уникальные жанры по алфавиту', () => {
    expect(getGenres(tracks)).toEqual([
      'Классическая музыка',
      'Рок музыка',
      'Электронная музыка',
    ]);
  });

  it('исключает пустые жанры', () => {
    expect(getGenres([makeTrack({ genre: ['', 'Рок музыка'] })])).toEqual([
      'Рок музыка',
    ]);
  });

  it('возвращает пустой массив без жанров', () => {
    expect(getGenres([makeTrack({ genre: [] })])).toEqual([]);
  });
});
