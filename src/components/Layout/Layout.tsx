import styles from './Layout.module.css';
import Nav from '../Nav/Nav';
import Sidebar from '../Sidebar/Sidebar';
import Bar from '../Bar/Bar';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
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
