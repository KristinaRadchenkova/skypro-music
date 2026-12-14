import { describe, expect, it } from 'vitest';
import {
  filterTracks,
  matchesFilter,
  matchesSearch,
  splitIntoWords,
} from './filterTracks';
import { makeTrack } from '@/test-utils';

const rockTrack = makeTrack({
  _id: 1,
  name: 'Hard Metal Intro',
  author: 'Metal Blast',
  album: 'Metal',
  release_date: '1991-09-06',
  genre: ['Рок музыка'],
});

const classicTrack = makeTrack({
  _id: 2,
  name: 'Classical Metal Workout',
  author: 'Sneaky Snitch',
  album: 'Classic',
  release_date: '2019-06-12',
  genre: ['Классическая музыка', 'Рок музыка'],
});

const breakbeatTrack = makeTrack({
  _id: 3,
  name: 'Action Sport Breakbeat',
  author: 'Insire',
  album: 'Sport',
  release_date: '2022-07-12',
  genre: ['Электронная музыка'],
});

const tracks = [rockTrack, classicTrack, breakbeatTrack];

describe('splitIntoWords', () => {
  it('разбивает строку по не-буквам и приводит к нижнему регистру', () => {
    expect(splitIntoWords('Hard Metal-Intro 2!')).toEqual([
      'hard',
      'metal',
      'intro',
      '2',
    ]);
  });

  it('возвращает пустой массив для строки из разделителей', () => {
    expect(splitIntoWords('   --- ')).toEqual([]);
  });
});

describe('matchesSearch', () => {
  it('находит трек по первым буквам первого слова', () => {
    expect(matchesSearch(rockTrack, 'hard')).toBe(true);
    expect(matchesSearch(rockTrack, 'ha')).toBe(true);
  });

  it('находит трек по первым буквам любого слова названия', () => {
    expect(matchesSearch(rockTrack, 'metal')).toBe(true);
    expect(matchesSearch(rockTrack, 'intro')).toBe(true);
  });

  it('не находит по совпадению в середине слова', () => {
    expect(matchesSearch(rockTrack, 'etal')).toBe(false);
    expect(matchesSearch(rockTrack, 'ntr')).toBe(false);
  });

  it('ищет по нескольким словам одновременно', () => {
    expect(matchesSearch(rockTrack, 'hard met')).toBe(true);
    expect(matchesSearch(rockTrack, 'hard sport')).toBe(false);
  });

  it('игнорирует регистр и лишние пробелы', () => {
    expect(matchesSearch(rockTrack, '  HARD   Intro ')).toBe(true);
  });

  it('не учитывает исполнителя и альбом', () => {
    expect(matchesSearch(rockTrack, 'blast')).toBe(false);
  });

  it('возвращает true для пустого запроса', () => {
    expect(matchesSearch(rockTrack, '')).toBe(true);
    expect(matchesSearch(rockTrack, '   ')).toBe(true);
  });
});

describe('matchesFilter', () => {
  it('сравнивает исполнителя', () => {
    expect(matchesFilter(rockTrack, 'author', 'Metal Blast')).toBe(true);
    expect(matchesFilter(rockTrack, 'author', 'Insire')).toBe(false);
  });

  it('сравнивает год выпуска', () => {
    expect(matchesFilter(rockTrack, 'year', 1991)).toBe(true);
    expect(matchesFilter(rockTrack, 'year', 2020)).toBe(false);
  });

  it('возвращает false при некорректной дате', () => {
    const brokenTrack = makeTrack({ release_date: '' });

    expect(matchesFilter(brokenTrack, 'year', 2020)).toBe(false);
  });

  it('проверяет наличие жанра в списке', () => {
    expect(matchesFilter(classicTrack, 'genre', 'Рок музыка')).toBe(true);
    expect(matchesFilter(classicTrack, 'genre', 'Джаз')).toBe(false);
  });
});

describe('filterTracks', () => {
  it('возвращает все треки без запроса и фильтра', () => {
    expect(filterTracks(tracks, {})).toHaveLength(3);
  });

  it('фильтрует по поисковому запросу', () => {
    const result = filterTracks(tracks, { query: 'hard' });

    expect(result.map((track) => track._id)).toEqual([1]);
  });

  it('фильтрует по жанру', () => {
    const result = filterTracks(tracks, {
      filter: 'genre',
      value: 'Рок музыка',
    });

    expect(result.map((track) => track._id)).toEqual([1, 2]);
  });

  it('фильтрует по исполнителю', () => {
    const result = filterTracks(tracks, {
      filter: 'author',
      value: 'Insire',
    });

    expect(result.map((track) => track._id)).toEqual([3]);
  });

  it('фильтрует по году', () => {
    const result = filterTracks(tracks, { filter: 'year', value: 1991 });

    expect(result.map((track) => track._id)).toEqual([1]);
  });

  it('применяет поиск и фильтр одновременно', () => {
    const result = filterTracks(tracks, {
      query: 'metal',
      filter: 'genre',
      value: 'Рок музыка',
    });

    expect(result.map((track) => track._id)).toEqual([1, 2]);
  });

  it('возвращает пустой массив, если условия несовместимы', () => {
    const result = filterTracks(tracks, {
      query: 'hard',
      filter: 'author',
      value: 'Insire',
    });

    expect(result).toEqual([]);
  });

  it('игнорирует фильтр без выбранного значения', () => {
    expect(filterTracks(tracks, { filter: 'genre', value: null })).toHaveLength(
      3,
    );
  });

  it('не мутирует исходный массив', () => {
    const source = [...tracks];
    filterTracks(source, { query: 'hard' });

    expect(source).toEqual(tracks);
  });
});
