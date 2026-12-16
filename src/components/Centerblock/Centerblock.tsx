import styles from './Centerblock.module.css';
import Filter from '../Filter/Filter';
import Sort from '../Sort/Sort';
import TrackList from '../TrackList/TrackList';
import { useCallback, useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { FilterType, FilterValue, Track } from '@/types';
import { filterTracks } from '@/utils/filterTracks';
import { sortTracksByDate } from '@/utils/sortTracksByDate';
import type { SortOrder } from '@/utils/sortTracksByDate';

interface CenterblockProps {
  tracks: Track[];
  isLoading: boolean;
  error: string | null;
}

export default function Centerblock({
  tracks,
  isLoading,
  error,
}: CenterblockProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedFilter, setAppliedFilter] = useState<FilterType | null>(null);
  const [openFilter, setOpenFilter] = useState<FilterType | null>(null);
  const [selectedValue, setSelectedValue] = useState<FilterValue | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const filteredTracks = useMemo(() => {
    const filtered = filterTracks(tracks, {
      query: searchTerm,
      filter: appliedFilter,
      value: selectedValue,
    });

    return sortTracksByDate(filtered, sortOrder);
  }, [tracks, searchTerm, appliedFilter, selectedValue, sortOrder]);

  const handleFilterChange = useCallback((filter: FilterType | null) => {
    setAppliedFilter(filter);
    setOpenFilter(filter);
  }, []);

  const handleSelectValue = useCallback((value: FilterValue | null) => {
    setSelectedValue(value);

    if (value === null) setAppliedFilter(null);
  }, []);

  const handleCloseList = useCallback(() => {
    setOpenFilter(null);
  }, []);

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(event.target.value);
    },
    [],
  );

  const handleSortChange = useCallback((order: SortOrder) => {
    setSortOrder(order);
  }, []);

  return (
    <div className={styles.centerblock}>
      <div className={styles.centerblock__search}>
        <svg className={styles.search__svg}>
          <use xlinkHref="/img/icon/sprite.svg#icon-search"></use>
        </svg>
        <input
          className={styles.search__text}
          type="search"
          placeholder="Поиск"
          name="search"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      <h2 className={styles.centerblock__h2}>Треки</h2>

      <Filter
        tracks={tracks}
        appliedFilter={appliedFilter}
        openFilter={openFilter}
        selectedValue={selectedValue}
        onFilterChange={handleFilterChange}
        onCloseList={handleCloseList}
        onSelect={handleSelectValue}
      />

      <Sort order={sortOrder} onChange={handleSortChange} />

      <TrackList
        tracks={filteredTracks}
        queue={tracks}
        isLoading={isLoading}
        error={error}
        emptyText="Нет подходящих треков"
      />
    </div>
  );
}
