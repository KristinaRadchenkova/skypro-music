import { describe, expect, it } from 'vitest';
import { parseReleaseDate, sortTracksByDate } from './sortTracksByDate';
import { makeTrack } from '@/test-utils';

const oldTrack = makeTrack({
  _id: 1,
  name: 'Old',
  release_date: '1920-05-03',
});
const middleTrack = makeTrack({
  _id: 2,
  name: 'Middle',
  release_date: '2007-05-14',
});
const newTrack = makeTrack({
  _id: 3,
  name: 'New',
  release_date: '2022-07-12',
});
const brokenTrack = makeTrack({
  _id: 4,
  name: 'Broken',
  release_date: '',
});
const garbageTrack = makeTrack({
  _id: 5,
  name: 'Garbage',
  release_date: 'не дата',
});

const tracks = [middleTrack, oldTrack, newTrack];

describe('parseReleaseDate', () => {
  it('разбирает корректную дату', () => {
    expect(parseReleaseDate('2020-01-01')).toBe(Date.parse('2020-01-01'));
  });

  it('возвращает null для пустой строки', () => {
    expect(parseReleaseDate('')).toBeNull();
  });

  it('возвращает null для неразборчивой строки', () => {
    expect(parseReleaseDate('не дата')).toBeNull();
  });
});

describe('sortTracksByDate', () => {
  it('сохраняет исходный порядок при сортировке по умолчанию', () => {
    expect(sortTracksByDate(tracks, 'default')).toBe(tracks);
  });

  it('сортирует от новых к старым', () => {
    expect(
      sortTracksByDate(tracks, 'newest').map((track) => track._id),
    ).toEqual([3, 2, 1]);
  });

  it('сортирует от старых к новым', () => {
    expect(
      sortTracksByDate(tracks, 'oldest').map((track) => track._id),
    ).toEqual([1, 2, 3]);
  });

  it('ставит треки без даты в конец при любом направлении', () => {
    const withBroken = [brokenTrack, middleTrack, garbageTrack, oldTrack];

    expect(
      sortTracksByDate(withBroken, 'oldest').map((track) => track._id),
    ).toEqual([1, 2, 4, 5]);
    expect(
      sortTracksByDate(withBroken, 'newest').map((track) => track._id),
    ).toEqual([2, 1, 4, 5]);
  });

  it('переносит трек без даты вниз, когда он сравнивается с датированным', () => {
    expect(
      sortTracksByDate([brokenTrack, middleTrack], 'oldest').map(
        (track) => track._id,
      ),
    ).toEqual([2, 4]);
    expect(
      sortTracksByDate([middleTrack, brokenTrack], 'newest').map(
        (track) => track._id,
      ),
    ).toEqual([2, 4]);
  });

  it('сохраняет порядок, если дат нет ни у одного трека', () => {
    const broken = [brokenTrack, garbageTrack];

    expect(
      sortTracksByDate(broken, 'newest').map((track) => track._id),
    ).toEqual([4, 5]);
  });

  it('не мутирует исходный массив', () => {
    const source = [...tracks];
    sortTracksByDate(source, 'newest');

    expect(source).toEqual(tracks);
  });
});
