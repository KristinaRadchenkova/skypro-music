import styles from './Centerblock.module.css';
import PlaylistItem from '../PlaylistItem/PlaylistItem';
import Filter from '../Filter/Filter';
import { data } from './data';
import { useMemo, useState } from 'react';
import type { FilterType, FilterValue } from '@/types';

export default function Centerblock() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
  const [selectedValue, setSelectedValue] = useState<FilterValue | null>(null);

  const filteredTracks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return data.filter((track) => {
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
  }, [searchTerm, activeFilter, selectedValue]);

  const handleFilterChange = (filter: FilterType | null) => {
    setActiveFilter(filter);
    setSelectedValue(null);
  };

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
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <h2 className={styles.centerblock__h2}>Треки</h2>

      <Filter
        tracks={data}
        activeFilter={activeFilter}
        selectedValue={selectedValue}
        onFilterChange={handleFilterChange}
        onSelect={setSelectedValue}
      />

      <div className={styles.centerblock__content}>
        <div className={styles.content__title}>
          <div className={`${styles.playlistTitle__col} ${styles.col01}`}>
            <span className={styles.col01__text}>Трек</span>
          </div>
          <div className={`${styles.playlistTitle__col} ${styles.col02}`}>
            Исполнитель
          </div>
          <div className={`${styles.playlistTitle__col} ${styles.col03}`}>
            Альбом
          </div>
          <div className={`${styles.playlistTitle__col} ${styles.col04}`}>
            <svg className={styles.playlistTitle__svg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch"></use>
            </svg>
          </div>
        </div>
        <div className={styles.content__playlist}>
          {filteredTracks.length === 0 ? (
            <div className={styles.playlist__empty}>
              Треки не найдены. Измените запрос или фильтр.
            </div>
          ) : (
            filteredTracks.map((track) => (
              <PlaylistItem key={track._id} track={track} queue={data} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
