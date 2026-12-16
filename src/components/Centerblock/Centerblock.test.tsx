import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import Centerblock from './Centerblock';
import { makeTrack, renderWithStore } from '@/test-utils';

const tracks = [
  makeTrack({
    _id: 1,
    name: 'Hard Metal Intro',
    author: 'Metal Blast',
    album: 'Metal',
    release_date: '1991-09-06',
    genre: ['Рок музыка'],
  }),
  makeTrack({
    _id: 2,
    name: 'Classical Metal Workout',
    author: 'Sneaky Snitch',
    album: 'Classic',
    release_date: '2019-06-12',
    genre: ['Классическая музыка'],
  }),
  makeTrack({
    _id: 3,
    name: 'Action Sport Breakbeat',
    author: 'Insire',
    album: 'Sport',
    release_date: '2022-07-12',
    genre: ['Электронная музыка'],
  }),
];

function renderCenterblock() {
  return renderWithStore(
    <Centerblock tracks={tracks} isLoading={false} error={null} />,
  );
}

function visibleTitles() {
  return screen
    .getAllByTestId('track-title')
    .map((element) => element.textContent);
}

describe('Centerblock', () => {
  it('показывает все треки по умолчанию', () => {
    renderCenterblock();

    expect(visibleTitles()).toEqual([
      'Hard Metal Intro',
      'Classical Metal Workout',
      'Action Sport Breakbeat',
    ]);
  });

  it('фильтрует треки по первым буквам названия', () => {
    renderCenterblock();

    fireEvent.change(screen.getByPlaceholderText('Поиск'), {
      target: { value: 'metal' },
    });

    expect(visibleTitles()).toEqual([
      'Hard Metal Intro',
      'Classical Metal Workout',
    ]);
  });

  it('не находит трек по буквам из середины слова', () => {
    renderCenterblock();

    fireEvent.change(screen.getByPlaceholderText('Поиск'), {
      target: { value: 'etal' },
    });

    expect(screen.getByText('Нет подходящих треков')).toBeInTheDocument();
  });

  it('фильтрует по жанру из выпадающего списка', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(visibleTitles()).toEqual(['Hard Metal Intro']);
  });

  it('комбинирует поиск и фильтр по жанру', () => {
    renderCenterblock();

    fireEvent.change(screen.getByPlaceholderText('Поиск'), {
      target: { value: 'cla' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(
      screen.getByRole('button', { name: 'Классическая музыка' }),
    );

    expect(visibleTitles()).toEqual(['Classical Metal Workout']);
  });

  it('показывает «Нет подходящих треков», если условия несовместимы', () => {
    renderCenterblock();

    fireEvent.change(screen.getByPlaceholderText('Поиск'), {
      target: { value: 'hard' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(screen.getByRole('button', { name: 'Электронная музыка' }));

    expect(screen.getByText('Нет подходящих треков')).toBeInTheDocument();
    expect(screen.queryAllByTestId('track-title')).toHaveLength(0);
  });

  it('сортирует по дате: сначала новые', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'сначала новые' }));

    expect(visibleTitles()).toEqual([
      'Action Sport Breakbeat',
      'Classical Metal Workout',
      'Hard Metal Intro',
    ]);
  });

  it('сортирует по дате: сначала старые', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'сначала старые' }));

    expect(visibleTitles()).toEqual([
      'Hard Metal Intro',
      'Classical Metal Workout',
      'Action Sport Breakbeat',
    ]);
  });

  it('возвращает исходный порядок по кнопке «по умолчанию»', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'сначала новые' }));
    fireEvent.click(screen.getByRole('button', { name: 'по умолчанию' }));

    expect(visibleTitles()).toEqual([
      'Hard Metal Intro',
      'Classical Metal Workout',
      'Action Sport Breakbeat',
    ]);
  });

  it('снимает фильтр при повторном клике по значению', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));
    expect(visibleTitles()).toEqual(['Hard Metal Intro']);

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));
    expect(visibleTitles()).toHaveLength(3);
  });

  it('закрывает список при выборе значения', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    expect(screen.getByRole('list')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('сохраняет фильтр, когда список закрыт кликом вне', () => {
    renderCenterblock();

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.click(screen.getByRole('button', { name: 'Рок музыка' }));
    expect(visibleTitles()).toEqual(['Hard Metal Intro']);

    fireEvent.click(screen.getByRole('button', { name: 'жанру' }));
    fireEvent.pointerDown(document.body);

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(visibleTitles()).toEqual(['Hard Metal Intro']);
  });

  it('показывает лоадер во время загрузки', () => {
    renderWithStore(<Centerblock tracks={[]} isLoading error={null} />);

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByTestId('track-title')).not.toBeInTheDocument();
  });

  it('показывает сообщение об ошибке', () => {
    renderWithStore(
      <Centerblock
        tracks={[]}
        isLoading={false}
        error="Нет связи с сервером. Проверьте подключение."
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Нет связи с сервером. Проверьте подключение.',
    );
  });
});
