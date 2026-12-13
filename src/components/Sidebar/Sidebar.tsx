import { useCallback } from 'react';
import styles from './Sidebar.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store/store';
import { useLogout } from '@/hooks/useLogout';

const PLAYLISTS = [
  { id: 2, src: '/img/playlist01.png', alt: 'Плейлист дня' },
  { id: 3, src: '/img/playlist02.png', alt: 'Танцевальные хиты' },
  { id: 4, src: '/img/playlist03.png', alt: 'Инди-заряд' },
];

export default function Sidebar() {
  const user = useSelector((state: RootState) => state.auth.user);
  const logout = useLogout();

  const handleLogout = useCallback(() => {
    void logout();
  }, [logout]);

  return (
    <div className={styles.main__sidebar}>
      <div className={styles.sidebar__personal}>
        <p className={styles.sidebar__personalName}>
          {user?.username ?? 'Sergey.Ivanov'}
        </p>
        <button
          type="button"
          className={styles.sidebar__icon}
          onClick={handleLogout}
          aria-label="Выйти"
        >
          <svg>
            <use xlinkHref="/img/icon/sprite.svg#logout"></use>
          </svg>
        </button>
      </div>
      <div className={styles.sidebar__block}>
        <div className={styles.sidebar__list}>
          {PLAYLISTS.map(({ id, src, alt }, index) => (
            <div className={styles.sidebar__item} key={id}>
              <Link className={styles.sidebar__link} href={`/selection/${id}`}>
                <Image
                  className={styles.sidebar__img}
                  src={src}
                  alt={alt}
                  width={250}
                  height={150}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
