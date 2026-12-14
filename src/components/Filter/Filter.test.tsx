import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Filter from './Filter';
import { makeTrack } from '@/test-utils';
import type { FilterType, FilterValue } from '@/types';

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
    genre: ['Классическая музыка'],
  }),
  makeTrack({
    _id: 3,
    author: 'Sneaky Snitch',
    release_date: '2019-06-12',
    genre: ['Электронная музыка'],
  }),
];

interface RenderOptions {
  activeFilter?: FilterType | null;
  selectedValue?: FilterValue | null;
}

function renderFilter(options: RenderOptions = {}) {
  const onFilterChange = vi.fn();
  const onSelect = vi.fn();

  render(
    <Filter
      tracks={tracks}
      activeFilter={options.activeFilter ?? null}
      selectedValue={options.selectedValue ?? null}
      onFilterChange={onFilterChange}
      onSelect={onSelect}
    />,
  );

  return { onFilterChange, onSelect };
}

describe('Filter', () => {
  it('показывает три кнопки фильтров и подпись', () => {
    renderFilter();

    expect(screen.getByText('Искать по:')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'исполнителю' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'году выпуска' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'жанру' })).toBeInTheDocument();
  });

  it('не показывает список, пока фильтр не выбран', () => {
    renderFilter();

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('вызывает onFilterChange при клике по кнопке фильтра', () => {
    const { onFilterChange } = renderFilter();

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));

    expect(onFilterChange).toHaveBeenCalledWith('genre');
  });

  it('снимает фильтр повторным кликом', () => {
    const { onFilterChange } = renderFilter({ activeFilter: 'genre' });

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));

    expect(onFilterChange).toHaveBeenCalledWith(null);
  });

  it('показывает уникальные жанры из всех переданных треков', () => {
    renderFilter({ activeFilter: 'genre' });

    const items = screen.getAllByRole('button').slice(3);

    expect(items.map((item) => item.textContent)).toEqual([
      'Классическая музыка',
      'Рок музыка',
      'Электронная музыка',
    ]);
  });

  it('показывает уникальные годы по убыванию', () => {
    renderFilter({ activeFilter: 'year' });

    const items = screen.getAllByRole('button').slice(3);

    expect(items.map((item) => item.textContent)).toEqual(['2019', '1991']);
  });

  it('показывает исполнителей по алфавиту', () => {
    renderFilter({ activeFilter: 'author' });

    const items = screen.getAllByRole('button').slice(3);

    expect(items.map((item) => item.textContent)).toEqual([
      'Metal Blast',
      'Sneaky Snitch',
    ]);
  });

  it('вызывает onSelect с выбранным значением', () => {
    const { onSelect } = renderFilter({ activeFilter: 'genre' });

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(onSelect).toHaveBeenCalledWith('Рок музыка');
  });

  it('снимает выбор при повторном клике по выбранному значению', () => {
    const { onSelect } = renderFilter({
      activeFilter: 'genre',
      selectedValue: 'Рок музыка',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(onSelect).toHaveBeenCalledWith(null);
  });

  it('помечает выбранное значение через aria-pressed', () => {
    renderFilter({ activeFilter: 'genre', selectedValue: 'Рок музыка' });

    expect(screen.getByRole('button', { name: 'Рок музыка' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByRole('button', { name: 'Классическая музыка' }),
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
