import styles from './Filter.module.css';
import { useMemo } from 'react';
import classNames from 'classnames';
import type { FilterType, FilterValue, Track } from '@/types';

interface FilterProps {
  tracks: Track[];
  activeFilter: FilterType | null;
  selectedValue: FilterValue | null;
  onFilterChange: (filter: FilterType | null) => void;
  onSelect: (value: FilterValue) => void;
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
  const authors = useMemo(() => {
    const uniqueAuthors = [...new Set(tracks.map((track) => track.author))];
    return uniqueAuthors
      .filter((author) => author.trim() !== '' && author !== '-')
      .sort((a, b) => a.localeCompare(b));
  }, [tracks]);

  const years = useMemo(() => {
    const yearsList = tracks
      .map((track) => new Date(track.release_date).getFullYear())
      .filter((year) => !Number.isNaN(year));

    return [...new Set(yearsList)].sort((a, b) => b - a);
  }, [tracks]);

  const genres = useMemo(() => {
    const allGenres = tracks.flatMap((track) => track.genre);
    return [...new Set(allGenres)]
      .filter((genre) => genre.trim() !== '')
      .sort((a, b) => a.localeCompare(b));
  }, [tracks]);

  const currentList: FilterValue[] =
    activeFilter === 'author'
      ? authors
      : activeFilter === 'year'
        ? years
        : activeFilter === 'genre'
          ? genres
          : [];

  const handleFilterClick = (nameFilter: FilterType) => {
    onFilterChange(activeFilter === nameFilter ? null : nameFilter);
  };

  return (
    <div className={styles.filter}>
      <span className={styles.filter__label}>Искать по:</span>
      <div className={styles.filter__buttons}>
        {FILTERS.map(({ nameFilter, label }) => (
          <button
            key={nameFilter}
            className={classNames(styles.filter__button, {
              [styles.active]: activeFilter === nameFilter,
            })}
            onClick={() => handleFilterClick(nameFilter)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeFilter && (
        <ul className={styles.filter__list}>
          {currentList.map((item) => (
            <li
              key={item}
              className={classNames(styles.filter__item, {
                [styles.filter__item_active]: selectedValue === item,
              })}
              onClick={() => onSelect(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
