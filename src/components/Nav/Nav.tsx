import { useCallback, useState } from 'react';
import styles from './Nav.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store/store';
import { useLogout } from '@/hooks/useLogout';
import SpectrumAnalyser from '../SpectrumAnalyser/SpectrumAnalyser';

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const isAuthorized = useSelector(
    (state: RootState) => state.auth.user !== null,
  );
  const logout = useLogout();

  const handleLogout = useCallback(() => {
    void logout();
  }, [logout]);

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((isOpen) => !isOpen);
  }, []);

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
        onClick={handleToggleMenu}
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
            <Link href="/favorites" className={styles.menu__link}>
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

      <div className={styles.nav__analyser}>
        <SpectrumAnalyser />
      </div>
    </nav>
  );
}
