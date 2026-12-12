import styles from './Loader.module.css';

interface LoaderProps {
  label?: string;
}

export default function Loader({ label = 'Загрузка…' }: LoaderProps) {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span className={styles.loader__spinner} aria-hidden="true" />
      <span className={styles.loader__text}>{label}</span>
    </div>
  );
}
