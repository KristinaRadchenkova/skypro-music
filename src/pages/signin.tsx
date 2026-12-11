import styles from '@/styles/signin.module.css';
import classNames from 'classnames';
import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';

export default function Signin() {
  return (
    <>
      <Head>
        <title>SkyPro Music — Вход</title>
      </Head>
      <div className={styles.wrapper}>
        <div className={styles.containerEnter}>
          <div className={styles.modal__block}>
            <form className={styles.modal__form}>
              <Link href="/">
                <div className={styles.modal__logo}>
                  <Image
                    src="/img/logo_modal.png"
                    alt="logo"
                    width={150}
                    height={50}
                  />
                </div>
              </Link>
              <input
                className={classNames(styles.modal__input, styles.login)}
                type="text"
                name="login"
                placeholder="Почта"
              />
              <input
                className={styles.modal__input}
                type="password"
                name="password"
                placeholder="Пароль"
              />
              <div className={styles.errorContainer}></div>
              <button type="button" className={styles.modal__btnEnter}>
                Войти
              </button>
              <Link href="/signup" className={styles.modal__btnSignup}>
                Зарегистрироваться
              </Link>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
