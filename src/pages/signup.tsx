import styles from '@/styles/signup.module.css';
import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';

export default function SignUp() {
  return (
    <>
      <Head>
        <title>SkyPro Music — Регистрация</title>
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
                className={styles.modal__input}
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
              <input
                className={styles.modal__input}
                type="password"
                name="password"
                placeholder="Повторите пароль"
              />
              <div className={styles.errorContainer}></div>
              <button type="button" className={styles.modal__btnSignupEnt}>
                Зарегистрироваться
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
