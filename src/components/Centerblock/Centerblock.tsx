import styles from './Centerblock.module.css';
import Filter from '../Filter/Filter';
import TrackList from '../TrackList/TrackList';
import { useCallback, useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { FilterType, FilterValue, Track } from '@/types';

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
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
  const [selectedValue, setSelectedValue] = useState<FilterValue | null>(null);

  const filteredTracks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return tracks.filter((track) => {
      const matchesSearch =
        query === '' ||
        track.name.toLowerCase().includes(query) ||
        track.author.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query);

      if (!matchesSearch) return false;
      if (!activeFilter || selectedValue === null) return true;

      if (activeFilter === 'author') return track.author === selectedValue;
      if (activeFilter === 'year') {
        return new Date(track.release_date).getFullYear() === selectedValue;
      }
      return track.genre.includes(String(selectedValue));
    });
  }, [tracks, searchTerm, activeFilter, selectedValue]);

  const handleFilterChange = useCallback((filter: FilterType | null) => {
    setActiveFilter(filter);
    setSelectedValue(null);
  }, []);

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(event.target.value);
    },
    [],
  );

  const handleSelectValue = useCallback((value: FilterValue | null) => {
    setSelectedValue(value);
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
        activeFilter={activeFilter}
        selectedValue={selectedValue}
        onFilterChange={handleFilterChange}
        onSelect={handleSelectValue}
      />

      <TrackList
        tracks={filteredTracks}
        queue={tracks}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
