import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Toast.module.css';
import type { AppDispatch, RootState } from '@/store/store';
import { setNotice } from '@/store/favoritesSlice';

const HIDE_DELAY = 4000;

export default function Toast() {
  const dispatch = useDispatch<AppDispatch>();
  const notice = useSelector((state: RootState) => state.favorites.notice);

  useEffect(() => {
    if (!notice) return undefined;

    const timer = window.setTimeout(
      () => dispatch(setNotice(null)),
      HIDE_DELAY,
    );

    return () => window.clearTimeout(timer);
  }, [notice, dispatch]);

  if (!notice) return null;

  return (
    <div className={styles.toast} role="alert">
      <span className={styles.toast__text}>{notice}</span>
      <button
        type="button"
        className={styles.toast__close}
        onClick={() => dispatch(setNotice(null))}
        aria-label="Закрыть сообщение"
      >
        <svg className={styles.toast__closeIcon}>
          <use xlinkHref="/img/icon/sprite.svg#icon-next"></use>
        </svg>
      </button>
    </div>
  );
}
