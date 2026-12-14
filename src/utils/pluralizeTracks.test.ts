import { describe, expect, it } from 'vitest';
import { pluralizeTracks } from './pluralizeTracks';

describe('pluralizeTracks', () => {
  it.each([
    [0, '0 треков'],
    [1, '1 трек'],
    [2, '2 трека'],
    [4, '4 трека'],
    [5, '5 треков'],
    [11, '11 треков'],
    [12, '12 треков'],
    [14, '14 треков'],
    [21, '21 трек'],
    [22, '22 трека'],
    [25, '25 треков'],
    [101, '101 трек'],
    [111, '111 треков'],
  ])('склоняет %i как «%s»', (count, expected) => {
    expect(pluralizeTracks(count)).toBe(expected);
  });
});
