import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import TrackList from './TrackList';
import { makeTrack, renderWithStore } from '@/test-utils';

const tracks = [
  makeTrack({ _id: 1, name: 'Hard Metal Intro', duration_in_seconds: 129 }),
  makeTrack({
    _id: 2,
    name: 'Action Sport Breakbeat',
    duration_in_seconds: 245,
  }),
];

describe('TrackList', () => {
  it('рендерит заголовки колонок и строки треков', () => {
    renderWithStore(<TrackList tracks={tracks} queue={tracks} />);

    expect(screen.getByText('Трек')).toBeInTheDocument();
    expect(screen.getByText('Исполнитель')).toBeInTheDocument();
    expect(screen.getByText('Альбом')).toBeInTheDocument();
    expect(screen.getAllByTestId('track-title')).toHaveLength(2);
  });

  it('форматирует длительность трека', () => {
    renderWithStore(<TrackList tracks={tracks} queue={tracks} />);

    expect(screen.getByText('2:09')).toBeInTheDocument();
    expect(screen.getByText('4:05')).toBeInTheDocument();
  });

  it('показывает «Нет подходящих треков» для пустого списка', () => {
    renderWithStore(<TrackList tracks={[]} queue={[]} />);

    expect(screen.getByText('Нет подходящих треков')).toBeInTheDocument();
  });

  it('показывает переданный текст пустого состояния', () => {
    renderWithStore(
      <TrackList
        tracks={[]}
        queue={[]}
        emptyText="Пока нет избранных треков"
      />,
    );

    expect(screen.getByText('Пока нет избранных треков')).toBeInTheDocument();
  });

  it('показывает лоадер вместо списка при загрузке', () => {
    renderWithStore(<TrackList tracks={[]} queue={[]} isLoading />);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('показывает ошибку вместо списка', () => {
    renderWithStore(
      <TrackList tracks={[]} queue={[]} error="Ошибка загрузки" />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Ошибка загрузки');
  });

  it('выделяет трек как играющий после клика', () => {
    const { store } = renderWithStore(
      <TrackList tracks={tracks} queue={tracks} />,
    );

    const titles = screen.getAllByTestId('track-title');
    fireEvent.click(titles[0]);

    expect(store.getState().player.currentTrack?._id).toBe(1);
    expect(store.getState().player.isPlaying).toBe(true);
  });

  it('ставит паузу при повторном клике по текущему треку', () => {
    const { store } = renderWithStore(
      <TrackList tracks={tracks} queue={tracks} />,
    );

    const titles = screen.getAllByTestId('track-title');
    fireEvent.click(titles[1]);
    fireEvent.click(titles[1]);

    expect(store.getState().player.isPlaying).toBe(false);
  });
});
