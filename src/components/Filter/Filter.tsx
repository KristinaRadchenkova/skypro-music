import styles from './Filter.module.css';
import { useMemo } from 'react';
import classNames from 'classnames';
import type { FilterType, FilterValue, Track } from '@/types';
import { getAuthors, getGenres, getYears } from '@/utils/filterOptions';

interface FilterProps {
  tracks: Track[];
  activeFilter: FilterType | null;
  selectedValue: FilterValue | null;
  onFilterChange: (filter: FilterType | null) => void;
  onSelect: (value: FilterValue | null) => void;
}

const FILTERS: { nameFilter: FilterType; label: string }[] = [
  { nameFilter: 'author', label: 'исполнителю' },
  { nameFilter: 'year', label: 'году выпуска' },
  { nameFilter: 'genre', label: 'жанру' },
];

export default function Filter({
  tracks,
  activeFilter,
  selectedValue,
  onFilterChange,
  onSelect,
}: FilterProps) {
  const authors = useMemo(() => getAuthors(tracks), [tracks]);
  const years = useMemo(() => getYears(tracks), [tracks]);
  const genres = useMemo(() => getGenres(tracks), [tracks]);

  const currentList: FilterValue[] =
    activeFilter === 'author'
      ? authors
      : activeFilter === 'year'
        ? years
        : activeFilter === 'genre'
          ? genres
          : [];

  return (
    <div className={styles.filter}>
      <span className={styles.filter__label}>Искать по:</span>
      <div className={styles.filter__buttons}>
        {FILTERS.map(({ nameFilter, label }) => (
          <button
            key={nameFilter}
            type="button"
            className={classNames(styles.filter__button, {
              [styles.active]: activeFilter === nameFilter,
            })}
            aria-pressed={activeFilter === nameFilter}
            onClick={() =>
              onFilterChange(activeFilter === nameFilter ? null : nameFilter)
            }
          >
            {label}
          </button>
        ))}
      </div>

      {activeFilter && currentList.length > 0 && (
        <ul className={styles.filter__list}>
          {currentList.map((item) => (
            <li key={item}>
              <button
                type="button"
                className={classNames(styles.filter__item, {
                  [styles.filter__item_active]: selectedValue === item,
                })}
                aria-pressed={selectedValue === item}
                onClick={() => onSelect(selectedValue === item ? null : item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
