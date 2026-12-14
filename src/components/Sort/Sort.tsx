import styles from './Sort.module.css';
import { useCallback } from 'react';
import classNames from 'classnames';
import type { SortOrder } from '@/utils/sortTracksByDate';

interface SortProps {
  order: SortOrder;
  onChange: (order: SortOrder) => void;
}

const OPTIONS: { order: SortOrder; label: string }[] = [
  { order: 'default', label: 'по умолчанию' },
  { order: 'newest', label: 'сначала новые' },
  { order: 'oldest', label: 'сначала старые' },
];

export default function Sort({ order, onChange }: SortProps) {
  const handleClick = useCallback(
    (nextOrder: SortOrder) => {
      onChange(nextOrder);
    },
    [onChange],
  );

  return (
    <div className={styles.sort}>
      <span className={styles.sort__label}>Сортировка по дате:</span>
      <div className={styles.sort__buttons}>
        {OPTIONS.map(({ order: option, label }) => (
          <button
            key={option}
            type="button"
            className={classNames(styles.sort__button, {
              [styles.sort__button_active]: order === option,
            })}
            aria-pressed={order === option}
            onClick={() => handleClick(option)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
