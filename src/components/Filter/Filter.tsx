import styles from './Filter.module.css';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import classNames from 'classnames';
import type { FilterType, FilterValue, Track } from '@/types';
import { getAuthors, getGenres, getYears } from '@/utils/filterOptions';

interface FilterProps {
  tracks: Track[];
  appliedFilter: FilterType | null;
  openFilter: FilterType | null;
  selectedValue: FilterValue | null;
  onFilterChange: (filter: FilterType | null) => void;
  onCloseList: () => void;
  onSelect: (value: FilterValue | null) => void;
}

const FILTERS: { nameFilter: FilterType; label: string }[] = [
  { nameFilter: 'author', label: 'исполнителю' },
  { nameFilter: 'year', label: 'году выпуска' },
  { nameFilter: 'genre', label: 'жанру' },
];

export default function Filter({
  tracks,
  appliedFilter,
  openFilter,
  selectedValue,
  onFilterChange,
  onCloseList,
  onSelect,
}: FilterProps) {
  const authors = useMemo(() => getAuthors(tracks), [tracks]);
  const years = useMemo(() => getYears(tracks), [tracks]);
  const genres = useMemo(() => getGenres(tracks), [tracks]);

  const lists: Record<FilterType, FilterValue[]> = {
    author: authors,
    year: years,
    genre: genres,
  };

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openFilter) return undefined;

    const handlePointerDown = (event: PointerEvent) => {
      const root = filterRef.current;

      if (root && !root.contains(event.target as Node)) onCloseList();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseList();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openFilter, onCloseList]);

  const handleSelect = useCallback(
    (value: FilterValue | null) => {
      onSelect(value);
      onCloseList();
    },
    [onSelect, onCloseList],
  );

  return (
    <div className={styles.filter} ref={filterRef}>
      <span className={styles.filter__label}>Искать по:</span>
      <div className={styles.filter__buttons}>
        {FILTERS.map(({ nameFilter, label }) => {
          const isOpen = openFilter === nameFilter;
          const isApplied = appliedFilter === nameFilter;
          const items = lists[nameFilter];

          return (
            <div className={styles.filter__group} key={nameFilter}>
              <button
                type="button"
                className={classNames(styles.filter__button, {
                  [styles.active]: isOpen,
                  [styles.applied]: isApplied && !isOpen,
                })}
                aria-pressed={isOpen}
                aria-expanded={isOpen}
                onClick={() => onFilterChange(isOpen ? null : nameFilter)}
              >
                {label}
              </button>

              {isOpen && items.length > 0 && (
                <ul className={styles.filter__list}>
                  {items.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        className={classNames(styles.filter__item, {
                          [styles.filter__item_active]: selectedValue === item,
                        })}
                        aria-pressed={selectedValue === item}
                        onClick={() =>
                          handleSelect(selectedValue === item ? null : item)
                        }
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
