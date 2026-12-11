import styles from './Sidebar.module.css';
import Image from 'next/image';
import Link from 'next/link';

const PLAYLISTS = [
  { src: '/img/playlist01.png', alt: "day's playlist" },
  { src: '/img/playlist02.png', alt: "day's playlist" },
  { src: '/img/playlist03.png', alt: "day's playlist" },
];

export default function Sidebar() {
  return (
    <div className={styles.main__sidebar}>
      <div className={styles.sidebar__personal}>
        <p className={styles.sidebar__personalName}>Sergey.Ivanov</p>
        <div className={styles.sidebar__icon}>
          <svg>
            <use xlinkHref="/img/icon/sprite.svg#logout"></use>
          </svg>
        </div>
      </div>
      <div className={styles.sidebar__block}>
        <div className={styles.sidebar__list}>
          {PLAYLISTS.map(({ src, alt }, index) => (
            <div className={styles.sidebar__item} key={src}>
              <Link className={styles.sidebar__link} href="#">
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
