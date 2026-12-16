import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import styles from './Layout.module.css';
import Nav from '../Nav/Nav';
import Sidebar from '../Sidebar/Sidebar';
import Bar from '../Bar/Bar';
import type { ReactNode } from 'react';
import type { RootState } from '@/store/store';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const { user, isRestored } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!isRestored) return;

    if (!user) void router.replace('/signin');
  }, [isRestored, user, router]);

  if (!isRestored || !user) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.container} />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <main className={styles.main}>
          <Nav />
          <section className={styles.center}>{children}</section>
          <Sidebar />
        </main>
        <Bar />
      </div>
    </div>
  );
}
