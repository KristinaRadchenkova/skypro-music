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
  appliedFilter?: FilterType | null;
  openFilter?: FilterType | null;
  selectedValue?: FilterValue | null;
}

function renderFilter(options: RenderOptions = {}) {
  const onFilterChange = vi.fn();
  const onCloseList = vi.fn();
  const onSelect = vi.fn();

  render(
    <Filter
      tracks={tracks}
      appliedFilter={options.appliedFilter ?? null}
      openFilter={options.openFilter ?? null}
      selectedValue={options.selectedValue ?? null}
      onFilterChange={onFilterChange}
      onCloseList={onCloseList}
      onSelect={onSelect}
    />,
  );

  return { onFilterChange, onCloseList, onSelect };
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
    const { onFilterChange } = renderFilter({ openFilter: 'genre' });

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));

    expect(onFilterChange).toHaveBeenCalledWith(null);
  });

  it('показывает уникальные жанры из всех переданных треков', () => {
    renderFilter({ openFilter: 'genre' });

    const list = screen.getByRole('list');
    const items = Array.from(list.querySelectorAll('button'));

    expect(items.map((item) => item.textContent)).toEqual([
      'Классическая музыка',
      'Рок музыка',
      'Электронная музыка',
    ]);
  });

  it('показывает уникальные годы по убыванию', () => {
    renderFilter({ openFilter: 'year' });

    const list = screen.getByRole('list');
    const items = Array.from(list.querySelectorAll('button'));

    expect(items.map((item) => item.textContent)).toEqual(['2019', '1991']);
  });

  it('показывает исполнителей по алфавиту', () => {
    renderFilter({ openFilter: 'author' });

    const list = screen.getByRole('list');
    const items = Array.from(list.querySelectorAll('button'));

    expect(items.map((item) => item.textContent)).toEqual([
      'Metal Blast',
      'Sneaky Snitch',
    ]);
  });

  it('вызывает onSelect с выбранным значением', () => {
    const { onSelect } = renderFilter({ openFilter: 'genre' });

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(onSelect).toHaveBeenCalledWith('Рок музыка');
  });

  it('закрывает список при выборе значения', () => {
    const { onCloseList } = renderFilter({ openFilter: 'genre' });

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(onCloseList).toHaveBeenCalled();
  });

  it('снимает выбор при повторном клике по выбранному значению', () => {
    const { onSelect } = renderFilter({
      openFilter: 'genre',
      selectedValue: 'Рок музыка',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(onSelect).toHaveBeenCalledWith(null);
  });

  it('помечает выбранное значение через aria-pressed', () => {
    renderFilter({ openFilter: 'genre', selectedValue: 'Рок музыка' });

    expect(screen.getByRole('button', { name: 'Рок музыка' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByRole('button', { name: 'Классическая музыка' }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  it('закрывает список при клике вне фильтра', () => {
    const { onCloseList } = renderFilter({ openFilter: 'genre' });

    fireEvent.pointerDown(document.body);

    expect(onCloseList).toHaveBeenCalled();
  });

  it('не закрывает список при клике внутри фильтра', () => {
    const { onCloseList } = renderFilter({ openFilter: 'genre' });

    fireEvent.pointerDown(screen.getByText('Искать по:'));

    expect(onCloseList).not.toHaveBeenCalled();
  });

  it('закрывает список по нажатию Escape', () => {
    const { onCloseList } = renderFilter({ openFilter: 'genre' });

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onCloseList).toHaveBeenCalled();
  });

  it('не подписывается на документ, когда список закрыт', () => {
    const { onCloseList } = renderFilter();

    fireEvent.pointerDown(document.body);
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onCloseList).not.toHaveBeenCalled();
  });

  it('оставляет кнопку подсвеченной, когда фильтр применён, а список закрыт', () => {
    renderFilter({ appliedFilter: 'genre', openFilter: null });

    expect(screen.getByRole('button', { name: 'жанру' }).className).toMatch(
      /applied/,
    );
  });

  it('показывает только один список одновременно', () => {
    renderFilter({ openFilter: 'genre' });

    expect(screen.getAllByRole('list')).toHaveLength(1);
  });
});
