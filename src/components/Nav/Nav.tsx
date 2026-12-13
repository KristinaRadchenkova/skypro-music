import { useState } from 'react';
import styles from './Nav.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/store/store';
import { clearAuth } from '@/store/authSlice';
import { clearSession } from '@/api/storage';

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const isAuthorized = useSelector(
    (state: RootState) => state.auth.user !== null,
  );

  const handleLogout = async () => {
    clearSession();
    dispatch(clearAuth());
    await router.push('/signin');
  };

  return (
    <nav className={styles.main__nav}>
      <div className={styles.nav__logo}>
        <Image
          className={styles.logo__image}
          src="/img/logo.png"
          alt="logo"
          width={113}
          height={17}
          priority
        />
      </div>

      <button
        type="button"
        className={styles.nav__burger}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={isMenuOpen}
      >
        <span className={styles.burger__line}></span>
        <span className={styles.burger__line}></span>
        <span className={styles.burger__line}></span>
      </button>

      <div
        className={`${styles.nav__menu} ${
          isMenuOpen ? styles.nav__menu_open : ''
        }`}
      >
        <ul className={styles.menu__list}>
          <li className={styles.menu__item}>
            <Link href="/" className={styles.menu__link}>
              Главное
            </Link>
          </li>
          <li className={styles.menu__item}>
            <Link href="/playlist" className={styles.menu__link}>
              Мой плейлист
            </Link>
          </li>
          <li className={styles.menu__item}>
            {isAuthorized ? (
              <button
                type="button"
                className={styles.menu__button}
                onClick={handleLogout}
              >
                Выйти
              </button>
            ) : (
              <Link href="/signin" className={styles.menu__link}>
                Войти
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
