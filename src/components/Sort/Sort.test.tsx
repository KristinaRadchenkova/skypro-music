import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Sort from './Sort';

describe('Sort', () => {
  it('показывает три варианта сортировки', () => {
    render(<Sort order="default" onChange={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'по умолчанию' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'сначала новые' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'сначала старые' }),
    ).toBeInTheDocument();
  });

  it('помечает активный вариант через aria-pressed', () => {
    render(<Sort order="newest" onChange={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'сначала новые' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: 'сначала старые' }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  it('сообщает о выбранном порядке', () => {
    const onChange = vi.fn();
    render(<Sort order="default" onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'сначала старые' }));

    expect(onChange).toHaveBeenCalledWith('oldest');
  });
});
